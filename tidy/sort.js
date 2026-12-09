/* Tidy the Lab: 분류 게임 (Sort the pile)
   물건을 누르면 같은 종류 바구니로, 아니면 대기 칸(5)으로. 대기 칸이 다 차면 실패. */
(function () {
  var T = window.TidyArt, NS = 'http://www.w3.org/2000/svg', OL = T.OL;
  var LEVELS = [
    { key: 'r1', en: 'Quick tidy', ko: '가볍게 정리', cats: 4, per: 3, zone: [96, 504, 540, 920] },
    { key: 'r2', en: 'Busy week', ko: '바쁜 한 주', cats: 6, per: 4, zone: [90, 510, 520, 940] },
    { key: 'r3', en: 'Deadline eve', ko: '마감 전날', cats: 8, per: 4, zone: [60, 540, 484, 968] }
  ];
  var POOL = ['cyl', 'cube', 'beaker', 'helmet', 'goggles', 'spool', 'notebook', 'gauge', 'spanner', 'trowel', 'meter', 'mug'];
  var W = 600, H = 1000, TRAY = 5, DUR = 420;
  var BIN = { y: 22, h: 172, gap: 12 }, TR = { y: 226, h: 88 };
  BIN.w = (W - 40 - 2 * BIN.gap) / 3;
  TR.sw = (W - 40 - 24 - 4 * 10) / TRAY; TR.sh = 62;

  var svg = document.getElementById('tl-svg'), tabsEl = document.querySelector('.tl-tabs');
  var $ = function (id) { return document.getElementById(id); };
  var lv = 0, items = [], tray = [], bins = [], queue = [], total = 0, gone = 0, t0 = 0, timer = 0, over = false, doneSet = {};
  var L_bins, L_items, L_fly, drawT;

  function el(tag, attrs, html) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); if (html != null) e.innerHTML = html; return e; }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function fmt(ms) { var s = Math.floor(ms / 1000); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function setT(it, x, y, r, s) { it.x = x; it.y = y; it.r = r; it.s = s; it.g.style.transform = 'translate(' + x + 'px,' + y + 'px) rotate(' + r + 'deg) scale(' + s + ')'; }

  LEVELS.forEach(function (L, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'tl-tab'; b.setAttribute('role', 'tab');
    b.innerHTML = '<span class="n">' + (i + 1) + '</span><b>' + L.en + '</b><small>' + L.ko + '</small>';
    b.addEventListener('click', function () { load(i); });
    tabsEl.appendChild(b);
  });

  function binX(i) { return 20 + i * (BIN.w + BIN.gap); }
  function binIcon(i) { return { x: binX(i) + BIN.w / 2, y: BIN.y + 80, box: 58 }; }
  function slot(i) { return { x: 32 + i * (TR.sw + 10) + TR.sw / 2, y: TR.y + TR.h / 2 }; }

  function frame() {
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.innerHTML = '';
    svg.appendChild(el('defs', {}, T.DEFS));
    svg.appendChild(el('g', { 'aria-hidden': 'true' }, T.sortScene()));
    // 대기 칸
    var tr = '<rect x="20" y="' + TR.y + '" width="' + (W - 40) + '" height="' + TR.h + '" rx="24" fill="#fff" stroke="' + OL + '" stroke-width="3.5"/>';
    for (var i = 0; i < TRAY; i++) { var p = slot(i); tr += '<rect x="' + (p.x - TR.sw / 2) + '" y="' + (p.y - TR.sh / 2) + '" width="' + TR.sw + '" height="' + TR.sh + '" rx="14" fill="#F4E1E4"/>'; }
    svg.appendChild(el('g', { 'aria-hidden': 'true' }, tr));
    L_bins = el('g', {}); svg.appendChild(L_bins);
    L_items = el('g', {}); svg.appendChild(L_items);
    L_fly = el('g', {}); svg.appendChild(L_fly);
  }

  // ---------- 바구니 ----------
  function drawBins() {
    L_bins.innerHTML = '';
    [bins[0], bins[1], { next: true, cat: queue[0] || null }].forEach(function (b, i) {
      var x = binX(i), y = BIN.y, w = BIN.w, h = BIN.h, cx = x + w / 2, nx = b.next;
      var C = nx ? ['#C9BEF0', '#B5A7EA', '#ECE7FC'] : ['#78A9F3', '#5F92EA', '#C6DDFC'];
      var g = el('g', { 'class': 'bin' + (nx ? ' is-next' : '') + (b.flash ? ' flash' : ''), 'data-cat': b.cat || '' });
      g.appendChild(el('rect', { x: x + 6, y: y + 20, width: w - 12, height: h - 20, rx: 18, fill: C[0], stroke: OL, 'stroke-width': 3.5 }));
      g.appendChild(el('rect', { x: x, y: y + 6, width: w, height: 30, rx: 14, fill: C[1], stroke: OL, 'stroke-width': 3.5 }));
      g.appendChild(el('rect', { 'class': 'panel', x: x + 18, y: y + 46, width: w - 36, height: h - 70, rx: 14, fill: C[2] }));
      if (b.cat) {
        var ic = binIcon(i), s = T.fit(b.cat, ic.box, ic.box), n = T.NAME[b.cat];
        g.appendChild(el('g', { transform: 'translate(' + ic.x + ',' + ic.y + ') scale(' + s.toFixed(3) + ')', opacity: nx ? .5 : 1 }, T.art(b.cat, 0)));
        g.appendChild(el('text', { x: cx, y: y + 129, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 800, fill: nx ? '#8A80AE' : OL }, n[0]));
        g.appendChild(el('text', { x: cx, y: y + 146, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: nx ? '#A79FC6' : '#4E6A9E' }, n[1]));
      } else {
        g.appendChild(el('text', { x: cx, y: y + 108, 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 800, fill: '#8A80AE' }, nx ? 'No more' : 'Done'));
        g.appendChild(el('text', { x: cx, y: y + 128, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: '#A79FC6' }, nx ? '더 없음' : '완료'));
      }
      var pill = nx ? 'Next · 다음' : (b.cat ? b.got + ' / ' + b.need : '✓');
      g.appendChild(el('rect', { x: cx - 44, y: y + h - 16, width: 88, height: 30, rx: 15, fill: nx ? '#8A80AE' : OL }));
      g.appendChild(el('text', { x: cx, y: y + h + 5, 'text-anchor': 'middle', 'font-size': nx ? 14 : 17, 'font-weight': 800, fill: '#fff' }, pill));
      L_bins.appendChild(g);
      b.flash = false;
    });
  }
  function redraw() { clearTimeout(drawT); drawT = setTimeout(drawBins, DUR - 60); }

  // ---------- 쌓기 ----------
  function heap() {
    var L = LEVELS[lv], cats = shuffle(POOL.slice()).slice(0, L.cats), list = [], z = L.zone;
    cats.forEach(function (c) { for (var k = 0; k < L.per; k++) list.push({ cat: c, k: k }); });
    shuffle(list);
    total = list.length; gone = 0;
    queue = shuffle(cats.slice());
    bins = [nextBin(), nextBin()];
    items = list.map(function (d) {
      var n = T.NAME[d.cat];
      var g = el('g', { 'class': 'it', tabindex: 0, role: 'button', 'aria-label': n[2] + ' ' + n[3], 'data-cat': d.cat }, T.art(d.cat, d.k));
      L_items.appendChild(g);
      var it = { cat: d.cat, g: g, state: 'pile' };
      var u = .8 * Math.random() + .1 * (Math.random() + Math.random()), v = .8 * Math.random() + .1 * (Math.random() + Math.random());
      g.classList.add('nofx');
      setT(it, Math.round(z[0] + u * (z[1] - z[0])), Math.round(z[2] + v * (z[3] - z[2])), Math.round((Math.random() - .5) * 80), .6);
      g.addEventListener('click', function () { tap(it); });
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(it); focusNext(); } });
      return it;
    });
    svg.getBoundingClientRect();
    items.forEach(function (it) { it.g.classList.remove('nofx'); });
  }
  function nextBin() { var c = queue.shift(); return c ? { cat: c, need: LEVELS[lv].per, got: 0 } : { cat: null }; }
  function focusNext() { var n = items.filter(function (x) { return x.state === 'pile'; }).pop(); if (n) n.g.focus(); }

  // ---------- 집기 ----------
  function tap(it) {
    if (over || it.state !== 'pile') return;
    start();
    L_fly.appendChild(it.g); it.g.getBoundingClientRect();
    it.g.removeAttribute('tabindex'); it.g.classList.add('taken');
    var b = binFor(it.cat);
    if (b >= 0) toBin(it, b); else { it.state = 'tray'; tray.push(it); }
    settle();
  }
  function binFor(c) { for (var i = 0; i < 2; i++) if (bins[i].cat === c && bins[i].got < bins[i].need) return i; return -1; }
  function toBin(it, i) {
    var b = bins[i], ic = binIcon(i);
    it.state = 'gone'; gone++; b.got++;
    setT(it, ic.x, ic.y, 0, T.fit(it.cat, ic.box, ic.box) * .6);
    it.g.classList.add('into');
    setTimeout(function () { if (it.g.parentNode) it.g.parentNode.removeChild(it.g); }, DUR + 20);
    $('tl-count').textContent = gone + ' / ' + total;
    if (b.got === b.need) { bins[i] = nextBin(); bins[i].flash = true; }
    redraw();
  }
  function settle() {
    var moved = true;
    while (moved) {
      moved = false;
      for (var k = 0; k < tray.length; k++) {
        var b = binFor(tray[k].cat);
        if (b >= 0) { toBin(tray.splice(k, 1)[0], b); moved = true; break; }
      }
    }
    tray.forEach(function (it, i) { var p = slot(i); setT(it, p.x, p.y, 0, T.fit(it.cat, TR.sw * .84, TR.sh * .86)); });
    if (gone === total) { over = true; setTimeout(function () { end(true); }, DUR + 200); }
    else if (tray.length >= TRAY) { over = true; setTimeout(function () { end(false); }, DUR + 200); }
  }

  // ---------- 시간 / 결과 ----------
  function start() { if (t0) return; t0 = Date.now(); timer = setInterval(function () { $('tl-time').textContent = fmt(Date.now() - t0); }, 250); }
  function stop() { clearInterval(timer); timer = 0; }
  function end(win) {
    stop();
    var L = LEVELS[lv], ms = Date.now() - t0, key = 'sms-tidy3-best-' + L.key, prev = parseInt(store(key), 10), isNew = win && (!prev || ms < prev);
    if (isNew) store(key, String(ms));
    if (win) { doneSet[lv] = true; markTabs(); }
    $('tl-time').textContent = fmt(ms);
    if (isNew) $('tl-best').textContent = fmt(ms);
    $('tl-done-room').textContent = (lv + 1) + '. ' + L.en + ' · ' + L.ko;
    $('tl-done-title').textContent = win ? (lv === 2 ? 'The lab is tidy.' : 'Room tidied.') : 'The tray is full.';
    $('tl-done-ko').textContent = win ? (lv === 2 ? '연구실 정리를 모두 마쳤습니다.' : '정리를 마쳤습니다.') : '대기 칸 5개가 모두 찼습니다. 바구니에 들어갈 물건부터 골라 보세요.';
    $('tl-done-time').textContent = fmt(ms);
    $('tl-done-moves').textContent = gone + ' / ' + total;
    var bd = $('tl-done-best'); bd.textContent = isNew ? 'New' : (prev ? fmt(prev) : '–'); bd.classList.toggle('new', !!isNew);
    var nx = $('tl-next');
    nx.hidden = !win;
    if (win) nx.innerHTML = lv < 2 ? 'Next room<span class="ko">다음 단계</span>' : 'Start over<span class="ko">처음부터</span>';
    $('tl-again').classList.toggle('tl-btn-main', !win);
    $('tl-done-actions').classList.toggle('one', !win);
    $('tl-done').hidden = false;
    (win ? nx : $('tl-again')).focus({ preventScroll: true });
  }
  function markTabs() {
    Array.prototype.forEach.call(tabsEl.children, function (b, i) { b.setAttribute('aria-selected', i === lv ? 'true' : 'false'); b.classList.toggle('is-done', !!doneSet[i]); });
  }
  function load(i) {
    lv = i; tray = []; t0 = 0; over = false; stop();
    $('tl-done').hidden = true; $('tl-time').textContent = '0:00';
    var b = parseInt(store('sms-tidy3-best-' + LEVELS[i].key), 10);
    $('tl-best').textContent = b ? fmt(b) : '–';
    markTabs(); frame(); items = []; heap(); drawBins();
    $('tl-count').textContent = '0 / ' + total;
  }
  $('tl-reset').addEventListener('click', function () { load(lv); });
  $('tl-again').addEventListener('click', function () { load(lv); });
  $('tl-next').addEventListener('click', function () { load(lv < 2 ? lv + 1 : 0); });
  load(0);
})();
