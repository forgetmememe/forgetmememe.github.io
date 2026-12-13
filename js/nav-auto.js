/* 专业导航：统一接管折叠菜单与滚动自动收起，避免两套状态互相覆盖。 */
(function () {
  'use strict';

  var nav = null;
  var lastY = 0;
  var queued = false;
  var globalBound = false;

  function isMobile() {
    return window.innerWidth <= 800;
  }

  function show() {
    if (nav) nav.classList.remove('nav-hidden');
  }

  function setOpen(open) {
    if (!nav) return;
    var allowed = Boolean(open) && isMobile();
    nav.classList.toggle('is-open', allowed);
    var toggle = nav.querySelector('.navbar-toggle');
    if (toggle) toggle.setAttribute('aria-expanded', String(allowed));
  }

  function syncMode() {
    if (!nav) return;
    nav.classList.toggle('is-collapsed', isMobile());
    if (!isMobile()) setOpen(false);
  }

  function update() {
    queued = false;
    if (!nav) return;
    var y = window.scrollY || window.pageYOffset || 0;
    var delta = y - lastY;

    if (delta > 7 && y > 140) {
      setOpen(false);
      nav.classList.add('nav-hidden');
    } else if (delta < -4 || y < 80) {
      show();
    }
    lastY = y;
  }

  function onScroll() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  }

  function bind() {
    var next = document.querySelector('.navbar-main');
    if (!next) return;
    if (nav === next && nav.dataset.autoNav === 'ready') {
      syncMode();
      show();
      return;
    }

    nav = next;
    nav.dataset.autoNav = 'ready';
    lastY = window.scrollY || 0;
    syncMode();
    show();

    var toggle = nav.querySelector('.navbar-toggle');
    if (toggle) {
      toggle.addEventListener('click', function (event) {
        event.preventDefault();
        setOpen(!nav.classList.contains('is-open'));
      });
    }
    nav.addEventListener('click', function (event) {
      if (event.target.closest('.navbar-start a')) setOpen(false);
    });
    nav.addEventListener('focusin', show);
    nav.addEventListener('mouseenter', show);

    if (!globalBound) {
      globalBound = true;
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', syncMode, { passive: true });
      document.addEventListener('pointermove', function (event) {
        if (event.clientY <= 7) show();
      }, { passive: true });
      document.addEventListener('click', function (event) {
        if (nav && nav.classList.contains('is-open') && !nav.contains(event.target)) {
          setOpen(false);
        }
      });
      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
          setOpen(false);
          show();
        }
      });
    }
  }

  /* Icarus 的 main.js / pjax.js 会调用这个接口；保留接口但使用这里的统一实现。 */
  window.IcarusNavbar = {
    init: bind,
    refresh: syncMode,
    destroy: function () {
      setOpen(false);
      show();
    }
  };

  bind();
  document.addEventListener('DOMContentLoaded', bind);
  document.addEventListener('pjax:complete', bind);
  document.addEventListener('pjax:end', bind);
}());
