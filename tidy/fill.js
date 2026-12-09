/* Tidy the Lab: 채우기 게임 (Fill the room)
   바닥에 흩어진 물건을 끌어다 방 안의 같은 모양 자리에 놓기. */
(function () {
  var T = window.TidyArt, NS = 'http://www.w3.org/2000/svg';
  var W = 600, H = 1000, FLOOR = [48, 552, 742, 972], SNAP = 72, FS = .56;
  var svg = document.getElementById('tl-svg');
  var $ = function (id) { return document.getElementById(id); };
  var slots = [], items = [], placed = 0, moves = 0, t0 = 0, timer = 0, over = false, L_items;

  function el(tag, attrs, html) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); if (html != null) e.innerHTML = html; return e; }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function fmt(ms) { var s = Math.floor(ms / 1000); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function setT(it, x, y, r, s) { it.x = x; it.y = y; it.r = r; it.s = s; it.g.style.transform = 'translate(' + x + 'px,' + y + 'px) rotate(' + r + 'deg) scale(' + s + ')'; }

  function build() {
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.innerHTML = '';
    svg.appendChild(el('defs', {}, T.DEFS));
    svg.appendChild(el('g', { 'aria-hidden': 'true' }, T.fillScene()));
    var sl = el('g', { 'aria-hidden': 'true' });
    slots = T.FILL_SLOTS.map(function (d) {
      var s = d[3], y = d[4] === 'b' ? d[2] - T.ART[d[0]][3] * s : d[2];
      var g = el('g', { 'class': 'ghost', transform: 'translate(' + d[1] + ',' + y + ') scale(' + s + ')' }, T.art(d[0], 0));
      sl.appendChild(g);
      return { cat: d[0], x: d[1], y: y, s: s, g: g, filled: false };
    });
    svg.appendChild(sl);
    L_items = el('g', {}); svg.appendChild(L_items);

    var order = shuffle(slots.map(function (s, i) { return i; })), cols = 5, rows = 3;
    var cw = (FLOOR[1] - FLOOR[0]) / cols, ch = (FLOOR[3] - FLOOR[2]) / rows;
    var cells = shuffle(Array.apply(null, Array(cols * rows)).map(function (_, i) { return i; }));
    items = order.map(function (si, k) {
      var s = slots[si], n = T.NAME[s.cat];
      var g = el('g', { 'class': 'it drag-it', tabindex: 0, role: 'button', 'aria-label': n[2] + ' ' + n[3] }, T.art(s.cat, Math.floor(Math.random() * 4)));
      L_items.appendChild(g);
      var c = cells[k] % cols, r = Math.floor(cells[k] / cols);
      var it = { cat: s.cat, g: g, placed: false };
      it.home = { x: Math.round(FLOOR[0] + c * cw + cw / 2 + (Math.random() - .5) * cw * .3), y: Math.round(FLOOR[2] + r * ch + ch / 2 + (Math.random() - .5) * ch * .3), r: Math.round((Math.random() - .5) * 50) };
      g.classList.add('nofx'); setT(it, it.home.x, it.home.y, it.home.r, FS);
      bind(it);
      return it;
    });
    svg.getBoundingClientRect();
    items.forEach(function (it) { it.g.classList.remove('nofx'); });
  }

  function pt(e) { var p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); }
  function nearest(it, maxD) {
    var best = null, bd = maxD;
    slots.forEach(function (s) { if (s.filled || s.cat !== it.cat) return; var d = Math.hypot(s.x - it.x, s.y - it.y); if (d < bd) { bd = d; best = s; } });
    return best;
  }
  function hot(s) { slots.forEach(function (x) { x.g.classList.toggle('hot', x === s); }); }

  function bind(it) {
    var off = null;
    it.g.addEventListener('pointerdown', function (e) {
      if (it.placed || over) return;
      e.preventDefault(); start();
      L_items.appendChild(it.g);                 // 맨 앞으로 (포인터 잡기 전에 옮겨야 함)
      it.g.setPointerCapture(e.pointerId);
      var p = pt(e); off = { x: it.x - p.x, y: it.y - p.y };
      it.g.classList.add('lift');
      setT(it, it.x, it.y, 0, FS + .06);
    });
    it.g.addEventListener('pointermove', function (e) {
      if (!off) return;
      var p = pt(e);
      setT(it, Math.max(20, Math.min(W - 20, p.x + off.x)), Math.max(20, Math.min(H - 20, p.y + off.y)), 0, FS + .06);
      hot(nearest(it, SNAP));
    });
    function up() {
      if (!off) return;
      off = null; hot(null); moves++;
      it.g.classList.remove('lift');
      var s = nearest(it, SNAP);
      if (s) put(it, s);
      else if (it.y < FLOOR[2] - 40) setT(it, it.home.x, it.home.y, it.home.r, FS);   // 엉뚱한 곳이면 바닥으로 돌아감
      else { it.home = { x: it.x, y: it.y, r: 0 }; setT(it, it.x, it.y, 0, FS); }
    }
    it.g.addEventListener('pointerup', up);
    it.g.addEventListener('pointercancel', up);
    it.g.addEventListener('keydown', function (e) {
      if (it.placed || over || (e.key !== 'Enter' && e.key !== ' ')) return;
      e.preventDefault(); start(); moves++;
      var s = nearest(it, Infinity);
      if (s) { L_items.appendChild(it.g); put(it, s); }
      var nx = items.filter(function (x) { return !x.placed; })[0];
      if (nx) nx.g.focus({ preventScroll: true });
    });
  }

  function put(it, s) {
    s.filled = true; it.placed = true;
    setT(it, s.x, s.y, 0, s.s);
    it.g.classList.add('placed'); it.g.removeAttribute('tabindex');
    s.g.classList.add('filled');
    setTimeout(function () { it.g.classList.add('pop'); }, 400);
    placed++;
    $('tl-count').textContent = placed + ' / ' + slots.length;
    if (placed === slots.length) { over = true; setTimeout(end, 700); }
  }

  function start() { if (t0) return; t0 = Date.now(); timer = setInterval(function () { $('tl-time').textContent = fmt(Date.now() - t0); }, 250); }
  function stop() { clearInterval(timer); timer = 0; }
  function end() {
    stop();
    var ms = Date.now() - t0, key = 'sms-fill-best', prev = parseInt(store(key), 10), isNew = !prev || ms < prev;
    if (isNew) store(key, String(ms));
    $('tl-time').textContent = fmt(ms);
    $('tl-best').textContent = fmt(isNew ? ms : prev);
    $('tl-done-time').textContent = fmt(ms);
    $('tl-done-moves').textContent = moves;
    var bd = $('tl-done-best'); bd.textContent = isNew ? 'New' : fmt(prev); bd.classList.toggle('new', isNew);
    $('tl-done').hidden = false;
    $('tl-again').focus({ preventScroll: true });
  }
  function load() {
    placed = 0; moves = 0; t0 = 0; over = false; stop();
    $('tl-done').hidden = true; $('tl-time').textContent = '0:00';
    var b = parseInt(store('sms-fill-best'), 10);
    $('tl-best').textContent = b ? fmt(b) : '–';
    build();
    $('tl-count').textContent = '0 / ' + slots.length;
  }
  $('tl-reset').addEventListener('click', load);
  $('tl-again').addEventListener('click', load);
  load();
})();
