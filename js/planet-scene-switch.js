/* 首页 3D 场景切换：默认代码峡谷，首次进入陨石行星时再加载完整 React/Three 组件。 */
(function () {
  var cleanupCurrent = null;

  function boot() {
    if (cleanupCurrent) {
      cleanupCurrent();
      cleanupCurrent = null;
    }
    var hero = document.getElementById('h3d');
    if (!hero) return;
    var bg = document.getElementById('h3d-bg');
    var ui = hero.querySelector('.h3d-ui');
    var current = 'canyon';
    var bundleLoading = false;

    var switcher = document.createElement('div');
    switcher.className = 'blog-scene-switch';
    switcher.setAttribute('aria-label', '首页场景切换');
    switcher.innerHTML =
      '<button type="button" class="is-active" data-scene="canyon" aria-pressed="true">代码峡谷</button>' +
      '<button type="button" data-scene="planet" aria-pressed="false">陨石行星</button>';
    hero.appendChild(switcher);

    var mount = document.createElement('div');
    mount.className = 'asteroid-planet-mount';
    mount.style.display = 'none';
    mount.innerHTML = '<div class="asteroid-planet-loading">正在构建星球与陨石带…</div>';
    hero.appendChild(mount);

    function syncButtons() {
      switcher.querySelectorAll('button').forEach(function (button) {
        var active = button.getAttribute('data-scene') === current;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }

    function notify() {
      document.body.setAttribute('data-active-scene', current);
      document.dispatchEvent(new CustomEvent('blog:scene-change', { detail: current }));
    }

    function mountPlanet() {
      if (window.mountAsteroidPlanet) {
        window.mountAsteroidPlanet(mount);
        return;
      }
      if (bundleLoading) return;
      bundleLoading = true;
      var script = document.createElement('script');
      script.src = '/js/asteroid-planet.js?v=20261215-asteroid2';
      script.async = true;
      script.onload = function () {
        bundleLoading = false;
        if (current === 'planet' && document.body.contains(mount) && window.mountAsteroidPlanet) {
          window.mountAsteroidPlanet(mount);
        }
      };
      script.onerror = function () {
        bundleLoading = false;
        var loading = mount.querySelector('.asteroid-planet-loading');
        if (loading) loading.textContent = '星球资源加载失败，请再次点击“陨石行星”重试';
        script.remove();
      };
      document.head.appendChild(script);
    }

    function setScene(next) {
      current = next;
      var planet = current === 'planet';
      mount.style.display = planet ? 'block' : 'none';
      hero.classList.toggle('is-planet-scene', planet);
      if (bg) bg.style.visibility = planet ? 'hidden' : '';
      if (ui) ui.style.visibility = planet ? 'hidden' : '';
      syncButtons();
      notify();
      if (planet) mountPlanet();
    }

    function onClick(e) {
      var button = e.target.closest('button[data-scene]');
      if (!button) return;
      e.preventDefault();
      e.stopPropagation();
      setScene(button.getAttribute('data-scene'));
    }
    function onPointerDown(e) { e.stopPropagation(); }
    switcher.addEventListener('click', onClick);
    switcher.addEventListener('pointerdown', onPointerDown);
    document.body.setAttribute('data-active-scene', 'canyon');

    cleanupCurrent = function () {
      switcher.removeEventListener('click', onClick);
      switcher.removeEventListener('pointerdown', onPointerDown);
      if (window.unmountAsteroidPlanet) window.unmountAsteroidPlanet(mount);
      switcher.remove();
      mount.remove();
      if (bg) bg.style.visibility = '';
      if (ui) ui.style.visibility = '';
      document.body.setAttribute('data-active-scene', 'canyon');
    };
  }

  function queueBoot() { setTimeout(boot, 0); }
  document.addEventListener('DOMContentLoaded', queueBoot);
  document.addEventListener('pjax:complete', queueBoot);
  document.addEventListener('pjax:end', queueBoot);
  if (document.readyState === 'interactive' || document.readyState === 'complete') {
    queueBoot();
  }
})();
