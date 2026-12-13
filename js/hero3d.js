/* 首页 3D 首屏：夜航低多边形场景 + 可驾驶小车
   只在首页构建；pjax 切回首页时重建，离开时销毁。 */

(function () {
  'use strict';

  var MIRRORS = [
    'https://cdnjs.loli.net/ajax/libs/three.js/r128/three.min.js',
    'https://unpkg.com/three@0.128.0/build/three.min.js'
  ];
  var HERO_ID = 'h3d';
  var state = null;

  function isHome() {
    var p = (location.pathname || '/').replace(/\/index\.html$/, '/');
    return p === '/' || p === '';
  }

  function siteName() {
    var el = document.querySelector('.navbar-item.navbar-logo') ||
             document.querySelector('.navbar .navbar-brand');
    var t = el && el.textContent ? el.textContent.trim() : '';
    return t || document.title || '';
  }

  function loadThree(done) {
    if (window.THREE) { done(null); return; }
    var i = 0;
    (function next() {
      if (i >= MIRRORS.length) { done(new Error('three.js 加载失败')); return; }
      var s = document.createElement('script');
      s.src = MIRRORS[i++];
      s.async = true;
      var settled = false;
      var timer = setTimeout(function () {
        if (!settled) { settled = true; s.remove(); next(); }
      }, 9000);
      s.onload = function () {
        if (settled) return;
        settled = true; clearTimeout(timer);
        if (window.THREE) { done(null); } else { next(); }
      };
      s.onerror = function () {
        if (settled) return;
        settled = true; clearTimeout(timer); next();
      };
      document.head.appendChild(s);
    })();
  }

  function supportsWebGL() {
    try {
      var c = document.createElement('canvas');
      return !!(window.WebGLRenderingContext &&
        (c.getContext('webgl') || c.getContext('experimental-webgl')));
    } catch (e) { return false; }
  }

  function destroy() {
    if (!state) return;
    state.disposed = true;
    if (state.raf) cancelAnimationFrame(state.raf);
    window.removeEventListener('resize', state.onResize);
    window.removeEventListener('keydown', state.onKeyDown);
    window.removeEventListener('keyup', state.onKeyUp);
    document.removeEventListener('pointermove', state.onPointer);
    if (state.renderer) {
      state.renderer.dispose();
    }
    if (state.root && state.root.parentNode) state.root.parentNode.removeChild(state.root);
    if (state.bg && state.bg.parentNode) state.bg.parentNode.removeChild(state.bg);
    state = null;
  }

  function build() {
    if (document.getElementById('h3d-bg')) return;

    // 全站背景层：fixed 铺满视口，内容从它上面滚过去
    var bg = document.createElement('div');
    bg.id = 'h3d-bg';
    bg.className = 'h3d-bg';
    bg.innerHTML =
      '<canvas class="h3d-canvas"></canvas>' +
      '<div class="h3d-grain"></div>';
    document.body.insertBefore(bg, document.body.firstChild);

    // 首页额外盖一层文案，其他页面只做背景
    var root = null;
    if (isHome()) {
      root = document.createElement('section');
      root.id = HERO_ID;
      root.className = 'h3d';

      var name = siteName();
      root.innerHTML =
        '<div class="h3d-ui">' +
          '<p class="h3d-kicker">PERSONAL KNOWLEDGE BASE</p>' +
          '<h1 class="h3d-title"></h1>' +
          '<p class="h3d-sub">技术知识积累与复盘 —— 把跑通过一遍的东西，写成下次能复现的步骤。</p>' +
          '<div class="h3d-actions">' +
            '<a class="h3d-btn" href="#h3d-skip">直接读笔记 ↓</a>' +
            '<span class="h3d-hint">方向键 / WASD 驾驶 · 拖动鼠标转向</span>' +
          '</div>' +
        '</div>';

      root.querySelector('.h3d-title').textContent = name;

      var anchor = document.querySelector('section.section') || document.body.lastChild;
      document.body.insertBefore(root, anchor);

      var skip = document.createElement('div');
      skip.id = 'h3d-skip';
      skip.style.cssText = 'height:1px;margin-top:-1px;';
      anchor.parentNode.insertBefore(skip, anchor);
    }

    if (!supportsWebGL()) {
      if (root) root.classList.add('h3d-fallback');
      bg.classList.add('h3d-bg-fallback');
      return;
    }

    loadThree(function (err) {
      if (err) {
        if (root) root.classList.add('h3d-fallback');
        bg.classList.add('h3d-bg-fallback');
        return;
      }
      if (!document.body.contains(bg)) return;
      start(root, bg);
    });
  }

  function start(root, bg) {
    var THREE = window.THREE;
    var canvas = bg.querySelector('.h3d-canvas');
    var hasHero = !!root;
    var renderer, scene, camera, car, wheels = [], clock;
    var keys = { t: 0, b: 0, l: 0, r: 0 };
    var carState = { heading: 0, speed: 0, pos: new THREE.Vector3(0, 0, 0) };
    var lastInput = 0;
    var pointer = { x: 0, y: 0, tx: 0, ty: 0, dragging: false, lastX: 0 };
    var camPos = new THREE.Vector3(0, 6, 16);
    var camLook = new THREE.Vector3(0, 1, 0);
    var idleAngle = 0;

    try {
      renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (e) {
      if (root) root.classList.add('h3d-fallback');
      bg.classList.add('h3d-bg-fallback');
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.setClearAlpha(0);

    scene = new THREE.Scene();
    scene.background = null;
    scene.fog = new THREE.FogExp2(0x05070c, 0.022);

    camera = new THREE.PerspectiveCamera(58, 1, 0.1, 400);

    clock = new THREE.Clock();

    // 地面网格与压暗用的底板
    var grid = new THREE.GridHelper(300, 100, 0x1d4a5c, 0x0d2230);
    grid.material.opacity = 0.75;
    grid.material.transparent = true;
    grid.position.y = 0;
    scene.add(grid);

    // 路面用受光材质，车灯扫过去才有亮斑
    var floor = new THREE.Mesh(
      new THREE.PlaneGeometry(300, 300),
      new THREE.MeshStandardMaterial({ color: 0x05080e, roughness: 0.95, metalness: 0.05 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.02;
    scene.add(floor);

    // 远处雾中的立柱
    var pillarMat = new THREE.MeshStandardMaterial({
      color: 0x08131c, roughness: 0.9, metalness: 0.15,
      emissive: 0x0b2734, emissiveIntensity: 0.75
    });
    var edgeMat = new THREE.LineBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.5 });
    var pillarGroup = new THREE.Group();
    for (var i = 0; i < 26; i++) {
      var w = 0.6 + Math.random() * 1.2;
      var h = 3 + Math.random() * 9;
      var d = 0.6 + Math.random() * 1.1;
      var g = new THREE.BoxGeometry(w, h, d);
      var m = new THREE.Mesh(g, pillarMat);
      var ex = Math.random() * 160 - 80;
      var ez = Math.random() * 230 - 120;
      if (Math.abs(ex) < 16 && Math.abs(ez) < 16) ex += ex >= 0 ? 20 : -20;
      m.position.set(ex, h / 2, ez);
      m.rotation.y = Math.random() * Math.PI;
      pillarGroup.add(m);
      var edges = new THREE.LineSegments(new THREE.EdgesGeometry(g), edgeMat);
      edges.position.copy(m.position);
      edges.rotation.copy(m.rotation);
      pillarGroup.add(edges);
    }
    scene.add(pillarGroup);

    // 悬浮的全息面板
    var panelMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.06 });
    var panelEdgeMat = new THREE.LineBasicMaterial({ color: 0x8b5cf6, transparent: true, opacity: 0.35 });
    for (var j = 0; j < 7; j++) {
      var pw = 6 + Math.random() * 8, ph = 4 + Math.random() * 6;
      var pg = new THREE.PlaneGeometry(pw, ph);
      var p = new THREE.Mesh(pg, panelMat);
      p.position.set(Math.random() * 100 - 50, 8 + Math.random() * 14, -30 - Math.random() * 70);
      p.rotation.y = (Math.random() - 0.5) * 0.6;
      scene.add(p);
      var pe = new THREE.LineSegments(new THREE.EdgesGeometry(pg), panelEdgeMat);
      pe.position.copy(p.position);
      pe.rotation.copy(p.rotation);
      scene.add(pe);
    }

    // 低速旋转的线框立方体，把中景填满
    var cubeMat = new THREE.LineBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.22 });
    var cubeSize = [1.2, 2.4, 1.6, 3.0, 1.4, 2.0];
    var cubes = [];
    for (var c = 0; c < 9; c++) {
      var s = cubeSize[c % cubeSize.length];
      var cg = new THREE.BoxGeometry(s, s, s);
      var cm = new THREE.LineSegments(new THREE.EdgesGeometry(cg), cubeMat);
      var ca = Math.random() * Math.PI * 2;
      var cr = 22 + Math.random() * 40;
      cm.position.set(
        Math.cos(ca) * cr,
        2 + Math.random() * 12,
        Math.sin(ca) * cr
      );
      cm.userData.spin = (Math.random() - 0.5) * 0.14;
      cubes.push(cm);
      scene.add(cm);
    }

    // 星点
    var starGeo = new THREE.BufferGeometry();
    var starPos = new Float32Array(1200 * 3);
    for (var k = 0; k < 1200; k++) {
      starPos[k * 3] = (Math.random() - 0.5) * 400;
      starPos[k * 3 + 1] = Math.random() * 90 + 4;
      starPos[k * 3 + 2] = (Math.random() - 0.5) * 400;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({
      color: 0x9be7ff, size: 0.55, transparent: true, opacity: 0.7, sizeAttenuation: true
    })));

    // 灯光
    scene.add(new THREE.HemisphereLight(0x8fd8ff, 0x0b1420, 0.38));
    var l1 = new THREE.PointLight(0x22d3ee, 1.4, 90);
    l1.position.set(10, 12, 8);
    scene.add(l1);
    var l2 = new THREE.PointLight(0x8b5cf6, 1.1, 90);
    l2.position.set(-14, 9, -12);
    scene.add(l2);

    // 小车
    car = new THREE.Group();
    var bodyMat = new THREE.MeshStandardMaterial({
      color: 0x17414f, roughness: 0.3, metalness: 0.7,
      emissive: 0x082029, emissiveIntensity: 1
    });
    var body = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.62, 3.7), bodyMat);
    body.position.y = 0.72;
    body.castShadow = false;
    car.add(body);

    var cabin = new THREE.Mesh(
      new THREE.BoxGeometry(1.55, 0.5, 1.6),
      new THREE.MeshStandardMaterial({
        color: 0x060d13, roughness: 0.08, metalness: 0.9,
        emissive: 0x081a22, emissiveIntensity: 1
      })
    );
    cabin.position.set(0, 1.14, -0.2);
    car.add(cabin);

    // 座舱轮廓，让玻璃罩在夜色里也能看清
    var cabinEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(1.57, 0.52, 1.62)),
      new THREE.LineBasicMaterial({ color: 0x7fe9fb, transparent: true, opacity: 0.5 })
    );
    cabinEdges.position.copy(cabin.position);
    car.add(cabinEdges);

    var stripe = new THREE.Mesh(
      new THREE.BoxGeometry(0.13, 0.06, 3.4),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee })
    );
    stripe.position.set(0, 1.04, 0);
    car.add(stripe);

    var wheelMat = new THREE.MeshStandardMaterial({ color: 0x18242e, roughness: 0.75 });
    var hubMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
    var wheelGeo = new THREE.CylinderGeometry(0.48, 0.48, 0.34, 16);
    var hubGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.36, 12);
    var offsets = [[-1.02, 0.48, 1.2], [1.02, 0.48, 1.2], [-1.02, 0.48, -1.25], [1.02, 0.48, -1.25]];
    offsets.forEach(function (o) {
      var w = new THREE.Mesh(wheelGeo, wheelMat);
      w.rotation.z = Math.PI / 2;
      w.position.set(o[0], o[1], o[2]);
      car.add(w);
      wheels.push(w);
      var hub = new THREE.Mesh(hubGeo, hubMat);
      hub.rotation.z = Math.PI / 2;
      hub.position.copy(w.position);
      car.add(hub);
    });

    // 尾翼，让轮廓一眼能认出是车
    var wing = new THREE.Mesh(
      new THREE.BoxGeometry(2.0, 0.07, 0.45),
      new THREE.MeshStandardMaterial({ color: 0x163f4e, roughness: 0.4, metalness: 0.6 })
    );
    wing.position.set(0, 1.14, -1.66);
    car.add(wing);

    // 车尾冷光，补一点轮廓
    var rearLight = new THREE.PointLight(0x8b5cf6, 0.9, 26);
    rearLight.position.set(0, 1.1, -3.2);
    car.add(rearLight);

    // 大灯：真实的聚光 + 地面光斑 + 车头灯罩
    var beam = new THREE.SpotLight(0xdcf8ff, 3.4, 62, 0.38, 0.72, 1.55);
    beam.position.set(0, 0.95, 1.7);
    beam.target.position.set(0, 0.05, 18);
    car.add(beam);
    car.add(beam.target);

    // 径向渐变贴图，用来画照在路面上的光池
    function lightTexture() {
      var cv = document.createElement('canvas');
      cv.width = cv.height = 128;
      var g2d = cv.getContext('2d');
      var rg = g2d.createRadialGradient(64, 64, 3, 64, 64, 64);
      rg.addColorStop(0, 'rgba(236,252,255,1)');
      rg.addColorStop(0.38, 'rgba(198,240,255,0.55)');
      rg.addColorStop(1, 'rgba(198,240,255,0)');
      g2d.fillStyle = rg;
      g2d.fillRect(0, 0, 128, 128);
      return new THREE.CanvasTexture(cv);
    }

    var pool = new THREE.Mesh(
      new THREE.PlaneGeometry(6.5, 22),
      new THREE.MeshBasicMaterial({
        map: lightTexture(), transparent: true, opacity: 0.26,
        blending: THREE.AdditiveBlending, depthWrite: false
      })
    );
    pool.rotation.x = -Math.PI / 2;
    pool.position.set(0, 0.03, 11);
    car.add(pool);

    // 车头前方的体积光锥，让“灯柱”在空中也能看见
    var coneMat = new THREE.MeshBasicMaterial({
      color: 0xbfefff, transparent: true, opacity: 0.05,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
    });
    var cone = new THREE.Mesh(new THREE.ConeGeometry(3.4, 14, 18, 1, true), coneMat);
    cone.rotation.x = -Math.PI / 2;
    cone.position.set(0, 0.9, 1.7 + 7);
    car.add(cone);

    // 大灯与尾灯
    var head = new THREE.PointLight(0xd9f7ff, 1.1, 26);
    head.position.set(0, 0.9, 2.1);
    car.add(head);
    var lampGeo = new THREE.SphereGeometry(0.12, 8, 8);
    [-0.65, 0.65].forEach(function (x) {
      var lamp = new THREE.Mesh(lampGeo, new THREE.MeshBasicMaterial({ color: 0xd9f7ff }));
      lamp.position.set(x, 0.85, 1.85);
      car.add(lamp);
      var tail = new THREE.Mesh(lampGeo, new THREE.MeshBasicMaterial({ color: 0xff5c7a }));
      tail.position.set(x, 0.85, -1.85);
      car.add(tail);
    });

    // 车底投影（假的，省一个 shadow map）
    var shadow = new THREE.Mesh(
      new THREE.CircleGeometry(2.6, 24),
      new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.45 })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.01;
    car.add(shadow);

    // 地面青色光晕，让车身从夜色里浮出来
    var glow = new THREE.Mesh(
      new THREE.RingGeometry(2.15, 2.95, 32),
      new THREE.MeshBasicMaterial({
        color: 0x22d3ee, transparent: true, opacity: 0.1,
        side: THREE.DoubleSide, depthWrite: false
      })
    );
    glow.rotation.x = -Math.PI / 2;
    glow.position.y = 0.02;
    car.add(glow);

    // 车身轮廓线
    var carEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(1.99, 0.66, 3.74)),
      new THREE.LineBasicMaterial({ color: 0x6ee7f9, transparent: true, opacity: 0.75 })
    );
    carEdges.position.y = 0.72;
    car.add(carEdges);

    scene.add(car);

    function resize() {
      var w = window.innerWidth;
      var h = window.innerHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
    }

    function onKeyDown(e) {
      var c = e.keyCode;
      if (c === 38 || c === 87) keys.t = 1;
      else if (c === 40 || c === 83) keys.b = 1;
      else if (c === 37 || c === 65) keys.l = 1;
      else if (c === 39 || c === 68) keys.r = 1;
      else return;
      lastInput = performance.now();
    }

    function onKeyUp(e) {
      var c = e.keyCode;
      if (c === 38 || c === 87) keys.t = 0;
      else if (c === 40 || c === 83) keys.b = 0;
      else if (c === 37 || c === 65) keys.l = 0;
      else if (c === 39 || c === 68) keys.r = 0;
    }

    function onPointer(e) {
      if (!root) return;
      var r = root.getBoundingClientRect();
      if (e.clientY < r.top || e.clientY > r.bottom) return;
      var nx = ((e.clientX - r.left) / Math.max(r.width, 1)) * 2 - 1;
      pointer.tx = nx;
      pointer.ty = ((e.clientY - r.top) / Math.max(r.height, 1)) * 2 - 1;
      if (pointer.dragging) {
        var dx = e.clientX - pointer.lastX;
        pointer.lastX = e.clientX;
        carState.heading -= dx * 0.004;
        keys.t = 1;
        lastInput = performance.now();
      }
    }

    function onDown(e) {
      if (!root || (e.target && e.target.closest && e.target.closest('a, button')) ) return;
      pointer.dragging = true;
      pointer.lastX = e.clientX;
      root.classList.add('h3d-driving');
    }
    function onUp() {
      pointer.dragging = false;
      keys.t = 0;
    }

    if (root) {
      root.addEventListener('pointerdown', onDown);
      root.addEventListener('touchstart', function (e) { e.preventDefault(); }, { passive: false });
    }
    window.addEventListener('pointerup', onUp);
    window.addEventListener('resize', resize);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    document.addEventListener('pointermove', onPointer);

    resize();

    var frames = 0, slowFrames = 0;

    function tick() {
      if (!state || state.disposed) return;
      var dt = Math.min(clock ? clock.getDelta() : 0.016, 0.05);

      // 车辆运动学
      var steer = (keys.r ? 1 : 0) - (keys.l ? 1 : 0);
      var throttle = keys.t ? 1 : (keys.b ? -1 : 0);
      var now = performance.now();
      var idle = (now - lastInput > 2600) && Math.abs(carState.speed) < 0.6;

      if (idle) {
        // 无人操作时缓慢巡航，车灯一路扫过地面
        idleAngle += dt * 0.17;
        carState.heading = idleAngle + Math.sin(idleAngle * 0.8) * 0.55;
        carState.speed += (4.2 - carState.speed) * dt * 0.9;
      } else {
        var grip = Math.min(1, Math.abs(carState.speed) / 4);
        carState.heading += steer * dt * 2.0 * (0.35 + grip * 0.9);
        carState.speed += throttle * dt * (throttle > 0 ? 9 : 12);
        carState.speed *= (1 - dt * 0.55);
        carState.speed = Math.max(-3, Math.min(16, carState.speed));
      }

      var fwd = new THREE.Vector3(Math.sin(carState.heading), 0, Math.cos(carState.heading));
      carState.pos.addScaledVector(fwd, carState.speed * dt);

      // 场景边界回绕，保证不会开出网格
      var lim = 120;
      if (carState.pos.x > lim) carState.pos.x = -lim;
      if (carState.pos.x < -lim) carState.pos.x = lim;
      if (carState.pos.z > lim) carState.pos.z = -lim;
      if (carState.pos.z < -lim) carState.pos.z = lim;

      car.position.copy(carState.pos);
      car.rotation.y = carState.heading;

      var spin = carState.speed * dt * 2.2;
      wheels.forEach(function (w) { w.rotation.x -= spin; });
      cubes.forEach(function (cb) {
        cb.rotation.y += cb.userData.spin * dt * 6;
        cb.rotation.x += cb.userData.spin * dt * 2;
      });

      // 相机：跟随 + 鼠标视差
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      var desired, lookAt;
      if (idle) {
        var a = carState.heading + 2.2;
        desired = new THREE.Vector3(
          carState.pos.x + Math.sin(a) * 11,
          3.3,
          carState.pos.z + Math.cos(a) * 11
        );
        lookAt = new THREE.Vector3(carState.pos.x, 1.05, carState.pos.z);
      } else {
        var back = fwd.clone().multiplyScalar(-10.5);
        desired = new THREE.Vector3(
          carState.pos.x + back.x + pointer.x * 3.2,
          3.2 + pointer.y * 1.4,
          carState.pos.z + back.z
        );
        lookAt = new THREE.Vector3(
          carState.pos.x + fwd.x * 4,
          1.5,
          carState.pos.z + fwd.z * 4
        );
      }

      // 整机左移构图：把车推到画面右侧，左侧留给文案
      var viewDir = lookAt.clone().sub(desired).normalize();
      var side = new THREE.Vector3().crossVectors(viewDir, new THREE.Vector3(0, 1, 0)).normalize();
      var bias = hasHero ? -4.6 : -3.0;
      desired.addScaledVector(side, bias);
      lookAt.addScaledVector(side, bias);

      var k = idle ? 0.028 : 0.075;
      camPos.lerp(desired, k);
      camLook.lerp(lookAt, k * 1.15);
      camera.position.copy(camPos);
      camera.lookAt(camLook);

      // 面板轻微漂浮
      panelMat.opacity = 0.05 + Math.sin(now * 0.0012) * 0.02;

      renderer.render(scene, camera);

      // 帧率保护：持续掉帧就降分辨率
      frames++;
      if (dt > 0.045) slowFrames++;
      if (frames === 120) {
        if (slowFrames > 55) renderer.setPixelRatio(1);
        frames = 0; slowFrames = 0;
      }

      state.raf = requestAnimationFrame(tick);
    }

    state = {
      root: root,
      bg: bg,
      renderer: renderer,
      raf: 0,
      disposed: false,
      onResize: resize,
      onKeyDown: onKeyDown,
      onKeyUp: onKeyUp,
      onPointer: onPointer
    };

    camPos.set(0, 7, 20);
    camera.position.copy(camPos);
    camera.lookAt(0, 1.4, 0);

    lastInput = performance.now() - 5000; // 让开场先自己巡航一圈
    tick();
  }

  function boot() {
    destroy();
    build();
  }

  document.addEventListener('DOMContentLoaded', boot);
  document.addEventListener('pjax:complete', boot);
  document.addEventListener('pjax:end', boot);
  if (document.readyState === 'interactive' || document.readyState === 'complete') {
    setTimeout(boot, 0);
  }
})();
