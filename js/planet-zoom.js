/* 缩放试验：滚轮向下退出到宇宙，向上驶入代码峡谷；完整星球组件按需加载。 */
(function () {
  var cleanupCurrent = null;
  function clamp(v) { return Math.max(0, Math.min(1, v)); }

  function boot() {
    if (cleanupCurrent) {
      cleanupCurrent();
      cleanupCurrent = null;
    }
    var hero = document.getElementById('h3d');
    if (!hero) return;
    var bg = document.getElementById('h3d-bg');
    var ui = hero.querySelector('.h3d-ui');
    var zoom = 1;
    var mode = 'canyon';
    var bundleLoading = false;
    var planetMounted = false;

    var mount = document.createElement('div');
    mount.className = 'asteroid-planet-mount is-zoom-mode';
    mount.style.display = 'none';
    mount.innerHTML = '<div class="asteroid-planet-loading">正在构建星球、车辆与陨石带…</div>';
    hero.appendChild(mount);

    var controls = document.createElement('div');
    controls.className = 'blog-zoom-control';
    controls.setAttribute('aria-label', '星球缩放控制');
    controls.innerHTML =
      '<button type="button" data-zoom="out" aria-label="缩小到宇宙">−</button>' +
      '<span class="blog-zoom-value">地表</span>' +
      '<button type="button" data-zoom="in" aria-label="放大到代码峡谷">+</button>' +
      '<a href="#h3d-skip">读笔记</a>';
    hero.appendChild(controls);

    var value = controls.querySelector('.blog-zoom-value');
    function notify(nextMode) {
      if (mode === nextMode) return;
      mode = nextMode;
      document.body.setAttribute('data-active-scene', mode);
      document.dispatchEvent(new CustomEvent('blog:scene-change', { detail: mode }));
    }

    function mountPlanet() {
      if (planetMounted) return;
      if (window.mountAsteroidPlanet) {
        window.mountAsteroidPlanet(mount);
        planetMounted = true;
        requestAnimationFrame(function () { setZoom(zoom); });
        return;
      }
      if (bundleLoading) return;
      bundleLoading = true;
      var script = document.createElement('script');
      script.src = '/js/asteroid-planet.js?v=20261215-asteroid-zoom4';
      script.async = true;
      script.onload = function () {
        bundleLoading = false;
        if (zoom < 0.985 && document.body.contains(mount)) mountPlanet();
      };
      script.onerror = function () {
        bundleLoading = false;
        var loading = mount.querySelector('.asteroid-planet-loading');
        if (loading) loading.textContent = '星球资源加载失败，请继续滚动重试';
        script.remove();
      };
      document.head.appendChild(script);
    }

    function setZoom(next) {
      zoom = clamp(next);
      var canyonOpacity = clamp((zoom - 0.10) / 0.90);
      var planetOpacity = clamp((1 - zoom) * 1.45);
      var uiOpacity = clamp((zoom - 0.42) / 0.58);
      var copyOpacity = clamp((0.28 - zoom) / 0.28);
      mount.style.setProperty('--zoom-copy', String(copyOpacity));
      mount.style.setProperty('--zoom-copy-visibility', copyOpacity <= 0 ? 'hidden' : 'visible');
      mount.style.display = zoom < 0.985 ? 'block' : 'none';
      mount.style.opacity = String(planetOpacity);
      mount.style.transform = 'scale(' + (1 + zoom * 0.58) + ')';
      mount.style.pointerEvents = zoom < 0.38 ? 'auto' : 'none';
      if (bg) {
        bg.style.opacity = String(canyonOpacity);
        bg.style.visibility = canyonOpacity <= 0 ? 'hidden' : 'visible';
        bg.style.transform = 'scale(' + (1 + (1 - zoom) * 0.24) + ')';
        bg.style.transformOrigin = '50% 50%';
      }
      if (ui) {
        ui.style.opacity = String(uiOpacity);
        ui.style.visibility = uiOpacity <= 0 ? 'hidden' : 'visible';
      }
      hero.classList.toggle('is-planet-scene', zoom < 0.5);
      value.textContent = zoom > 0.985 ? '地表' : (zoom < 0.015 ? '宇宙' : Math.round(zoom * 100) + '%');
      document.body.setAttribute('data-scene-zoom', zoom.toFixed(2));
      notify(zoom < 0.16 ? 'planet' : 'canyon');
      if (zoom < 0.985) mountPlanet();
    }

    function onWheel(e) {
      var unit = e.deltaMode === 1 ? 16 : (e.deltaMode === 2 ? hero.clientHeight : 1);
      var delta = e.deltaY * unit;
      if ((delta > 0 && zoom <= 0) || (delta < 0 && zoom >= 1)) return;
      e.preventDefault();
      e.stopPropagation();
      setZoom(zoom - delta / 950);
    }
    function onClick(e) {
      var button = e.target.closest('button[data-zoom]');
      if (!button) return;
      e.preventDefault();
      e.stopPropagation();
      setZoom(zoom + (button.getAttribute('data-zoom') === 'in' ? 0.2 : -0.2));
    }
    function onPointerDown(e) { e.stopPropagation(); }
    function onKeyDown(e) {
      if (window.scrollY > hero.offsetHeight || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if (e.key === '+' || e.key === '=') { e.preventDefault(); setZoom(zoom + 0.15); }
      if (e.key === '-' || e.key === '_') { e.preventDefault(); setZoom(zoom - 0.15); }
    }
    hero.addEventListener('wheel', onWheel, { passive: false });
    controls.addEventListener('click', onClick);
    controls.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    document.body.setAttribute('data-active-scene', 'canyon');
    setZoom(1);

    cleanupCurrent = function () {
      hero.removeEventListener('wheel', onWheel);
      controls.removeEventListener('click', onClick);
      controls.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
      if (window.unmountAsteroidPlanet) window.unmountAsteroidPlanet(mount);
      planetMounted = false;
      controls.remove();
      mount.remove();
      if (bg) {
        bg.style.opacity = '';
        bg.style.visibility = '';
        bg.style.transform = '';
        bg.style.transformOrigin = '';
      }
      if (ui) {
        ui.style.opacity = '';
        ui.style.visibility = '';
      }
      document.body.setAttribute('data-active-scene', 'canyon');
      document.body.removeAttribute('data-scene-zoom');
    };
  }

  function queueBoot() { setTimeout(boot, 0); }
  document.addEventListener('DOMContentLoaded', queueBoot);
  document.addEventListener('pjax:complete', queueBoot);
  document.addEventListener('pjax:end', queueBoot);
  if (document.readyState === 'interactive' || document.readyState === 'complete') queueBoot();
})();
