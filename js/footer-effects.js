/* 页脚字符掉落：仅在鼠标划过页脚卡片时触发，不影响链接与文字选择。 */
(function () {
  'use strict';

  var chars = '保持好奇保持记录小溪到大何笔记STAYCURIOUSKEEPRECORDING';
  var lastTime = 0;
  var lastX = 0;
  var lastY = 0;
  var liveCount = 0;

  function spawnLetter(x, y, distance) {
    if (liveCount >= 32) return;
    liveCount++;

    var letter = document.createElement('span');
    letter.className = 'footer-falling-letter';
    letter.textContent = chars.charAt(Math.floor(Math.random() * chars.length));
    letter.style.left = (x + (Math.random() - 0.5) * 12) + 'px';
    letter.style.top = (y + (Math.random() - 0.5) * 6) + 'px';
    letter.style.setProperty('--letter-drift', ((Math.random() - 0.5) * 54) + 'px');
    letter.style.setProperty('--letter-spin', ((Math.random() - 0.5) * 150) + 'deg');
    letter.style.animationDuration = (0.82 + Math.random() * 0.35 + Math.min(distance, 80) / 500) + 's';

    var removed = false;
    function remove() {
      if (removed) return;
      removed = true;
      liveCount = Math.max(0, liveCount - 1);
      if (letter.parentNode) letter.parentNode.removeChild(letter);
    }
    letter.addEventListener('animationend', remove, { once: true });
    document.body.appendChild(letter);
    window.setTimeout(remove, 1500);
  }

  function bindFooter() {
    var panel = document.querySelector('footer.footer .container');
    if (!panel || panel.dataset.letterEffectBound) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    panel.dataset.letterEffectBound = 'true';
    panel.addEventListener('pointermove', function (event) {
      if (event.pointerType === 'touch') return;

      var now = performance.now();
      var dx = event.clientX - lastX;
      var dy = event.clientY - lastY;
      var distance = Math.sqrt(dx * dx + dy * dy);
      if (now - lastTime < 48 || distance < 8) return;

      lastTime = now;
      lastX = event.clientX;
      lastY = event.clientY;
      spawnLetter(event.clientX, event.clientY, distance);
      if (distance > 38) spawnLetter(event.clientX - dx * 0.35, event.clientY - dy * 0.35, distance * 0.6);
    });
  }

  window.FooterLetterEffect = { refresh: bindFooter };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindFooter, { once: true });
  } else {
    bindFooter();
  }
  document.addEventListener('pjax:complete', bindFooter);
  document.addEventListener('pjax:success', bindFooter);
})();
