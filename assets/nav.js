/* Injects the shared top bar. Works from any page depth: it finds the site root from this script's own URL. */
(function () {
  'use strict';
  var script = document.currentScript;
  if (!script) return;
  var root = new URL('../', script.src).href;
  var path = location.pathname;
  var LINKS = [
    ['Writing', 'writing/', '/writing/'],
    ['Drills', 'drills/', '/drills/'],
    ['Speaking', 'speaking/', '/speaking/'],
    ['Cheat sheets', 'cheatsheets/', '/cheatsheets/'],
    ['Downloads', 'downloads/', '/downloads/']
  ];
  var css = '.sitebar{background:var(--card,#fff);border-bottom:1px solid var(--line,#d9d6cc);font:15px/1.4 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}' +
    '.sitebar .in{max-width:900px;margin:0 auto;padding:10px 16px;display:flex;gap:6px 14px;align-items:center;flex-wrap:wrap}' +
    '.sitebar .brand{font-weight:750;text-decoration:none;color:var(--ink,#1d2330);margin-right:6px}' +
    '.sitebar a.l{text-decoration:none;color:var(--muted,#5d6676);padding:4px 8px;border-radius:6px}' +
    '.sitebar a.l:hover,.sitebar a.l[aria-current="page"]{color:var(--accent,#2b4c9b);background:var(--accent-soft,#e8eef9)}' +
    '@media print{.sitebar{display:none}}';
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);
  var bar = document.createElement('header');
  bar.className = 'sitebar';
  var html = '<div class="in"><a class="brand" href="' + root + '">IELTS Practice</a>';
  LINKS.forEach(function (l) {
    var here = path.indexOf(l[2]) !== -1;
    html += '<a class="l" href="' + root + l[1] + '"' + (here ? ' aria-current="page"' : '') + '>' + l[0] + '</a>';
  });
  html += '</div>';
  bar.innerHTML = html;
  document.body.insertBefore(bar, document.body.firstChild);
})();
