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

  // 代码墙贴图：深底 + 随机代码行
  function codeTexture(seed) {
    var w = 256, h = 512;
    var cv = document.createElement('canvas');
    cv.width = w; cv.height = h;
    var g = cv.getContext('2d');
    g.fillStyle = '#03080b';
    g.fillRect(0, 0, w, h);

    var words = ['const', 'let', 'await', 'async', 'function', 'return', 'if', 'else',
      '{', '}', '(', ')', '=>', '===', 'null', 'true', 'false', 'import', 'export',
      'class', 'new', 'try', 'catch', 'throw', '0x1f', '[]', '...', 'yield'];
    var pal = ['rgba(64,226,190,', 'rgba(111,231,251,', 'rgba(167,139,250,'];
    g.font = '10px "Cascadia Code", Consolas, monospace';
    var rnd = seed || 1;
    function rand() { rnd = (rnd * 16807) % 2147483647; return rnd / 2147483647; }

    for (var line = 0; line < h / 13; line++) {
      var x = 8 + rand() * 60;
      var count = 2 + Math.floor(rand() * 5);
      for (var k = 0; k < count; k++) {
        var word = words[Math.floor(rand() * words.length)];
        var a = 0.5 + rand() * 0.5;
        var color = pal[Math.floor(rand() * pal.length)];
        g.fillStyle = color + a.toFixed(2) + ')';
        g.shadowColor = color + '0.9)';
        g.shadowBlur = 4;
        g.fillText(word, x, 12 + line * 13);
        x += g.measureText(word).width + 8;
        if (x > w - 30) break;
      }
    }
    var tex = new THREE.CanvasTexture(cv);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  // 太阳使用本地 canvas 光晕，月亮使用用户提供的写实贴图
  function skyTexture(kind) {
    var cv = document.createElement('canvas');
    if (kind === 'sun') {
      cv.width = cv.height = 128;
      var sg = cv.getContext('2d');
      var rg = sg.createRadialGradient(64, 64, 3, 64, 64, 63);
      rg.addColorStop(0, 'rgba(255,252,220,1)');
      rg.addColorStop(0.24, 'rgba(255,213,128,1)');
      rg.addColorStop(0.42, 'rgba(255,164,78,0.48)');
      rg.addColorStop(1, 'rgba(255,132,48,0)');
      sg.fillStyle = rg;
      sg.fillRect(0, 0, 128, 128);
      return new THREE.CanvasTexture(cv);
    }

    // 高清月球：独立月盘、表面颗粒、陨石坑阴影与坑缘高光
    cv.width = cv.height = 512;
    var g = cv.getContext('2d');
    var halo = g.createRadialGradient(256, 256, 165, 256, 256, 250);
    halo.addColorStop(0, 'rgba(158,205,235,0.34)');
    halo.addColorStop(0.55, 'rgba(122,181,222,0.15)');
    halo.addColorStop(1, 'rgba(104,165,215,0)');
    g.fillStyle = halo;
    g.fillRect(0, 0, 512, 512);

    var disk = g.createRadialGradient(205, 170, 25, 256, 256, 215);
    disk.addColorStop(0, '#f3f5e9');
    disk.addColorStop(0.52, '#c5d1d1');
    disk.addColorStop(0.84, '#8da3ad');
    disk.addColorStop(1, '#526b7a');
    g.fillStyle = disk;
    g.beginPath(); g.arc(256, 256, 190, 0, Math.PI * 2); g.fill();

    g.save();
    g.beginPath(); g.arc(256, 256, 188, 0, Math.PI * 2); g.clip();
    var seed = 731;
    function rand() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }

    // 细小表面颗粒，避免放大后月盘过于光滑
    for (var i = 0; i < 620; i++) {
      var a = rand() * Math.PI * 2;
      var d = Math.sqrt(rand()) * 184;
      var px = 256 + Math.cos(a) * d;
      var py = 256 + Math.sin(a) * d;
      g.fillStyle = rand() > 0.48 ? 'rgba(255,255,244,0.055)' : 'rgba(30,54,66,0.06)';
      g.beginPath(); g.arc(px, py, 0.7 + rand() * 2.2, 0, Math.PI * 2); g.fill();
    }

    var craters = [[178, 190, 31], [320, 290, 43], [215, 338, 24], [315, 155, 18], [132, 278, 16]];
    for (var ci = 0; ci < 30; ci++) {
      var ca = rand() * Math.PI * 2;
      var cd = Math.sqrt(rand()) * 145;
      craters.push([256 + Math.cos(ca) * cd, 256 + Math.sin(ca) * cd, 5 + rand() * 15]);
    }
    craters.forEach(function (c) {
      var x = c[0], y = c[1], r = c[2];
      g.fillStyle = 'rgba(38,59,69,0.24)';
      g.beginPath(); g.arc(x + r * 0.08, y + r * 0.12, r, 0, Math.PI * 2); g.fill();
      g.lineWidth = Math.max(2, r * 0.13);
      g.strokeStyle = 'rgba(244,250,241,0.35)';
      g.beginPath(); g.arc(x - 1.5, y - 1.5, r * 0.86, Math.PI * 1.02, Math.PI * 1.75); g.stroke();
      g.strokeStyle = 'rgba(30,48,59,0.34)';
      g.beginPath(); g.arc(x + 1.5, y + 2, r * 0.9, 0.02, Math.PI * 0.78); g.stroke();
      g.fillStyle = 'rgba(226,235,225,0.09)';
      g.beginPath(); g.arc(x - r * 0.2, y - r * 0.2, r * 0.52, 0, Math.PI * 2); g.fill();
    });
    g.restore();
    g.lineWidth = 3;
    g.strokeStyle = 'rgba(226,242,247,0.45)';
    g.beginPath(); g.arc(256, 256, 189, 0, Math.PI * 2); g.stroke();
    return new THREE.CanvasTexture(cv);
  }

  function bodyTexture(path) {
    // 把圆形参考图展开为球面纹理，正反半球都能在连续自转时显示细节
    var cv = document.createElement('canvas');
    cv.width = 512; cv.height = 256;
    var g = cv.getContext('2d');
    var texture = new THREE.CanvasTexture(cv);
    texture.wrapS = THREE.RepeatWrapping;
    if (THREE.SRGBColorSpace) texture.colorSpace = THREE.SRGBColorSpace;
    var img = new Image();
    img.onload = function () {
      var sw = img.naturalWidth, sh = img.naturalHeight;
      var sourceCanvas = document.createElement('canvas');
      sourceCanvas.width = sw; sourceCanvas.height = sh;
      var sg = sourceCanvas.getContext('2d');
      sg.drawImage(img, 0, 0);
      var source = sg.getImageData(0, 0, sw, sh).data;
      var minX = sw, minY = sh, maxX = 0, maxY = 0;
      var avgR = 0, avgG = 0, avgB = 0, colorCount = 0;
      for (var py = 0; py < sh; py += 3) {
        for (var px = 0; px < sw; px += 3) {
          var bi = (py * sw + px) * 4;
          var br = source[bi], bg = source[bi + 1], bb = source[bi + 2];
          var bl = br * 0.2126 + bg * 0.7152 + bb * 0.0722;
          if (source[bi + 3] > 80 && bl > 18) {
            minX = Math.min(minX, px); maxX = Math.max(maxX, px);
            minY = Math.min(minY, py); maxY = Math.max(maxY, py);
            if (bl > 60) {
              avgR += br; avgG += bg; avgB += bb; colorCount++;
            }
          }
        }
      }
      if (maxX <= minX || maxY <= minY) {
        minX = 0; minY = 0; maxX = sw - 1; maxY = sh - 1;
      }
      avgR = colorCount ? avgR / colorCount : 160;
      avgG = colorCount ? avgG / colorCount : 160;
      avgB = colorCount ? avgB / colorCount : 160;
      var cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
      var rx = (maxX - minX) / 2, ry = (maxY - minY) / 2;
      var output = g.createImageData(cv.width, cv.height);
      for (var y = 0; y < cv.height; y++) {
        var lat = (y / (cv.height - 1) - 0.5) * Math.PI;
        var ny = Math.sin(lat);
        var cosLat = Math.cos(lat);
        for (var x = 0; x < cv.width; x++) {
          var lon = x / cv.width * Math.PI * 2;
          var nx = cosLat * Math.sin(lon);
          var sx = Math.max(minX, Math.min(maxX, Math.floor(cx + nx * rx * 0.93)));
          var sy = Math.max(minY, Math.min(maxY, Math.floor(cy + ny * ry * 0.93)));
          var si = (sy * sw + sx) * 4;
          if (source[si + 3] < 40) {
            sx = Math.max(minX, Math.min(maxX, Math.floor(cx + nx * rx * 0.72)));
            sy = Math.max(minY, Math.min(maxY, Math.floor(cy + ny * ry * 0.72)));
            si = (sy * sw + sx) * 4;
          }
          var r = source[si], gg = source[si + 1], b = source[si + 2];
          var lum = r * 0.2126 + gg * 0.7152 + b * 0.0722;
          var lift = Math.max(0, (96 - lum) / 96);
          r = r * (1 - lift * 0.35) + avgR * lift * 0.55;
          gg = gg * (1 - lift * 0.35) + avgG * lift * 0.55;
          b = b * (1 - lift * 0.35) + avgB * lift * 0.55;
          var di = (y * cv.width + x) * 4;
          output.data[di] = Math.min(255, r);
          output.data[di + 1] = Math.min(255, gg);
          output.data[di + 2] = Math.min(255, b);
          output.data[di + 3] = 255;
        }
      }
      g.putImageData(output, 0, 0);
      texture.needsUpdate = true;
    };
    img.src = path;
    return texture;
  }

  function planetTexture(ringed) {
    var cv = document.createElement('canvas');
    cv.width = cv.height = 256;
    var g = cv.getContext('2d');

    function ring(front) {
      g.save();
      g.translate(128, 128);
      g.rotate(-0.28);
      g.lineCap = 'round';
      g.lineWidth = front ? 13 : 18;
      g.strokeStyle = front ? 'rgba(233,206,155,0.9)' : 'rgba(153,177,184,0.55)';
      g.beginPath();
      g.ellipse(0, 0, 105, 29, 0, front ? 0 : Math.PI, front ? Math.PI : Math.PI * 2);
      g.stroke();
      g.restore();
    }

    if (ringed) ring(false);
    var radius = ringed ? 56 : 61;
    var pg = g.createRadialGradient(102, 91, 8, 133, 139, radius + 8);
    if (ringed) {
      pg.addColorStop(0, '#f3d6a2');
      pg.addColorStop(0.55, '#b97f62');
      pg.addColorStop(1, '#3b3150');
    } else {
      pg.addColorStop(0, '#a5d8ec');
      pg.addColorStop(0.55, '#4a78a4');
      pg.addColorStop(1, '#1b2448');
    }
    g.fillStyle = pg;
    g.beginPath(); g.arc(128, 128, radius, 0, Math.PI * 2); g.fill();

    if (!ringed) {
      g.save();
      g.beginPath(); g.arc(128, 128, radius - 1, 0, Math.PI * 2); g.clip();
      g.strokeStyle = 'rgba(202,183,222,0.22)';
      g.lineWidth = 9;
      [105, 130, 153].forEach(function (y) {
        g.beginPath(); g.moveTo(68, y); g.quadraticCurveTo(128, y + 9, 190, y - 3); g.stroke();
      });
      g.restore();
    }
    if (ringed) ring(true);
    return new THREE.CanvasTexture(cv);
  }

  function renderCodeTitle(element, text) {
    if (!element || !text) return;
    if (element._codeTitleCleanup) element._codeTitleCleanup();
    var wasDropped = element.getAttribute('data-dropped') === 'true';

    var rect = element.getBoundingClientRect();
    var fontSize = parseFloat(window.getComputedStyle(element).fontSize) || 44;
    var width = Math.max(260, Math.round(rect.width));
    var height = Math.ceil(fontSize * 1.35);
    var ratio = Math.min(window.devicePixelRatio || 1, 2);
    var mask = document.createElement('canvas');
    mask.width = width;
    mask.height = height;
    var mg = mask.getContext('2d');
    mg.fillStyle = '#ffffff';
    mg.font = '900 ' + fontSize + 'px "Noto Sans SC", "Microsoft YaHei", sans-serif';
    mg.textBaseline = 'middle';
    mg.fillText(text, 2, height / 2, width - 4);
    var pixels = mg.getImageData(0, 0, width, height).data;

    element.innerHTML = '';
    element.classList.add('h3d-title-particles');
    element.setAttribute('aria-label', text);
    element.setAttribute('data-title', text);
    element.setAttribute('title', wasDropped ? text : '点击掉落代码字母');

    var accessible = document.createElement('span');
    accessible.className = 'h3d-title-accessible';
    accessible.textContent = text;
    element.appendChild(accessible);

    function makeCanvas(className) {
      var canvas = document.createElement('canvas');
      canvas.className = className;
      canvas.setAttribute('aria-hidden', 'true');
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      element.appendChild(canvas);
      var context = canvas.getContext('2d');
      context.scale(ratio, ratio);
      return { canvas: canvas, context: context };
    }

    var base = makeCanvas('h3d-code-title-canvas');
    var ctx = base.context;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = '900 ' + fontSize + 'px "Noto Sans SC", "Microsoft YaHei", sans-serif';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(1, 7, 13, 0.96)';
    ctx.strokeText(text, 2, height / 2, width - 4);
    ctx.fillStyle = 'rgba(232, 253, 255, 0.94)';
    ctx.fillText(text, 2, height / 2, width - 4);
    ctx.lineWidth = 0.7;
    ctx.strokeStyle = 'rgba(240, 255, 255, 0.86)';
    ctx.strokeText(text, 2, height / 2, width - 4);

    var surface = makeCanvas('h3d-code-particle-canvas');
    var sg = surface.context;
    sg.textAlign = 'center';
    sg.textBaseline = 'middle';
    var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789{}<>[]=+*/;';
    var colors = ['#073e4b', '#0a6170', '#334768', '#5d477e', '#efffff'];
    var step = Math.max(5.8, fontSize / 6.2);
    var particles = [];

    for (var y = step / 2; y < height; y += step) {
      for (var x = step / 2; x < width; x += step) {
        var alpha = pixels[(Math.floor(y) * width + Math.floor(x)) * 4 + 3];
        if (alpha < 100) continue;
        particles.push({
          x: x, y: y,
          char: chars.charAt(Math.floor(Math.random() * chars.length)),
          size: fontSize * (0.19 + Math.random() * 0.025),
          color: colors[Math.floor(Math.random() * colors.length)],
          opacity: 0.76 + Math.random() * 0.22,
          baseOpacity: 0,
          vx: 0, vy: 0, gravity: 0,
          rotation: 0, spin: 0, delay: 0
        });
      }
    }

    function drawParticle(p) {
      sg.save();
      sg.translate(p.x, p.y);
      sg.rotate(p.rotation);
      sg.globalAlpha = p.opacity;
      sg.font = '700 ' + p.size + 'px Consolas, "Courier New", monospace';
      sg.fillStyle = p.color;
      sg.fillText(p.char, 0, 0);
      sg.restore();
    }

    particles.forEach(function (p) {
      p.baseOpacity = p.opacity;
      if (!wasDropped) drawParticle(p);
    });
    if (wasDropped) surface.canvas.style.display = 'none';

    var raf = 0;
    var dropped = wasDropped;
    function dropAll() {
      if (dropped) return;
      dropped = true;
      element.setAttribute('data-dropped', 'true');
      element.setAttribute('title', text);
      element.classList.add('h3d-code-title-dropped');
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        sg.clearRect(0, 0, width, height);
        surface.canvas.style.display = 'none';
        return;
      }
      var start = performance.now();
      var last = start;
      particles.forEach(function (p) {
        p.vx = (Math.random() - 0.5) * 70;
        p.vy = 15 + Math.random() * 75;
        p.gravity = 580 + Math.random() * 260;
        p.spin = (Math.random() - 0.5) * 7;
        p.delay = Math.random() * 120;
      });
      function frame(now) {
        var elapsed = now - start;
        var dt = Math.min((now - last) / 1000, 0.034);
        last = now;
        sg.clearRect(0, 0, width, height);
        particles.forEach(function (p) {
          var local = elapsed - p.delay;
          if (local > 0) {
            p.vy += p.gravity * dt;
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.rotation += p.spin * dt;
            p.opacity = p.baseOpacity * Math.max(0, 1 - Math.max(0, local - 480) / 900);
          }
          if (p.opacity > 0) drawParticle(p);
        });
        if (elapsed < 1700) {
          raf = requestAnimationFrame(frame);
        } else {
          sg.clearRect(0, 0, width, height);
          surface.canvas.style.display = 'none';
          raf = 0;
        }
      }
      raf = requestAnimationFrame(frame);
    }

    function onClick(e) {
      e.preventDefault();
      e.stopPropagation();
      dropAll();
    }
    function onPointerDown(e) { e.stopPropagation(); }
    function onKeyDown(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        dropAll();
      }
    }
    if (!wasDropped) {
      element.tabIndex = 0;
      element.addEventListener('click', onClick);
      element.addEventListener('pointerdown', onPointerDown);
      element.addEventListener('keydown', onKeyDown);
    }
    element._codeTitleCleanup = function () {
      if (raf) cancelAnimationFrame(raf);
      element.removeEventListener('click', onClick);
      element.removeEventListener('pointerdown', onPointerDown);
      element.removeEventListener('keydown', onKeyDown);
      element._codeTitleCleanup = null;
    };
  }

  function destroy() {
    if (!state) return;
    state.disposed = true;
    if (state.raf) cancelAnimationFrame(state.raf);
    window.removeEventListener('resize', state.onResize);
    window.removeEventListener('keydown', state.onKeyDown);
    window.removeEventListener('keyup', state.onKeyUp);
    document.removeEventListener('pointermove', state.onPointer);
    document.removeEventListener('blog:scene-change', state.onSceneChange);
    if (state.renderer) {
      state.renderer.dispose();
    }
    if (state.root) {
      var title = state.root.querySelector('.h3d-title');
      if (title && title._codeTitleCleanup) title._codeTitleCleanup();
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

      var title = root.querySelector('.h3d-title');
      title.textContent = name;

      var anchor = document.querySelector('section.section') || document.body.lastChild;
      document.body.insertBefore(root, anchor);
      renderCodeTitle(title, name);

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
    var sceneSuspended = document.body.getAttribute('data-active-scene') === 'planet';
    var renderer, scene, camera, car, wheels = [], clock;
    var keys = { t: 0, b: 0, l: 0, r: 0 };
    var carState = { heading: 0, speed: 0, pos: new THREE.Vector3(0, 0, 0) };
    var lastInput = 0;
    var pointer = { x: 0, y: 0, tx: 0, ty: 0, dragging: false, lastX: 0 };
    var camPos = new THREE.Vector3(0, 6, 16);
    var camLook = new THREE.Vector3(0, 1, 0);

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
    scene.background = new THREE.Color(0x03070d);
    scene.fog = new THREE.FogExp2(0x04080b, 0.016);

    camera = new THREE.PerspectiveCamera(58, 1, 0.1, 500);

    clock = new THREE.Clock();

    // 太阳、月亮和八大行星均为独立对象，各自拥有贴图、名称和运动状态
    var skyColor = scene.background;

    function makeBodyLabel(text) {
      var cv = document.createElement('canvas');
      cv.width = 256; cv.height = 80;
      var g = cv.getContext('2d');
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '600 30px "Noto Sans SC", "Microsoft YaHei", sans-serif';
      g.shadowColor = 'rgba(64, 207, 232, 0.55)';
      g.shadowBlur = 10;
      g.fillStyle = 'rgba(232, 247, 250, 0.96)';
      g.fillText(text, 128, 31);
      g.shadowBlur = 0;
      var line = g.createLinearGradient(84, 0, 172, 0);
      line.addColorStop(0, 'rgba(77,216,238,0)');
      line.addColorStop(0.5, 'rgba(126,232,241,0.8)');
      line.addColorStop(1, 'rgba(77,216,238,0)');
      g.fillStyle = line;
      g.fillRect(84, 57, 88, 2);
      var label = new THREE.Sprite(new THREE.SpriteMaterial({
        map: new THREE.CanvasTexture(cv), transparent: true, opacity: 0,
        depthWrite: false, depthTest: false, fog: false
      }));
      label.scale.set(22, 6.8, 1);
      label.renderOrder = 15;
      scene.add(label);
      return label;
    }

    var celestialGeometry = new THREE.SphereGeometry(0.5, 48, 32);
    function makeCelestialSphere(path) {
      var texture = bodyTexture(path);
      // 天体保留真实球面网格与自转，但不接收方向光，避免表面出现半圆黑影
      var material = new THREE.MeshBasicMaterial({
        map: texture, color: 0xffffff, transparent: true, fog: false
      });
      return new THREE.Mesh(celestialGeometry, material);
    }

    var sun = makeCelestialSphere('/img/sun-reference.png');
    var moon = makeCelestialSphere('/img/moon-reference.png');
    sun.scale.set(32, 32, 32);
    moon.scale.set(20, 20, 20);
    sun.renderOrder = 7;
    moon.renderOrder = 8;
    scene.add(sun);
    scene.add(moon);
    var sunLabel = makeBodyLabel('太阳');
    var moonLabel = makeBodyLabel('月亮');

    // 轨道按距太阳由近到远排列；速度为便于观看的压缩比例，而非真实星历
    var planetDefs = [
      { key: 'mercury', name: '水星', radius: 34, size: 13, phase: 0.10, speed: 0.040, spin: 0.22 },
      { key: 'venus', name: '金星', radius: 46, size: 17, phase: 0.85, speed: 0.031, spin: -0.10 },
      { key: 'earth', name: '地球', radius: 59, size: 18, phase: 1.55, speed: 0.026, spin: 0.34 },
      { key: 'mars', name: '火星', radius: 72, size: 15, phase: 2.20, speed: 0.021, spin: 0.30 },
      { key: 'jupiter', name: '木星', radius: 90, size: 28, phase: 2.90, speed: 0.016, spin: 0.48 },
      { key: 'saturn', name: '土星', radius: 108, size: 27, phase: 3.60, speed: 0.013, spin: 0.43 },
      { key: 'uranus', name: '天王星', radius: 126, size: 21, phase: 4.35, speed: 0.010, spin: -0.27 },
      { key: 'neptune', name: '海王星', radius: 144, size: 21, phase: 5.10, speed: 0.008, spin: 0.29 }
    ];
    function makeSaturnRing() {
      var cv = document.createElement('canvas');
      cv.width = cv.height = 256;
      var g = cv.getContext('2d');
      for (var r = 74; r < 126; r += 3) {
        var alpha = 0.22 + ((r * 17) % 45) / 100;
        g.strokeStyle = 'rgba(221, 205, 171,' + alpha.toFixed(2) + ')';
        g.lineWidth = r % 9 === 0 ? 3 : 1.5;
        g.beginPath(); g.arc(128, 128, r, 0, Math.PI * 2); g.stroke();
      }
      var ring = new THREE.Mesh(
        new THREE.RingGeometry(0.64, 1.04, 96),
        new THREE.MeshBasicMaterial({
          map: new THREE.CanvasTexture(cv), color: 0xe6d7b9,
          transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false, fog: false
        })
      );
      ring.rotation.x = 1.05;
      ring.rotation.y = 0.18;
      return ring;
    }

    var planetBodies = planetDefs.map(function (def) {
      var key = def.key === 'saturn' ? 'saturn-body' : def.key;
      var body = makeCelestialSphere('/img/planets/' + key + '.png');
      body.renderOrder = 6;
      body.rotation.z = def.key === 'uranus' ? 1.1 : (def.key === 'saturn' ? -0.3 : 0);
      var ring = null;
      if (def.key === 'saturn') {
        ring = makeSaturnRing();
        body.add(ring);
      }
      scene.add(body);
      return { def: def, body: body, ring: ring, label: makeBodyLabel(def.name) };
    });

    var starPositions = [];
    for (var si = 0; si < 360; si++) {
      var sa = Math.random() * Math.PI * 2;
      var sr = 170 + Math.random() * 100;
      starPositions.push(Math.cos(sa) * sr, 25 + Math.random() * 130, Math.sin(sa) * sr);
    }
    var starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starPositions, 3));
    var stars = new THREE.Points(starGeometry, new THREE.PointsMaterial({
      color: 0xb9e5ff, size: 0.72, transparent: true, opacity: 0.7,
      depthWrite: false, fog: false
    }));
    scene.add(stars);

    // 独立空间光源给球体形成真实受光面与背光面
    var spaceLight = new THREE.DirectionalLight(0xe9f5ff, 2.0);
    spaceLight.position.set(-80, 120, -60);
    scene.add(spaceLight);

    // 小车位于地球表面：地面使用地球纹理，地球本身不再出现在前方天空中
    var earthSurface = bodyTexture('/img/planets/earth.png');
    earthSurface.wrapS = earthSurface.wrapT = THREE.RepeatWrapping;
    earthSurface.repeat.set(38, 38);
    var floorMat = new THREE.MeshStandardMaterial({
      map: earthSurface, color: 0x4c6873, roughness: 0.95, metalness: 0.02
    });
    var floor = new THREE.Mesh(
      new THREE.PlaneGeometry(4000, 4000),
      floorMat
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.02;
    scene.add(floor);

    var grid = new THREE.GridHelper(300, 120, 0x1a5a52, 0x0a2422);
    grid.material.opacity = 0.62;
    grid.material.transparent = true;
    grid.position.y = 0;
    scene.add(grid);

    // 两道代码墙，夹出一条峡谷；每块墙体按车的位置循环复用，所以永远开不到尽头
    var wallTex = codeTexture(23);
    var wallTex2 = codeTexture(97);
    var tiles = [];
    var TILE = 14, RING = 280;
    for (var ti = 0; ti < 20; ti++) {
      var tz = -140 + ti * TILE;
      [-1, 1].forEach(function (side) {
        var w = 7 + Math.random() * 4;
        var h = 14 + Math.random() * 22;
        var d = 9;
        var x = side * (26 + Math.random() * 7);

        var group = new THREE.Group();
        group.position.set(0, 0, tz);

        var block = new THREE.Mesh(
          new THREE.BoxGeometry(w, h, d),
          new THREE.MeshStandardMaterial({
            color: 0x050e12, roughness: 0.85, metalness: 0.15,
            emissive: 0x0b3034, emissiveIntensity: 0.6
          })
        );
        block.position.set(x, h / 2, 0);
        group.add(block);

        var edge = new THREE.LineSegments(
          new THREE.EdgesGeometry(new THREE.BoxGeometry(w, h, d)),
          new THREE.LineBasicMaterial({ color: 0x2fd8c4, transparent: true, opacity: 0.4 })
        );
        edge.position.copy(block.position);
        group.add(edge);

        // 朝向走廊的一面贴代码
        var face = new THREE.Mesh(
          new THREE.PlaneGeometry(w * 0.96, h * 0.96),
          new THREE.MeshBasicMaterial({
            map: (ti % 2 === 0 ? wallTex : wallTex2),
            transparent: true, opacity: 0.72,
            blending: THREE.AdditiveBlending, depthWrite: false
          })
        );
        face.position.set(x - side * (w / 2 + 0.02), h / 2, 0);
        face.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2;
        group.add(face);

        // 代码文字后面的独立发光底板，夜间呈现真正的屏幕背光
        var backGlow = new THREE.Mesh(
          new THREE.PlaneGeometry(w * 0.98, h * 0.98),
          new THREE.MeshBasicMaterial({
            color: 0x18b7a6, transparent: true, opacity: 0.16,
            blending: THREE.AdditiveBlending, depthWrite: false,
            side: THREE.DoubleSide
          })
        );
        backGlow.position.set(x - side * (w / 2 + 0.012), h / 2, 0);
        backGlow.rotation.copy(face.rotation);
        group.add(backGlow);

        // 每块墙独立控制背光，车开过去后可以单独熄灭
        group.userData.face = face;
        group.userData.backGlow = backGlow;
        group.userData.edge = edge;
        group.userData.block = block;
        group.userData.glow = tz >= 0 ? 1 : 0;

        scene.add(group);
        tiles.push(group);
      });
    }

    // 地面两侧的导光线：随车分段吸附，看不出接缝
    var rails = [];
    [-3.4, 3.4].forEach(function (x) {
      var rail = new THREE.Mesh(
        new THREE.BoxGeometry(0.09, 0.03, 2000),
        new THREE.MeshBasicMaterial({ color: 0x1aa89a })
      );
      rail.position.set(x, 0.02, 0);
      scene.add(rail);
      rails.push(rail);
    });

    // 悬浮的线框方块，让中景不空
    var cubeMat = new THREE.LineBasicMaterial({ color: 0x6ef0d5, transparent: true, opacity: 0.32 });
    var cubeSize = [1.5, 2.4, 1.9, 3.2, 1.7, 2.6];
    var cubes = [];
    for (var c = 0; c < 10; c++) {
      var s = cubeSize[c % cubeSize.length];
      var cg = new THREE.BoxGeometry(s, s, s);
      var cm = new THREE.LineSegments(new THREE.EdgesGeometry(cg), cubeMat);
      cm.position.set(
        (Math.random() - 0.5) * 40,
        4 + Math.random() * 14,
        -140 + Math.random() * 280
      );
      cm.userData.spin = (Math.random() - 0.5) * 0.2;
      cubes.push(cm);
      scene.add(cm);
    }

    // 灯光：环境光随时间流变化，青色与紫色只作夜间补光
    var hemi = new THREE.HemisphereLight(0x7fe6d8, 0x04100e, 0.42);
    scene.add(hemi);
    var l1 = new THREE.PointLight(0x22d3ee, 1.5, 90);
    l1.position.set(10, 14, -10);
    scene.add(l1);
    var l2 = new THREE.PointLight(0x8b5cf6, 1.0, 90);
    l2.position.set(-14, 10, 20);
    scene.add(l2);
    var sunLight = new THREE.DirectionalLight(0xffc07a, 0);
    scene.add(sunLight);
    scene.add(sunLight.target);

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

    // 双大灯：左右各一束真实聚光，分别照亮前方路面
    var headlights = [];
    [-0.65, 0.65].forEach(function (x) {
      var beam = new THREE.SpotLight(0xdcf8ff, 4.8, 60, 0.2, 0.72, 1.25);
      beam.position.set(x, 0.95, 1.7);
      beam.target.position.set(x * 3.2, 0.05, 18);
      car.add(beam);
      car.add(beam.target);
      headlights.push(beam);
    });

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

    var poolTexture = lightTexture();
    var lightPools = [];
    [-1.75, 1.75].forEach(function (x) {
      var pool = new THREE.Mesh(
        new THREE.PlaneGeometry(1.9, 25),
        new THREE.MeshBasicMaterial({
          map: poolTexture, transparent: true, opacity: 0.36,
          blending: THREE.AdditiveBlending, depthWrite: false
        })
      );
      pool.rotation.x = -Math.PI / 2;
      pool.position.set(x, 0.03, 13);
      car.add(pool);
      lightPools.push(pool);
    });

    // 两条独立的体积光锥，让左右灯柱在空气中也清晰可见
    var beamCones = [];
    var coneGeometry = new THREE.ConeGeometry(1.55, 14, 18, 1, true);
    [-0.65, 0.65].forEach(function (x) {
      var cone = new THREE.Mesh(coneGeometry, new THREE.MeshBasicMaterial({
        color: 0xbfefff, transparent: true, opacity: 0.055,
        blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
      }));
      cone.rotation.x = -Math.PI / 2;
      cone.rotation.y = x * 0.32;
      cone.position.set(x, 0.9, 1.7 + 7);
      car.add(cone);
      beamCones.push(cone);
    });

    // 大灯与尾灯
    var head = new THREE.PointLight(0xd9f7ff, 0.65, 26);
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

    // 90 秒完成一次昼夜循环；开场接近日出，几秒后太阳从道路尽头升起
    var skyPhase = 0.94;
    var orbitTime = 0;
    var dayLightLevel = 0;
    var skyFocus = 1;
    var nightSky = new THREE.Color(0x02060d);
    var daySky = new THREE.Color(0x31586d);
    var duskSky = new THREE.Color(0x572c28);
    var nightFog = new THREE.Color(0x04080b);
    var dayFog = new THREE.Color(0x203b46);
    var nightFloor = new THREE.Color(0x04070b);
    var dayFloor = new THREE.Color(0x172a31);
    var nightHemi = new THREE.Color(0x7fe6d8);
    var dayHemi = new THREE.Color(0xc3e4ed);
    var dawnHemi = new THREE.Color(0xffbd83);
    var dawnSun = new THREE.Color(0xffa65c);
    var daySun = new THREE.Color(0xfff1d0);

    function updateAtmosphere(dt) {
      skyPhase = (skyPhase + dt / 90) % 1;
      orbitTime += dt;
      var angle = skyPhase * Math.PI * 2;
      var moonAngle = angle + Math.PI;
      var sunHeight = Math.sin(angle);
      var moonHeight = Math.sin(moonAngle);
      dayLightLevel = THREE.MathUtils.smoothstep(sunHeight, -0.16, 0.3);
      var night = 1 - dayLightLevel;
      var twilight = Math.max(0, 1 - Math.abs(sunHeight) / 0.32);

      // 只在“升起”阶段把镜头交给道路前方，太阳和月亮使用同一规则
      function risingFocus(height, a) {
        if (Math.cos(a) <= 0) return 0;
        return 1 - THREE.MathUtils.smoothstep(height, 0.16, 0.52);
      }
      skyFocus = Math.max(
        risingFocus(sunHeight, angle),
        risingFocus(moonHeight, moonAngle)
      );

      skyColor.copy(nightSky).lerp(daySky, dayLightLevel).lerp(duskSky, twilight * 0.42);
      scene.fog.color.copy(nightFog).lerp(dayFog, dayLightLevel).lerp(duskSky, twilight * 0.2);
      scene.fog.density = 0.016 - dayLightLevel * 0.0035;
      floorMat.color.copy(nightFloor).lerp(dayFloor, dayLightLevel);
      grid.material.opacity = 0.35 + night * 0.27;

      hemi.intensity = 0.34 + dayLightLevel * 0.52;
      hemi.color.copy(nightHemi).lerp(dayHemi, dayLightLevel).lerp(dawnHemi, twilight * 0.55);
      l1.intensity = 0.25 + night * 1.25;
      l2.intensity = 0.2 + night * 0.8;
      sunLight.position.set(
        carState.pos.x - 25,
        8 + Math.max(0, sunHeight) * 55,
        carState.pos.z + Math.cos(angle) * 75
      );
      sunLight.target.position.set(carState.pos.x, 0, carState.pos.z);
      sunLight.intensity = dayLightLevel * 0.85 + twilight * 0.18;
      sunLight.color.copy(dawnSun).lerp(daySun, dayLightLevel);

      function fitSize(body, baseSize) {
        // 天体经过头顶时同步缩小世界尺寸，保持贴近但不过度遮挡画面
        var distance = body.position.distanceTo(camera.position);
        var size = baseSize * THREE.MathUtils.clamp(distance / 180, 0.24, 1.15);
        body.scale.set(size, size, size);
      }
      function placeBody(body, a) {
        // 从道路正前方升起，经过头顶，最后落向车尾后方的道路
        body.position.set(
          carState.pos.x,
          -3 + Math.sin(a) * 50 + (body === moon ? 40 : 0),
          carState.pos.z + Math.cos(a) * 180
        );
        body.material.opacity = THREE.MathUtils.clamp((Math.sin(a) + 0.04) * 4, 0, 1);
        fitSize(body, body === moon ? 92 : 32);
      }
      placeBody(sun, angle);
      placeBody(moon, moonAngle);
      sun.rotation.y += dt * 0.08;
      moon.rotation.y += dt * 0.05;

      function updateBodyLabel(body, label, width) {
        label.position.copy(body.position);
        label.position.y += body.scale.y * 0.6 + 2;
        var labelFit = THREE.MathUtils.clamp(body.position.distanceTo(camera.position) / 180, 0.65, 1.3);
        label.scale.set(width * labelFit, width * labelFit * 0.31, 1);
        label.material.opacity = body.material.opacity;
      }
      updateBodyLabel(sun, sunLabel, 20);
      updateBodyLabel(moon, moonLabel, 32);

      // 每颗行星有独立轨道半径、相位和角速度，名称随自己的天体移动
      var phases = [0.15, 1.44, 2.06, 2.68, 3.30, 3.92, 4.54, 5.16];
      var heights = [0, 4, 3, 0, 4, 8, 7, 0];
      planetBodies.forEach(function (p, index) {
        var def = p.def;
        if (def.key === 'earth') {
          p.body.visible = false;
          p.label.visible = false;
          return;
        }
        var a = phases[index] + orbitTime * def.speed;
        var layoutScale = window.innerWidth < 1100 ? 0.62 : 0.9;
        var visualScale = window.innerWidth < 1100 ? 0.85 : 1;
        var localX = Math.cos(a) * def.radius * layoutScale;
        var localZ = 190 + Math.sin(a) * def.radius * 0.32 * layoutScale;
        // 固定在世界 +Z 方向；不随车头或镜头转向而旋转
        p.body.position.set(
          carState.pos.x + localX,
          48 + heights[index] + Math.sin(a + index * 0.35) * def.radius * 0.06 + index * 0.2,
          carState.pos.z + localZ
        );
        p.body.rotation.y += dt * def.spin;
        var distance = p.body.position.distanceTo(camera.position);
        var size = def.size * visualScale * THREE.MathUtils.clamp(distance / 180, 0.52, 1.12);
        p.body.scale.set(size, size, size);
        p.body.material.opacity = 0.55 + night * 0.38;
        if (p.ring) p.ring.material.opacity = p.body.material.opacity * 0.76;
        updateBodyLabel(p.body, p.label, (def.name.length === 3 ? 26 : 22) * visualScale);
      });

      stars.position.set(carState.pos.x, 0, carState.pos.z);
      // 只保留星星跟随月升出现，也随月落、日出慢慢隐去
      var moonVisibility = THREE.MathUtils.clamp((moonHeight + 0.02) * 3.5, 0, 1);
      stars.material.opacity = moonVisibility * night * 0.78;

      // 白天仍保留灯束，夜晚增强，保证两种光效始终都存在
      var lampPower = 0.35 + night * 0.65;
      headlights.forEach(function (b) { b.intensity = 4.8 * lampPower; });
      lightPools.forEach(function (p) { p.material.opacity = 0.36 * lampPower; });
      beamCones.forEach(function (c) { c.material.opacity = 0.075 * lampPower; });
      head.intensity = 0.25 + night * 0.5;
    }

    function resize() {
      var w = window.innerWidth;
      var h = window.innerHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
      if (root) {
        var title = root.querySelector('.h3d-title');
        if (title) renderCodeTitle(title, title.getAttribute('data-title') || title.textContent);
      }
    }

    function isReading() {
      // 非首页始终按阅读处理；首页滚过首屏的 35% 后也交还给自动巡航。
      if (!hasHero || !root) return true;
      return window.scrollY > Math.max(160, root.offsetHeight * 0.35);
    }

    function onKeyDown(e) {
      var c = e.keyCode;
      if (c !== 38 && c !== 87 && c !== 40 && c !== 83 &&
          c !== 37 && c !== 65 && c !== 39 && c !== 68) return;
      // 阅读时方向键 / WASD 不接管车辆，避免按 ↓ 看正文却把车开偏。
      if (isReading()) {
        keys.t = keys.b = keys.l = keys.r = 0;
        return;
      }
      if (c === 38 || c === 87) keys.t = 1;
      else if (c === 40 || c === 83) keys.b = 1;
      else if (c === 37 || c === 65) keys.l = 1;
      else if (c === 39 || c === 68) keys.r = 1;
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
      if (!root || sceneSuspended || (e.target && e.target.closest && e.target.closest('a, button, .asteroid-planet-mount, .blog-scene-switch')) ) return;
      pointer.dragging = true;
      pointer.lastX = e.clientX;
      root.classList.add('h3d-driving');
    }
    function onUp() {
      pointer.dragging = false;
      keys.t = 0;
    }

    function onSceneChange(e) {
      var suspend = e.detail === 'planet';
      if (suspend) {
        sceneSuspended = true;
        pointer.dragging = false;
        keys = { t: 0, b: 0, l: 0, r: 0 };
        if (state && state.raf) cancelAnimationFrame(state.raf);
        if (state) state.raf = 0;
      } else if (sceneSuspended) {
        sceneSuspended = false;
        if (state && !state.disposed && !state.raf) {
          if (clock) clock.getDelta();
          tick();
        }
      }
    }

    if (root) {
      root.addEventListener('pointerdown', onDown);
      root.addEventListener('touchstart', function (e) {
        if (!sceneSuspended) e.preventDefault();
      }, { passive: false });
    }
    document.addEventListener('blog:scene-change', onSceneChange);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('resize', resize);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    document.addEventListener('pointermove', onPointer);

    resize();

    var frames = 0, slowFrames = 0;

    function angleDelta(a, b) {
      var d = (a - b) % (Math.PI * 2);
      if (d > Math.PI) d -= Math.PI * 2;
      if (d < -Math.PI) d += Math.PI * 2;
      return d;
    }

    function tick() {
      if (!state || state.disposed) return;
      state.raf = 0;
      if (sceneSuspended) return;
      var dt = Math.min(clock ? clock.getDelta() : 0.016, 0.05);
      updateAtmosphere(dt);

      // 车辆运动学
      var steer = (keys.r ? 1 : 0) - (keys.l ? 1 : 0);
      var throttle = keys.t ? 1 : (keys.b ? -1 : 0);
      var now = performance.now();
      // 只看“有没有人操作”，不看车速：之前把车速当前提，会在 0.6 上下反复切换，看着像抖
      // 阅读正文时立即自动巡航；首屏则在停止操作 2.6 秒后接管。
      var idle = isReading() || (now - lastInput) > 2600;

      if (idle) {
        // 无人操作或阅读正文时：柔和回到路中央，随后沿 +Z 方向匀速直行。
        // 用偏离中心的距离计算目标航向；接近中心后固定为 0，不再左右画弧。
        var cruiseHeading = Math.abs(carState.pos.x) < 0.025
          ? 0
          : Math.atan2(-carState.pos.x * 0.38, 4.2);
        carState.heading += angleDelta(cruiseHeading, carState.heading) * Math.min(1, dt * 3.2);
        if (Math.abs(carState.pos.x) < 0.025) {
          carState.pos.x = 0;
          carState.heading += angleDelta(0, carState.heading) * Math.min(1, dt * 4.0);
        }
        carState.speed += (4.2 - carState.speed) * Math.min(1, dt * 1.4);
      } else {
        var grip = Math.min(1, Math.abs(carState.speed) / 4);
        carState.heading += steer * dt * 2.0 * (0.35 + grip * 0.9);
        carState.speed += throttle * dt * (throttle > 0 ? 9 : 12);
        carState.speed *= (1 - dt * 0.55);
        carState.speed = Math.max(-3, Math.min(16, carState.speed));
      }

      var fwd = new THREE.Vector3(Math.sin(carState.heading), 0, Math.cos(carState.heading));
      carState.pos.addScaledVector(fwd, carState.speed * dt);

      // 横向留在峡谷里，纵向交给循环，开多久都不会到头
      var limX = 20;
      if (carState.pos.x > limX) { carState.pos.x = limX; carState.speed *= 0.6; }
      if (carState.pos.x < -limX) { carState.pos.x = -limX; carState.speed *= 0.6; }

      // 峡谷墙体按车位置环形复用；网格按 2.5 的格子吸附，看不出漂移
      tiles.forEach(function (tile) {
        var rel = tile.position.z - carState.pos.z;
        if (rel < -140) tile.position.z += RING;
        else if (rel > 140) tile.position.z -= RING;

        // 前方代码保持背光，车尾后的代码逐渐熄灭；循环到前方时重新点亮
        var targetGlow = rel < -3 ? 0 : (rel < 3 ? (rel + 3) / 6 : 1);
        var data = tile.userData;
        data.glow += (targetGlow - data.glow) * Math.min(1, dt * 3.6);
        var nightGlow = 1 - dayLightLevel;
        data.face.material.opacity = 0.008 + data.glow * (0.28 + nightGlow * 0.72);
        data.face.material.color.setScalar(1 + nightGlow * 0.65);
        data.backGlow.material.opacity = data.glow * nightGlow * 0.2;
        data.edge.material.opacity = 0.015 + data.glow * (0.12 + nightGlow * 0.5);
        data.block.material.emissiveIntensity = 0.02 + data.glow * (0.08 + nightGlow * 1.15);
      });
      grid.position.set(
        Math.round(carState.pos.x / 2.5) * 2.5,
        0,
        Math.round(carState.pos.z / 2.5) * 2.5
      );
      rails.forEach(function (r) { r.position.z = Math.round(carState.pos.z / 10) * 10; });
      cubes.forEach(function (cb) {
        var relZ = cb.position.z - carState.pos.z;
        if (relZ < -140) cb.position.z += 280;
        else if (relZ > 140) cb.position.z -= 280;
      });

      car.position.copy(carState.pos);
      car.rotation.y = carState.heading;

      var spin = carState.speed * dt * 2.2;
      wheels.forEach(function (w) { w.rotation.x -= spin; });

      // 相机：跟随 + 鼠标视差
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      var desired, lookAt;
      var reading = isReading();
      var viewFocus = reading ? 1 : Math.max(0.82, skyFocus);
      if (idle) {
        var a = carState.heading + 2.2;
        desired = new THREE.Vector3(
          carState.pos.x + Math.sin(a) * 11,
          3.3,
          carState.pos.z + Math.cos(a) * 11
        );
        lookAt = new THREE.Vector3(carState.pos.x, 1.05, carState.pos.z);

        if (viewFocus > 0) {
          // 阅读或日月升起时，镜头与车头保持同向，看向远处道路
          var chaseBack = fwd.clone().multiplyScalar(-11.5);
          var chaseDesired = new THREE.Vector3(
            carState.pos.x + chaseBack.x,
            4.0,
            carState.pos.z + chaseBack.z
          );
          var chaseLook = new THREE.Vector3(
            carState.pos.x + fwd.x * 26,
            2.4,
            carState.pos.z + fwd.z * 26
          );
          desired.lerp(chaseDesired, viewFocus);
          lookAt.lerp(chaseLook, viewFocus);
        }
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

      // 普通首屏把车放在右侧；日出、月升和阅读时尽量保持道路居中
      var viewDir = lookAt.clone().sub(desired).normalize();
      var side = new THREE.Vector3().crossVectors(viewDir, new THREE.Vector3(0, 1, 0)).normalize();
      var bias = hasHero ? -4.6 : -3.0;
      if (reading) bias = 0;
      else if (idle) bias *= 1 - viewFocus * 0.35;
      desired.addScaledVector(side, bias);
      lookAt.addScaledVector(side, bias);

      var k = reading ? 0.055 : (idle ? 0.032 : 0.075);
      camPos.lerp(desired, k);
      camLook.lerp(lookAt, k * 1.15);
      camera.position.copy(camPos);
      camera.lookAt(camLook);

      // 线框方块缓慢自转，给静态画面一点呼吸感
      cubes.forEach(function (cb) {
        cb.rotation.y += cb.userData.spin * dt;
        cb.rotation.x += cb.userData.spin * dt * 0.5;
      });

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
      onPointer: onPointer,
      onSceneChange: onSceneChange
    };

    camPos.set(carState.pos.x, 4.0, carState.pos.z - 11.5);
    camLook.set(carState.pos.x, 2.4, carState.pos.z + 26);
    camera.position.copy(camPos);
    camera.lookAt(camLook);

    lastInput = performance.now() - 5000; // 让开场先自己巡航一圈
    if (!sceneSuspended) tick();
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
