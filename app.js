// Router + shared helpers. Each demo registers itself in APP.demos.
var APP = (function () {
  var demos = {}, order = [], current = null, inited = {};
  function reg(id, def) { demos[id] = def; order.push(id); }
  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (html != null) e.innerHTML = html;
    return e;
  }
  function svg(tag, attrs) {
    var e = document.createElementNS('http://www.w3.org/2000/svg', tag);
    if (attrs) for (var k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }
  function show(id) {
    if (!demos[id]) id = 'home';
    if (current && demos[current] && demos[current].stop) demos[current].stop();
    document.querySelectorAll('.view').forEach(function (v) { v.classList.remove('on'); });
    document.getElementById('view-' + id).classList.add('on');
    document.body.classList.toggle('in-demo', id !== 'home');
    document.getElementById('pageTitle').textContent = id === 'home' ? 'مختبر Fable 5.2' : demos[id].title;
    current = id;
    if (id !== 'home') {
      var root = document.getElementById('view-' + id);
      if (!inited[id]) { inited[id] = true; demos[id].init(root); if (APP.planHtml && APP.plans[id]) { var d = el('details', { class: 'pl' }, '<summary>خطة تصوير هاي الفكرة</summary>' + APP.planHtml(id)); root.appendChild(d); } }
      if (demos[id].start) demos[id].start();
    }
    window.scrollTo(0, 0);
  }
  function start() {
    demos.home = { title: '' };
    var cards = document.getElementById('cards');
    order.forEach(function (id, i) {
      var a = el('a', { class: 'card', href: '#' + id },
        '<div class="n">' + (i + 1) + '</div><div><b>' + demos[id].title + '</b><span>' + demos[id].desc + '</span></div><div class="go">←</div>');
      cards.appendChild(a);
    });
    window.addEventListener('hashchange', function () { show(location.hash.slice(1) || 'home'); });
    show(location.hash.slice(1) || 'home');
  }
  return { reg: reg, el: el, svg: svg, start: start, show: show };
})();
