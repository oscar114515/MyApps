/* 个人应用下载站 —— 前端逻辑（纯静态，无需服务器） */
(function () {
  'use strict';

  var DATA_URL = 'apps.json';
  var apps = [];
  var OS_OPTIONS = {};   // 预设的系统版本选项，来自 apps.json 的 osOptions

  /* 开发者名称：全部应用统一固定显示（写死在网页里，不用数据里的 developer 字段） */
  var STUDIO_NAME = '梁喆同學工作室';

  /* 内置的系统版本选项（apps.json 没写 osOptions 时用它） */
  var DEFAULT_OS_OPTIONS = {
    Android: ['Android 5.0', 'Android 6.0', 'Android 7.0', 'Android 8.0', 'Android 9.0', 'Android 10', 'Android 11', 'Android 12', 'Android 13', 'Android 14', 'Android 15', 'Android 16'],
    Windows: ['Windows 7', 'Windows 8', 'Windows 8.1', 'Windows 10', 'Windows 11']
  };

  /* ---------- 工具 ---------- */
  function $(sel) { return document.querySelector(sel); }

  function escapeHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* 图标地址解析：icon 为空时，自动从所属 GitHub 仓库的 icons/<id>.png 取 */
  function iconSrc(app) {
    if (app.icon) {
      if (/^https?:\/\//i.test(app.icon)) return app.icon;
      if (app.githubRepo) return 'https://raw.githubusercontent.com/' + app.githubRepo + '/main/' + app.icon;
      return app.icon;
    }
    if (app.githubRepo && app.id) {
      return 'https://raw.githubusercontent.com/' + app.githubRepo + '/main/icons/' + app.id + '.png';
    }
    return '';
  }

  /* 图标：有图用图，没图用首字母占位 */
  function iconHtml(app, cls) {
    var ch = escapeHtml((app.name || '?').trim().charAt(0).toUpperCase());
    var src = iconSrc(app);
    if (src) {
      return '<div class="' + cls + '"><img src="' + escapeHtml(src) +
        '" alt="' + escapeHtml(app.name) + '" onerror="this.parentNode.textContent=\'' + ch + '\'"></div>';
    }
    return '<div class="' + cls + '">' + ch + '</div>';
  }

  function detailUrl(app) {
    return 'app.html?id=' + encodeURIComponent(app.id);
  }

  /* 系统标签文字：Android 8.0 – Android 15 / Windows 10 – Windows 11 */
  function osRange(min, max) {
    if (min && max) return min + ' – ' + max;
    return min || max || '';
  }

  /* 解析应用的版本列表：优先 versions 数组，没有就回退到顶层字段 */
  function getVersions(app) {
    var list = (app.versions || []).filter(function (v) {
      v = v || {};
      return v.version || v.file || v.minSdk || v.maxSdk || v.size;
    }).map(function (v) {
      return {
        version: v.version || app.version || '',
        size: v.size || app.size || '',
        file: v.file || app.file || '',
        minSdk: v.minSdk || app.minSdk || '',
        maxSdk: v.maxSdk || app.maxSdk || '',
        updated: v.updated || app.updated || ''
      };
    });
    if (!list.length) {
      list.push({
        version: app.version || '',
        size: app.size || '',
        file: app.file || '',
        minSdk: app.minSdk || '',
        maxSdk: app.maxSdk || '',
        updated: app.updated || ''
      });
    }
    return list;
  }

  /* 系统环境文字：Windows 的二进制叫 exe，安卓叫 APK */
  function platformOf(app) {
    var p = (app.platform || '').trim();
    if (p) return p;
    if (/windows|win/i.test(app.minSdk || '') || /windows|win/i.test(app.maxSdk || '')) return 'Windows';
    return 'Android';
  }

  function fileLabel(app) {
    return platformOf(app) === 'Windows' ? 'EXE' : 'APK';
  }

  /* 平台图标：Windows 徽标 / Android 机器人（简单 SVG，和评分位置同尺寸） */
  function platformIconHtml(platform) {
    if (platform === 'Windows') {
      return '<svg class="plat-ico plat-win" viewBox="0 0 24 24" aria-label="Windows">' +
        '<path d="M3 5.5l7.5-1v6.6H3zM11.5 4.3L21 3v8.1h-9.5zM3 12.6h7.5v6.6L3 18.2zM11.5 12.6H21V21l-9.5-1.3z"/>' +
        '</svg>';
    }
    return '<svg class="plat-ico plat-android" viewBox="0 0 24 24" aria-label="Android">' +
      '<path d="M7.5 9h9v8.5a1.4 1.4 0 0 1-1.4 1.4H8.9A1.4 1.4 0 0 1 7.5 17.5z"/>' +
      '<path d="M9.2 8.2h5.6c0-1.5-1.2-2.7-2.8-2.7S9.2 6.7 9.2 8.2z"/>' +
      '<path d="M9.8 2.2l1.3 1.8M14.2 2.2l-1.3 1.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>' +
      '<circle cx="10.2" cy="6.9" r=".55" fill="currentColor"/><circle cx="13.8" cy="6.9" r=".55" fill="currentColor"/>' +
      '<rect x="5.3" y="9.3" width="1.5" height="4.6" rx=".75"/>' +
      '<rect x="17.2" y="9.3" width="1.5" height="4.6" rx=".75"/>' +
      '<rect x="9.3" y="20.1" width="1.5" height="2.4" rx=".75"/>' +
      '<rect x="13.2" y="20.1" width="1.5" height="2.4" rx=".75"/>' +
      '</svg>';
  }

  /* 版本栈：把该应用所有版本号竖排成一列（在平台图标旁边） */
  function verStackHtml(app) {
    var vs = getVersions(app);
    if (!vs.length) return '';
    return vs.map(function (v, i) {
      return '<span class="ver-chip' + (i === 0 ? ' is-current' : '') + '">v' + escapeHtml(v.version || '-') + '</span>';
    }).join('');
  }

  /* 取某个平台的系统版本选项（预留接口用） */
  function osOptionsFor(platform) {
    var key = (platform || '').trim();
    if (OS_OPTIONS && OS_OPTIONS[key] && OS_OPTIONS[key].length) return OS_OPTIONS[key];
    return DEFAULT_OS_OPTIONS[key] || DEFAULT_OS_OPTIONS.Android;
  }

  /* 把 "Text\nText" 或数组统一成字符串数组（操作教程用） */
  function toLines(v) {
    if (!v) return [];
    if (typeof v === 'string') {
      return v.split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean);
    }
    if (Object.prototype.toString.call(v) === '[object Array]') {
      return v.map(function (s) { return String(s == null ? '' : s).trim(); }).filter(Boolean);
    }
    return [];
  }

  /* 上架/下架：visible=false 的應用在前台完全隱藏（詳情頁顯示「已下架」） */
  function isVisible(a) {
    return !(a && a.visible === false);
  }

  /* 判断下载链接类型：github = 站点内直下；mega = 跳转解密 */
  function linkType(url) {
    if (!url) return 'none';
    if (/^https?:\/\/(github\.com|raw\.githubusercontent\.com)\//i.test(url)) return 'github';
    if (/^https?:\/\/mega\.nz\//i.test(url)) return 'mega';
    return 'external';
  }

  /* 舊瀏覽器沒有 navigator.clipboard 時的複製 */
  function fallbackCopy(text, cb) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.top = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      if (cb) cb();
    } catch (e) { /* ignore */ }
  }

  /* 站点内直接下载：拿 Blob 后触发保存，不跳离本站 */
  function downloadInSite(btn, url, filename) {
    var original = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner"></span>正在准备下载…';

    fetch(url, { redirect: 'follow' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.blob();
      })
      .then(function (blob) {
        var objUrl = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = objUrl;
        a.download = filename || 'app.apk';
        document.body.appendChild(a);
        a.click();
        setTimeout(function () { URL.revokeObjectURL(objUrl); a.remove(); }, 1500);
        btn.disabled = false;
        btn.innerHTML = original;
      })
      .catch(function () {
        btn.disabled = false;
        btn.innerHTML = original;
        window.location.href = url; // 兜底：退回原生跳转
      });
  }

  /* ---------- 首页列表 ---------- */
  function renderList(keyword) {
    var grid = $('#app-grid');
    var empty = $('#empty-state');
    var count = $('#app-count');
    if (!grid) return;

    var kw = (keyword || '').trim().toLowerCase();
    var list = apps.filter(function (a) {
      if (!isVisible(a)) return false;
      if (!kw) return true;
      return (a.name || '').toLowerCase().indexOf(kw) > -1 ||
        (a.package || '').toLowerCase().indexOf(kw) > -1 ||
        (a.description || '').toLowerCase().indexOf(kw) > -1;
    });

    grid.innerHTML = list.map(function (a) {
      return '<a class="app-row" href="' + detailUrl(a) + '">' +
        iconHtml(a, 'app-icon') +
        '<div class="app-info">' +
          '<div class="app-name">' + escapeHtml(a.name) + '</div>' +
          '<div class="app-pkg">' + escapeHtml(a.package || '') + '</div>' +
          '<div class="app-intro">' + escapeHtml((a.description || '').replace(/\n+/g, ' ')) + '</div>' +
          '<div class="app-meta">' +
            '<span class="plat">' + platformIconHtml(platformOf(a)) + '</span>' +
            (a.downloads ? '<span>' + escapeHtml(a.downloads) + ' 次下载</span>' : '') +
            (a.size ? '<span>' + escapeHtml(a.size) + '</span>' : '') +
          '</div>' +
        '</div>' +
        (a.version ? '<span class="app-ver">v' + escapeHtml(a.version) + '</span>' : '') +
      '</a>';
    }).join('');

    if (empty) empty.hidden = list.length > 0;
    if (count) count.textContent = list.length + ' 个应用';
  }

  /* ---------- 详情页 ---------- */
  function renderDetail() {
    var root = $('#detail-root');
    if (!root) return;

    var params = new URLSearchParams(location.search);
    var id = params.get('id');
    var app = apps.filter(function (a) { return a.id === id; })[0];

    if (app && !isVisible(app)) {
      root.innerHTML =
        '<div class="module">' +
          '<div class="module-title"><span class="name">本应用已下架</span></div>' +
          '<p class="desc-text">该应用已下架，暂时无法下载。请返回首页看看其它应用。</p>' +
          '<div style="padding:12px 16px 0"><a class="back-link" href="index.html" style="padding:0">← 返回全部应用</a></div>' +
        '</div>';
      document.title = '已下架 - MyApps';
      return;
    }

    if (!app) {
      root.innerHTML =
        '<div class="module">' +
          '<div class="module-title"><span class="name">找不到这个应用</span></div>' +
          '<p class="desc-text">可能已被移除，或链接有误。</p>' +
          '<div style="padding:12px 16px 0"><a class="back-link" href="index.html" style="padding:0">← 返回全部应用</a></div>' +
        '</div>';
      return;
    }

    document.title = app.name + ' - MyApps';

    /* 面包屑 + 应用头部 + 统计 + 下载 + 截图 都在第一个 module 里 */
    var top =
      '<div class="module">' +
        '<div class="breadcrumb">' +
          '<span class="item"><a href="index.html">首页</a></span>' +
          '<span class="item"><a href="index.html">应用</a></span>' +
          '<span class="item">' + escapeHtml(app.name) + '</span>' +
        '</div>' +
        '<div class="app-head">' +
          iconHtml(app, 'app-icon') +
          '<div class="app-head-info">' +
            '<h1>' + escapeHtml(app.name) + '</h1>' +
            '<div class="dev">' + escapeHtml(STUDIO_NAME) + '</div>' +
            '<div class="pkg">' + escapeHtml(app.package || '') + '</div>' +
            (app.description ? '<div class="summary">' + escapeHtml(app.description.replace(/\n+/g, ' ')) + '</div>' : '') +
          '</div>' +
        '</div>';

    var safe = '<span class="safe"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" style="width:12px;height:12px"><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/></svg>安全</span>';
    var stats =
      '<div class="stats">' +
        '<div class="stat"><div class="head">' + safe + '</div><div class="desc">安全认证</div></div>' +
        '<div class="stat plat-stat">' +
          '<div class="plat-block">' +
            '<span class="plat-ico-wrap">' + platformIconHtml(platformOf(app)) + '</span>' +
            '<div class="ver-stack">' + verStackHtml(app) + '</div>' +
          '</div>' +
          '<div class="desc">' + (platformOf(app) === 'Windows' ? 'Windows' : 'Android') + '</div>' +
        '</div>' +
        (app.downloads
          ? '<div class="stat"><div class="head">' + escapeHtml(app.downloads) + '</div><div class="desc">下载量</div></div>'
          : '') +
        (app.size
          ? '<div class="stat"><div class="head">' + escapeHtml(app.size) + '</div><div class="desc">文件大小</div></div>'
          : '') +
        (app.minSdk
          ? '<div class="stat"><div class="head">' + escapeHtml(osRange(app.minSdk, app.maxSdk)) + '</div><div class="desc">系统要求</div></div>'
          : '') +
      '</div>';

    /* 版本列表 + 默认选中的版本（可用 ?v= 指定） */
    var versions = getVersions(app);
    var vIndex = 0;
    var wantV = params.get('v');
    if (wantV != null) {
      for (var vi = 0; vi < versions.length; vi++) {
        if (versions[vi].version === wantV) { vIndex = vi; break; }
      }
    }
    var cur = versions[vIndex];

    var fLabel = fileLabel(app);
    var type = linkType(cur.file);
    var dlHint = '';
    if (type === 'mega') {
      dlHint = '<div class="dl-hint">将打开 MEGA 页面，在页面中点击下载即可（MEGA 文件需要浏览器解密）。</div>';
    } else if (type === 'github') {
      dlHint = '<div class="dl-hint ok">在本页直接下载，不会跳转。</div>';
    }

    /* 直链：只有 GitHub Releases 链接支持（可被下载工具直接用） */
    var isGh = (type === 'github');
    var fnameHint = (cur.file || '').split('/').pop().split('?')[0] || '';
    var directRow = isGh
      ? '<div class="dl-direct">' +
          '<button class="btn-direct" id="btn-direct" type="button" data-file="' + escapeHtml(cur.file || '') + '">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>' +
            '复制直链' +
          '</button>' +
          '<span class="dl-direct-tip">直链地址：' + escapeHtml(fnameHint || cur.file || '') + '</span>' +
        '</div>'
      : '';

    /* 系统环境小字（移到按钮下面，不再挤在按钮里） */
    var envLine = osRange(cur.minSdk, cur.maxSdk);
    var envChip = envLine
      ? '<div class="dl-env">系统环境：<span>' + escapeHtml(envLine) + '</span></div>'
      : '';

    var download =
      '<div class="download-area">' +
        '<button class="btn-download" id="btn-download" type="button" data-file="' + escapeHtml(cur.file || '') + '">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 3v12"/><path d="M7 11l5 5 5-5"/><path d="M4 20h16"/></svg>' +
          '下载 ' + fLabel + (cur.size ? ' <span class="size">(' + escapeHtml(cur.size) + ')</span>' : '') +
        '</button>' +
        envChip +
        dlHint +
        directRow +
      '</div>';

    var shots = (app.screenshots || []).filter(Boolean).map(function (src) {
      return '<a class="screen-link" href="' + escapeHtml(src) + '" target="_blank" rel="noopener">' +
        '<img class="screen" src="' + escapeHtml(src) + '" alt="' + escapeHtml(app.name) + ' 截图"></a>';
    }).join('');
    var screens = shots ? '<div class="screens">' + shots + '</div>' : '';

    top += stats + download + screens + '</div>';

    /* 应用介绍 */
    var desc = app.description
      ? '<div class="module">' +
          '<div class="module-title"><span class="name">应用介绍</span></div>' +
          '<div class="desc-text">' + escapeHtml(app.description) + '</div>' +
        '</div>'
      : '';

    /* 操作教程：有 tutorial 才显示，没有就整个模块不渲染。
       也支持 URL 参数 force: app.html?id=xxx&tutorial=1 强制显示（仅本地调试用） */
    var tut = app.tutorial;
    if ((params.get('tutorial') === '1') && !tut) {
      tut = { title: '操作教程', steps: ['在「应用信息」里点下载按钮', '下载后打开文件，按提示安装', '打开应用，按界面提示完成初始设置'] };
    }
    var tutTitle = (tut && typeof tut === 'object' && !Array.isArray(tut) && tut.title) ? tut.title : '操作教程';
    var tutLines = toLines(Array.isArray(tut) ? tut : (tut && tut.steps) || (typeof tut === 'string' ? tut : (tut && tut.content) || ''));
    if (!tutLines.length && tut && typeof tut === 'object' && !Array.isArray(tut)) tutLines = toLines(tut.text);
    var tutorial = tutLines.length
      ? '<div class="module">' +
          '<div class="module-title"><span class="name">' + escapeHtml(tutTitle) + '</span></div>' +
          '<ol class="tut-list">' +
            tutLines.map(function (line) {
              return '<li class="tut-item"><span class="tut-num"></span><span class="tut-text">' + escapeHtml(line) + '</span></li>';
            }).join('') +
          '</ol>' +
        '</div>'
      : '';

    /* 应用信息 */
    var meta = [
      ['版本', app.version],
      ['大小', app.size],
      ['更新日期', app.updated],
      ['包名', app.package],
      ['开发者', STUDIO_NAME],
      ['最低系统', app.minSdk],
      ['下载量', app.downloads]
    ];
    var metaRows = meta.filter(function (m) { return m[1]; }).map(function (m) {
      return '<div><span class="k">' + m[0] + '</span><span class="v">' + escapeHtml(m[1]) + '</span></div>';
    }).join('');
    var info = metaRows
      ? '<div class="module">' +
          '<div class="module-title"><span class="name">应用信息</span></div>' +
          '<div class="info-list">' + metaRows + '</div>' +
        '</div>'
      : '';

    /* 相关推荐 */
    var others = apps.filter(function (a) { return a.id !== app.id && isVisible(a); });
    var rec = others.length
      ? '<div class="module">' +
          '<div class="module-title"><span class="name">相关推荐</span></div>' +
          '<div class="recommend">' +
            others.map(function (a) {
              return '<a class="rec-row" href="' + detailUrl(a) + '">' +
                iconHtml(a, 'app-icon') +
                '<div class="app-info">' +
                  '<div class="app-name">' + escapeHtml(a.name) + '</div>' +
                  '<div class="app-pkg">' + escapeHtml(a.package || '') + '</div>' +
                '</div>' +
              '</a>';
            }).join('') +
          '</div>' +
        '</div>'
      : '';

    /* 历史版本（versions 数组里的所有条目，含当前版本） */
    var vRows = versions.map(function (v, i) {
      var isCur = i === vIndex;
      var t = linkType(v.file);
      var label = osRange(v.minSdk, v.maxSdk);
      return '<div class="ver-row' + (isCur ? ' is-current' : '') + '" data-idx="' + i + '">' +
        '<div class="ver-main">' +
          '<div class="ver-name">' + escapeHtml(v.version || '未命名版本') + (isCur ? '<span class="ver-badge">当前</span>' : '') + '</div>' +
          '<div class="ver-meta">' +
            (label ? '<span>' + escapeHtml(label) + '</span>' : '') +
            (v.size ? '<span>' + escapeHtml(v.size) + '</span>' : '') +
            (v.updated ? '<span>' + escapeHtml(v.updated) + '</span>' : '') +
          '</div>' +
        '</div>' +
        '<button class="ver-dl" type="button" data-file="' + escapeHtml(v.file || '') + '" data-idx="' + i + '">' +
          '下载 ' + escapeHtml(fLabel) +
        '</button>' +
      '</div>';
    }).join('');

    var history =
      '<div class="module">' +
        '<div class="module-title"><span class="name">历史版本</span><span class="count">共 ' + versions.length + ' 个版本</span></div>' +
        '<div class="ver-list">' + vRows + '</div>' +
      '</div>';

    root.innerHTML = top + desc + tutorial + info + history + rec +
      '<div style="padding:12px 16px 0"><a class="back-link" href="index.html" style="padding:0">← 返回全部应用</a></div>';

    /* 下载行为：GitHub 走站点内直下，其它外链新窗口打开 */
    function startDownload(btn, url) {
      var t = linkType(url);
      if (t === 'github') {
        var fname = url.split('/').pop().split('?')[0] || 'app.apk';
        downloadInSite(btn, url, fname);
      } else if (url) {
        window.open(url, '_blank', 'noopener');
      }
    }

    /* 复制直链 */
    var btnDirect = document.getElementById('btn-direct');
    if (btnDirect) {
      btnDirect.addEventListener('click', function () {
        var url = btnDirect.getAttribute('data-file') || '';
        if (!url) return;
        var tip = btnDirect.querySelector('.btn-direct-tip') || btnDirect.parentNode.querySelector('.dl-direct-tip');
        var done = function () {
          var old = btnDirect.innerHTML;
          btnDirect.innerHTML = '&#10003; 已复制';
          btnDirect.disabled = true;
          setTimeout(function () { btnDirect.innerHTML = old; btnDirect.disabled = false; }, 1500);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(done).catch(function () { fallbackCopy(url, done); });
        } else {
          fallbackCopy(url, done);
        }
      });
    }

    /* 绑定主下载按钮 */
    var btn = document.getElementById('btn-download');
    if (btn) {
      btn.addEventListener('click', function () {
        startDownload(btn, btn.getAttribute('data-file'));
      });
    }

    /* 绑定历史版本下载按钮 */
    var verBtns = document.querySelectorAll('.ver-dl');
    for (var vb = 0; vb < verBtns.length; vb++) {
      verBtns[vb].addEventListener('click', function () {
        startDownload(this, this.getAttribute('data-file'));
      });
    }
  }

  /* ---------- 启动 ---------- */
  function init() {
    var y = document.getElementById('year');
    if (y) y.textContent = new Date().getFullYear();

    /* Firebase Realtime Database（REST）：優先，後台一改就即時生效 */
    function loadFromFirebase() {
      if (window.location.protocol === 'file:') return Promise.reject(new Error('file:// 不連 Firebase'));
      var url = (window.MYAPPS_DB_URL || 'https://app-download-center-default-rtdb.asia-southeast1.firebasedatabase.app')
        + '/myapps/apps.json';
      return fetch(url, { cache: 'no-store' }).then(function (r) {
        if (!r.ok) throw new Error('Firebase HTTP ' + r.status);
        return r.json();
      }).then(function (v) {
        if (!v) throw new Error('Firebase 無資料');
        var list = Array.isArray(v) ? v.filter(Boolean) : Object.keys(v).map(function (k) { return v[k]; });
        list = list.filter(function (a) { return a && a.id; });
        list.sort(function (a, b) { return String(a.id).localeCompare(String(b.id)); });
        return { apps: list, osOptions: window.__OS_OPTIONS__ || {} };
      });
    }

    function loadData() {
      // 直接双击打开（file://）时浏览器会拦截 fetch，退回内嵌数据
      if (window.location.protocol === 'file:' && window.__APPS_FALLBACK__) {
        return Promise.resolve({ apps: window.__APPS_FALLBACK__, osOptions: window.__OS_OPTIONS__ || {} });
      }
      // 先試 Firebase（資料只在 Firebase，圖片/安裝包由 GitHub 直鏈）
      return loadFromFirebase().catch(function () {
        // 退回靜態 apps.json
        return fetch(DATA_URL).then(function (r) {
          if (!r.ok) throw new Error('加载失败');
          return r.json();
        }).catch(function () {
          if (window.__APPS_FALLBACK__) return { apps: window.__APPS_FALLBACK__ };
          throw new Error('加载失败');
        });
      });
    }

    loadData().then(function (data) {
      apps = (data && data.apps) || [];
      OS_OPTIONS = (data && data.osOptions) || {};
      if ($('#app-grid')) {
        var q = new URLSearchParams(location.search).get('q') || '';
        var input = $('#search-input');
        if (input) input.value = q;
        renderList(q);
        if (input) input.addEventListener('input', function () { renderList(input.value); });
      }
      if ($('#detail-root')) {
        renderDetail();
        // ?dl=1：直接下載當前版本（供 Download 工具/外部連結使用）
        if (/[?&]dl=1/.test(location.search)) {
          var qp = new URLSearchParams(location.search);
          var aid = qp.get('id');
          var wantV = qp.get('v');
          var app2 = apps.filter(function (a) { return String(a.id) === String(aid) && isVisible(a); })[0];
          if (app2) {
            var vs = getVersions(app2);
            var v2 = vs[0];
            for (var j = 0; j < vs.length; j++) if (wantV && vs[j].version === wantV) { v2 = vs[j]; break; }
            if (v2 && v2.file) window.location.href = v2.file;
          }
        }
      }
    }).catch(function () {
      if ($('#app-grid')) {
        $('#app-grid').innerHTML = '<div class="empty-state"><p>应用列表加载失败，请确认 apps.json 与页面在同一目录。</p></div>';
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
