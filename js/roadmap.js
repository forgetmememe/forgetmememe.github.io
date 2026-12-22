/* 保险顾问 RAG-Agent 学习路线：时间线渲染、勾选进度、学习日志。
   内容数据在 /js/roadmap-data.js 的 window.ROADMAP_DATA 中，改内容不用动这里。 */
(function () {
  'use strict';

  var STORAGE_KEY = 'blog:roadmap:insurance-rag:v1';
  var WEEKDAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  var codeStore = {};
  var state = {};
  var currentData = null;

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function pad2(n) { return n < 10 ? '0' + n : '' + n; }
  function parseDate(str) {
    var p = String(str).split('-');
    return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
  }
  function todayStr() {
    var d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }
  function mmdd(str) {
    var p = String(str).split('-');
    return p[1] + '.' + p[2];
  }
  function weekday(str) {
    return WEEKDAYS[parseDate(str).getDay()];
  }
  function daysBetween(a, b) {
    return Math.round((parseDate(b).getTime() - parseDate(a).getTime()) / 86400000);
  }
  function formatDateTime(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    return pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }

  function loadState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (e) {
      return {};
    }
  }
  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) { /* 无痕模式等禁用 localStorage 时静默降级 */ }
  }

  function render(app, data) {
    state = loadState();
    codeStore = {};
    var today = todayStr();
    var totalSteps = 0;
    var totalDays = daysBetween(data.start, data.end) + 1;

    data.phases.forEach(function (phase) { totalSteps += phase.steps.length; });

    var html = '';

    /* 头部总览 */
    html += '<header class="rm-hero">';
    html += '<div class="rm-kicker">LEARNING ROADMAP · ' + esc(data.start.replace(/-/g, '.')) + ' — ' + esc(data.end.replace(/-/g, '.')) + '</div>';
    html += '<div class="rm-hero-title">' + esc(data.project) + '<span>学习路线</span></div>';
    html += '<p class="rm-sub">' + esc(data.subtitle) + '</p>';
    html += '<div class="rm-stats">' +
      '<div class="rm-stat"><b>' + totalDays + '</b><span>天 · 总周期</span></div>' +
      '<div class="rm-stat"><b>' + data.phases.length + '</b><span>个阶段</span></div>' +
      '<div class="rm-stat"><b>' + totalSteps + '</b><span>个可勾选步骤</span></div>' +
      '<div class="rm-stat"><b data-rm-percent>0%</b><span>当前进度</span></div>' +
      '</div>';
    html += '<div class="rm-progress" role="progressbar" aria-label="学习进度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span class="rm-progress-fill" data-rm-bar></span></div>';
    html += '<div class="rm-toolbar">' +
      '<button type="button" class="rm-tool" data-action="expand">全部展开</button>' +
      '<button type="button" class="rm-tool" data-action="collapse">全部收起</button>' +
      '<button type="button" class="rm-tool rm-tool-danger" data-action="reset">重置勾选</button>' +
      '<span class="rm-toolbar-hint">勾选记录自动存在本机浏览器，刷新不丢</span>' +
      '</div>';
    html += '</header>';

    /* 时间线 */
    html += '<ol class="rm-timeline">';
    data.phases.forEach(function (phase) {
      var openByDefault = today >= phase.start && today <= phase.end;
      var rangeText = mmdd(phase.start) + ' ' + weekday(phase.start) + ' – ' + mmdd(phase.end) + ' ' + weekday(phase.end);
      var tags = phase.tags.map(function (t) { return '<span class="rm-tag">' + esc(t) + '</span>'; }).join('');

      html += '<li class="rm-node' + (openByDefault ? ' is-open' : '') + '" data-phase="' + esc(phase.id) + '">';
      html += '<div class="rm-marker"><span>' + esc(phase.label) + '</span></div>';
      html += '<div class="rm-card">';
      html += '<button type="button" class="rm-head" aria-expanded="' + (openByDefault ? 'true' : 'false') + '">' +
        '<div class="rm-head-top">' +
        '<span class="rm-date">' + esc(rangeText) + '</span>' +
        '<span class="rm-status" data-rm-status></span>' +
        '<span class="rm-chevron" aria-hidden="true"></span>' +
        '</div>' +
        '<div class="rm-title">' + esc(phase.title) + '</div>' +
        '<div class="rm-tags">' + tags + '</div>' +
        '</button>';

      html += '<div class="rm-body">';
      html += '<div class="rm-goal"><span class="rm-label">目标</span><span>' + esc(phase.goal) + '</span></div>';
      html += '<div class="rm-goal rm-outcome"><span class="rm-label">产出</span><span>' + esc(phase.outcome) + '</span></div>';

      html += '<div class="rm-tabs" role="tablist">' +
        '<button type="button" class="rm-tab is-active" role="tab" data-pane="' + esc(phase.id) + '-steps">学习过程 <b data-rm-count="' + esc(phase.id) + '">0/' + phase.steps.length + '</b></button>' +
        '<button type="button" class="rm-tab" role="tab" data-pane="' + esc(phase.id) + '-code">整理的代码 <b>' + phase.code.length + '</b></button>' +
        '<button type="button" class="rm-tab" role="tab" data-pane="' + esc(phase.id) + '-summary">知识总结 <b>' + phase.summary.length + '</b></button>' +
        '</div>';

      /* 学习过程 */
      html += '<div class="rm-pane is-active" data-pane="' + esc(phase.id) + '-steps">';
      html += '<div class="rm-steps">';
      phase.steps.forEach(function (step, index) {
        html += '<label class="rm-step">' +
          '<input type="checkbox" data-step="' + esc(step.id) + '">' +
          '<span class="rm-box" aria-hidden="true"></span>' +
          '<span class="rm-step-main">' +
          '<span class="rm-step-title">' + (index + 1) + '. ' + esc(step.title) + '</span>' +
          (step.detail ? '<span class="rm-step-detail">' + esc(step.detail) + '</span>' : '') +
          '</span>' +
          '<span class="rm-step-est">' + esc(step.est) + '</span>' +
          '</label>';
      });
      html += '</div></div>';

      /* 整理的代码 */
      html += '<div class="rm-pane" data-pane="' + esc(phase.id) + '-code">';
      phase.code.forEach(function (item, index) {
        var codeId = phase.id + '-' + index;
        codeStore[codeId] = item.source;
        html += '<div class="rm-code-item">' +
          '<div class="rm-code-head">' +
          '<span class="rm-code-file">' + esc(item.file) + '</span>' +
          '<span class="rm-code-lang">' + esc(item.lang) + '</span>' +
          '<button type="button" class="rm-copy" data-copy="' + esc(codeId) + '">复制</button>' +
          '</div>' +
          '<pre class="rm-code"><code>' + esc(item.source) + '</code></pre>' +
          '</div>';
      });
      html += '</div>';

      /* 知识总结 */
      html += '<div class="rm-pane" data-pane="' + esc(phase.id) + '-summary">';
      html += '<div class="rm-sum-list">';
      phase.summary.forEach(function (item, index) {
        html += '<div class="rm-sum">' +
          '<div class="rm-sum-title"><span>' + (index + 1) + '</span>' + esc(item.title) + '</div>' +
          '<div class="rm-sum-body">' + esc(item.body) + '</div>' +
          '</div>';
      });
      html += '</div></div>';

      html += '</div>'; /* .rm-body */
      html += '</div>'; /* .rm-card */
      html += '</li>';
    });
    html += '</ol>';

    /* 学习日志 */
    html += '<section class="rm-log">' +
      '<div class="rm-log-head"><div class="rm-log-title">学习日志</div>' +
      '<div class="rm-log-sub">自动记录每次勾选完成的时间，也保留手动写下的里程碑</div></div>' +
      '<ul class="rm-log-list" data-rm-log></ul>' +
      '</section>';
    html += '<p class="rm-foot">数据文件：source/js/roadmap-data.js · 最后更新 ' + esc(data.updated) + '</p>';

    app.innerHTML = html;

    /* 同步已保存的勾选状态 */
    app.querySelectorAll('input[data-step]').forEach(function (input) {
      var id = input.getAttribute('data-step');
      var checked = !!state[id];
      input.checked = checked;
      var label = input.closest('.rm-step');
      if (label) label.classList.toggle('is-done', checked);
    });

    refresh(app, data);
  }

  function refresh(app, data) {
    var total = 0;
    var done = 0;
    var today = todayStr();

    data.phases.forEach(function (phase) {
      var pDone = 0;
      phase.steps.forEach(function (step) {
        total += 1;
        if (state[step.id]) { done += 1; pDone += 1; }
      });

      var node = app.querySelector('.rm-node[data-phase="' + phase.id + '"]');
      if (!node) return;
      var statusEl = node.querySelector('[data-rm-status]');
      var status = 'todo';
      var text = '待开始';
      if (pDone === phase.steps.length && phase.steps.length > 0) {
        status = 'done';
        text = '已完成';
      } else if (pDone > 0) {
        status = 'doing';
        text = '进行中 · ' + pDone + '/' + phase.steps.length;
      } else if (today >= phase.start && today <= phase.end) {
        status = 'active';
        text = '今日阶段';
      }
      node.classList.toggle('is-done', status === 'done');
      node.classList.toggle('is-doing', status === 'doing' || status === 'active');
      node.classList.toggle('is-active', status === 'active');
      if (statusEl) {
        statusEl.textContent = text;
        statusEl.className = 'rm-status is-' + status;
      }
      var counter = node.querySelector('[data-rm-count]');
      if (counter) counter.textContent = pDone + '/' + phase.steps.length;
    });

    var percent = total ? Math.round(done / total * 100) : 0;
    var percentEl = app.querySelector('[data-rm-percent]');
    if (percentEl) percentEl.textContent = percent + '%';
    var bar = app.querySelector('[data-rm-bar]');
    if (bar) bar.style.width = percent + '%';
    var progress = app.querySelector('.rm-progress');
    if (progress) progress.setAttribute('aria-valuenow', String(percent));

    renderLog(app, data);
  }

  function renderLog(app, data) {
    var items = [];
    (data.logs || []).forEach(function (log) {
      items.push({
        sort: log.date + 'T00:00:00',
        time: log.date.replace(/-/g, '.'),
        title: log.title,
        body: log.body || ''
      });
    });

    data.phases.forEach(function (phase) {
      phase.steps.forEach(function (step) {
        var record = state[step.id];
        if (record && record.at) {
          items.push({
            sort: record.at,
            time: formatDateTime(record.at),
            title: '完成 · ' + step.title,
            body: phase.label + ' ' + phase.title
          });
        }
      });
    });

    items.sort(function (a, b) {
      if (a.sort < b.sort) return 1;
      if (a.sort > b.sort) return -1;
      return 0;
    });

    var list = app.querySelector('[data-rm-log]');
    if (!list) return;
    list.innerHTML = items.map(function (item) {
      return '<li class="rm-log-item">' +
        '<span class="rm-log-date">' + esc(item.time) + '</span>' +
        '<span class="rm-log-text"><b>' + esc(item.title) + '</b>' +
        (item.body ? '<em>' + esc(item.body) + '</em>' : '') + '</span>' +
        '</li>';
    }).join('');
  }

  function fallbackCopy(text, done) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.left = '-9999px';
    document.body.appendChild(area);
    area.select();
    try { document.execCommand('copy'); done(); } catch (e) { /* ignore */ }
    document.body.removeChild(area);
  }

  function copyCode(button) {
    var id = button.getAttribute('data-copy');
    var text = codeStore[id] || '';
    var finish = function () {
      var old = button.textContent;
      button.textContent = '已复制';
      button.classList.add('is-copied');
      window.setTimeout(function () {
        button.textContent = old;
        button.classList.remove('is-copied');
      }, 1400);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(finish).catch(function () { fallbackCopy(text, finish); });
    } else {
      fallbackCopy(text, finish);
    }
  }

  function bind(app, data) {
    if (app.dataset.roadmapBound === '1') return;
    app.dataset.roadmapBound = '1';

    app.addEventListener('click', function (event) {
      var head = event.target.closest('.rm-head');
      if (head) {
        var node = head.closest('.rm-node');
        var open = node.classList.toggle('is-open');
        head.setAttribute('aria-expanded', String(open));
        return;
      }

      var tab = event.target.closest('.rm-tab');
      if (tab) {
        var card = tab.closest('.rm-card');
        var target = tab.getAttribute('data-pane');
        card.querySelectorAll('.rm-tab').forEach(function (item) {
          item.classList.toggle('is-active', item === tab);
        });
        card.querySelectorAll('.rm-pane').forEach(function (pane) {
          pane.classList.toggle('is-active', pane.getAttribute('data-pane') === target);
        });
        return;
      }

      var copyBtn = event.target.closest('.rm-copy');
      if (copyBtn) {
        copyCode(copyBtn);
        return;
      }

      var action = event.target.closest('[data-action]');
      if (action) {
        var name = action.getAttribute('data-action');
        if (name === 'expand' || name === 'collapse') {
          var expand = name === 'expand';
          app.querySelectorAll('.rm-node').forEach(function (n) {
            n.classList.toggle('is-open', expand);
            var h = n.querySelector('.rm-head');
            if (h) h.setAttribute('aria-expanded', String(expand));
          });
        } else if (name === 'reset') {
          if (window.confirm('确定清空所有勾选与完成时间记录？')) {
            state = {};
            saveState();
            app.querySelectorAll('input[data-step]').forEach(function (input) {
              input.checked = false;
              var label = input.closest('.rm-step');
              if (label) label.classList.toggle('is-done', false);
            });
            refresh(app, data);
          }
        }
      }
    });

    app.addEventListener('change', function (event) {
      var input = event.target.closest('input[data-step]');
      if (!input) return;
      var id = input.getAttribute('data-step');
      if (input.checked) {
        state[id] = { at: new Date().toISOString() };
      } else {
        delete state[id];
      }
      var label = input.closest('.rm-step');
      if (label) label.classList.toggle('is-done', input.checked);
      saveState();
      refresh(app, data);
    });
  }

  function boot() {
    var app = document.getElementById('roadmap-app');
    if (!app || !window.ROADMAP_DATA) {
      /* 离开路线页时撤掉页面级样式类（PJAX 切换不会换掉 body） */
      if (document.body) document.body.classList.remove('rm-page');
      return;
    }
    if (document.body) document.body.classList.add('rm-page');
    if (app.dataset.roadmapReady === '1') return;
    currentData = window.ROADMAP_DATA;
    render(app, currentData);
    bind(app, currentData);
    app.dataset.roadmapReady = '1';
  }

  window.RoadmapApp = { boot: boot };

  document.addEventListener('DOMContentLoaded', boot);
  document.addEventListener('pjax:complete', boot);
  document.addEventListener('pjax:end', boot);
  if (document.readyState !== 'loading') {
    window.setTimeout(boot, 0);
  }
})();