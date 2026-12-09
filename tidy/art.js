/* Tidy the Lab: 공통 그림 (물건 + 방 배경)
   - 모든 물건은 원점(0,0) 기준으로 그림. [그림 함수, 폭, 높이, 밑면 y, 색 목록]
   - 방 배경은 600 × 1000 세로 화면 기준 */
(function () {
  var OL = '#3B3355';
  var O = ' stroke="' + OL + '" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"';
  var CO = '#DAD6E2', COT = '#EEEBF3', COS = '#C2BCD0', SPK = '#ADA6BD', STL = '#D3DCEC', STD = '#B4C0D6';
  var P = { pink: '#F6A8B8', coral: '#F08A8A', yellow: '#FFD66B', orange: '#FFB259', mint: '#9EDBC0', green: '#6CC48F',
            sky: '#A9D3F5', blue: '#6FA3F2', lav: '#C9BEF0', purple: '#A48BE0', cream: '#FFF6E5', white: '#FFFFFF' };

  function hl(d, w) { return '<path d="' + d + '" stroke="#fff" stroke-width="' + (w || 4.5) + '" stroke-linecap="round" fill="none" opacity=".75"/>'; }
  function face(x, y, k) {
    k = k || 1;
    return '<g class="face"><circle cx="' + (x - 7 * k) + '" cy="' + y + '" r="' + (2.7 * k) + '" fill="' + OL + '"/><circle cx="' + (x + 7 * k) + '" cy="' + y + '" r="' + (2.7 * k) + '" fill="' + OL + '"/>' +
      '<path d="M' + (x - 4 * k) + ' ' + (y + 4.5 * k) + ' Q' + x + ' ' + (y + 8.5 * k) + ' ' + (x + 4 * k) + ' ' + (y + 4.5 * k) + '" stroke="' + OL + '" stroke-width="' + (2.4 * k) + '" stroke-linecap="round" fill="none"/>' +
      '<ellipse cx="' + (x - 14 * k) + '" cy="' + (y + 5 * k) + '" rx="' + (4.5 * k) + '" ry="' + (2.8 * k) + '" fill="' + P.pink + '" opacity=".85"/>' +
      '<ellipse cx="' + (x + 14 * k) + '" cy="' + (y + 5 * k) + '" rx="' + (4.5 * k) + '" ry="' + (2.8 * k) + '" fill="' + P.pink + '" opacity=".85"/></g>';
  }
  function speck(pts) { return pts.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (p[2] || 2) + '" fill="' + SPK + '"/>'; }).join(''); }

  var ART = {
    cyl: [function () {
      return '<path d="M-34 -56 V56 A34 11 0 0 0 34 56 V-56Z" fill="' + CO + '"' + O + '/>' +
        '<path d="M16 -52 V64 Q28 62 32 57 V-52Z" fill="' + COS + '" opacity=".75"/>' +
        '<ellipse cx="0" cy="-56" rx="34" ry="11" fill="' + COT + '"' + O + '/>' +
        hl('M-23 -36 V22') + speck([[10, -30], [-12, 34], [18, 30], [-4, 48], [22, -8, 1.5]]) + face(-2, 6, 1.1);
    }, 76, 140, 69],
    cube: [function () {
      return '<path d="M34 -20 L48 -38 V30 L34 48Z" fill="' + COS + '"' + O + '/>' +
        '<path d="M-38 -24 L-22 -42 H46 L32 -24Z" fill="' + COT + '"' + O + '/>' +
        '<rect x="-42" y="-24" width="76" height="74" rx="8" fill="' + CO + '"' + O + '/>' +
        hl('M-32 -12 V8') + speck([[20, -10], [-26, 34], [18, 38, 1.6]]) + face(-4, 14, 1.1);
    }, 96, 96, 50],
    beaker: [function (c) {
      var body = 'M-38 -56 L-46 -64 H42 L38 -56 V42 Q38 62 18 62 H-18 Q-38 62 -38 42Z';
      return '<path d="' + body + '" fill="#F4F8FF"/>' +
        '<path d="M-38 -6 Q0 2 38 -6 V42 Q38 62 18 62 H-18 Q-38 62 -38 42Z" fill="' + c + '"/>' +
        '<circle cx="18" cy="8" r="4" fill="#fff" opacity=".7"/><circle cx="26" cy="22" r="2.6" fill="#fff" opacity=".7"/><circle cx="-24" cy="12" r="3" fill="#fff" opacity=".6"/>' +
        '<path d="M14 -46 H28 M18 -34 H28 M14 -22 H28" stroke="' + OL + '" stroke-width="2.2" stroke-linecap="round" fill="none"/>' +
        '<path d="' + body + '" fill="none"' + O + '/>' + hl('M-28 -44 V-14', 4) + face(0, 28, 1);
    }, 96, 130, 64, [P.sky, P.pink, P.mint, P.lav]],
    helmet: [function (c) {
      return '<path d="M-76 16 Q-76 -60 0 -60 Q76 -60 76 16Z" fill="' + c + '"' + O + '/>' +
        '<rect x="-14" y="-62" width="28" height="78" rx="12" fill="' + c + '"' + O + '/>' +
        '<path d="M-100 16 H100 Q108 34 90 38 H-90 Q-108 34 -100 16Z" fill="' + c + '"' + O + '/>' +
        hl('M-54 -16 Q-48 -40 -28 -48');
    }, 216, 102, 40, [P.yellow, P.pink, P.sky, P.white]],
    goggles: [function (c) {
      return '<path d="M-110 0 H110" stroke="' + OL + '" stroke-width="16" stroke-linecap="round" fill="none"/>' +
        '<path d="M-110 0 H110" stroke="' + P.lav + '" stroke-width="9" stroke-linecap="round" fill="none"/>' +
        '<rect x="-82" y="-32" width="164" height="62" rx="28" fill="' + c + '"' + O + '/>' +
        '<rect x="-70" y="-21" width="60" height="40" rx="18" fill="#E2F3FF"' + O + '/><rect x="10" y="-21" width="60" height="40" rx="18" fill="#E2F3FF"' + O + '/>' +
        hl('M-58 -10 L-44 -10', 4) + hl('M22 -10 L36 -10', 4);
    }, 240, 68, 34, [P.blue, P.coral, P.green, P.purple]],
    spool: [function (c) {
      return '<g transform="translate(-19,0)"><path d="M36 22 C62 22 70 46 96 46" stroke="' + OL + '" stroke-width="8" stroke-linecap="round" fill="none"/>' +
        '<path d="M36 22 C62 22 70 46 96 46" stroke="' + c + '" stroke-width="3.5" stroke-linecap="round" fill="none"/>' +
        '<circle cx="0" cy="0" r="58" fill="' + P.mint + '"' + O + '/><circle cx="0" cy="0" r="44" fill="' + c + '"' + O + '/>' +
        '<path d="M-38 -12 A40 40 0 0 1 -12 -38 M38 12 A40 40 0 0 1 12 38" stroke="#fff" stroke-width="2.4" opacity=".6" fill="none" stroke-linecap="round"/>' +
        '<circle cx="0" cy="0" r="24" fill="' + P.cream + '"' + O + '/>' + face(0, -2, .85) + '</g>';
    }, 156, 118, 58, [P.coral, P.blue, P.purple, P.orange]],
    notebook: [function (c) {
      return '<rect x="-54" y="-70" width="108" height="140" rx="10" fill="' + c + '"' + O + '/>' +
        '<path d="M-54 -50 H-40 M-54 -26 H-40 M-54 -2 H-40 M-54 22 H-40 M-54 46 H-40" stroke="' + OL + '" stroke-width="3.5" stroke-linecap="round"/>' +
        '<rect x="-26" y="-46" width="66" height="34" rx="8" fill="#fff"' + O + '/>' +
        '<path d="M-14 -34 H28 M-14 -24 H14" stroke="' + OL + '" stroke-width="2.6" stroke-linecap="round" opacity=".55"/>' +
        '<path d="M24 22 L29 33 L41 34 L32 42 L35 54 L24 48 L13 54 L16 42 L7 34 L19 33Z" fill="' + P.yellow + '"' + O + '/>' +
        '<path d="M-6 70 V86 L1 80 L8 86 V70" fill="' + P.coral + '"' + O + '/>';
    }, 112, 160, 72, [P.blue, P.pink, P.mint, P.lav]],
    gauge: [function () {
      var p = 'M-52 -20', y = -20;
      for (var i = 0; i < 7; i++) { p += (i % 2 ? ' H-52' : ' H12'); if (i < 6) { y += 6.6; p += ' V' + y.toFixed(1); } }
      return '<g transform="translate(-25,0)"><path d="M34 -18 C70 -18 80 -32 120 -32 M34 16 C70 16 84 30 120 30" stroke="' + OL + '" stroke-width="5" fill="none" stroke-linecap="round"/>' +
        '<rect x="-70" y="-38" width="112" height="76" rx="12" fill="#FFE9B8"' + O + '/>' +
        '<path d="' + p + '" stroke="' + P.coral + '" stroke-width="3" fill="none" stroke-linejoin="round" stroke-linecap="round"/>' +
        '<rect x="18" y="-26" width="16" height="16" rx="4" fill="' + P.coral + '"' + O + '/><rect x="18" y="8" width="16" height="16" rx="4" fill="' + P.coral + '"' + O + '/>' +
        hl('M-60 -26 V0', 4) + '</g>';
    }, 196, 80, 40],
    spanner: [function () {
      return '<rect x="-74" y="-11" width="148" height="22" rx="10" fill="' + STL + '"' + O + '/>' +
        '<path d="M-66 -13 L-80 -26 Q-96 -32 -110 -24 L-120 -14 L-100 -9 V9 L-120 14 L-110 24 Q-96 32 -80 26 L-66 13Z" fill="' + STL + '"' + O + '/>' +
        '<path fill-rule="evenodd" d="M120 0 A27 27 0 1 1 66 0 A27 27 0 1 1 120 0Z M106 0 A13 13 0 1 0 80 0 A13 13 0 1 0 106 0Z" fill="' + STL + '"' + O + '/>' +
        hl('M-44 -3 H44', 4);
    }, 244, 64, 32],
    trowel: [function (c) {
      return '<path d="M-118 0 Q-72 -42 16 -40 Q22 -40 22 -34 V34 Q22 40 16 40 Q-72 42 -118 0Z" fill="' + STL + '"' + O + '/>' +
        '<path d="M22 -8 H42 L48 0 L42 8 H22Z" fill="' + STD + '"' + O + '/>' +
        '<rect x="46" y="-16" width="76" height="32" rx="16" fill="' + c + '"' + O + '/>' +
        '<path d="M64 -16 V16" stroke="' + OL + '" stroke-width="3"/>' + hl('M-84 -6 Q-56 -28 -6 -28') + hl('M78 -7 H108', 4);
    }, 244, 86, 43, [P.coral, P.blue, P.green, P.purple]],
    meter: [function (c) {
      return '<rect x="-46" y="-70" width="92" height="140" rx="18" fill="' + c + '"' + O + '/>' +
        '<rect x="-32" y="-54" width="64" height="32" rx="8" fill="#E4F7EE"' + O + '/>' +
        '<text x="0" y="-32" text-anchor="middle" font-size="17" font-weight="800" fill="' + OL + '">0.68</text>' +
        '<circle cx="0" cy="12" r="21" fill="#fff"' + O + '/><path d="M0 12 L11 -2" stroke="' + OL + '" stroke-width="4" stroke-linecap="round"/>' +
        '<circle cx="-22" cy="50" r="7" fill="' + OL + '"/><circle cx="0" cy="50" r="7" fill="' + OL + '"/><circle cx="22" cy="50" r="7" fill="' + P.coral + '"' + O + '/>' +
        hl('M-36 -40 V30', 4);
    }, 100, 148, 72, [P.yellow, P.orange, P.sky, P.mint]],
    mug: [function (c) {
      return '<path d="M30 -22 Q60 -22 60 2 Q60 24 30 20" stroke="' + OL + '" stroke-width="15" fill="none" stroke-linecap="round"/>' +
        '<path d="M30 -22 Q60 -22 60 2 Q60 24 30 20" stroke="' + c + '" stroke-width="8" fill="none" stroke-linecap="round"/>' +
        '<path d="M-36 -36 H36 V28 Q36 46 18 46 H-18 Q-36 46 -36 28Z" fill="' + c + '"' + O + '/>' +
        '<ellipse cx="0" cy="-36" rx="36" ry="9" fill="#fff"' + O + '/><ellipse cx="0" cy="-35" rx="27" ry="5.5" fill="#B57B5A"/>' +
        '<path d="M-12 -54 Q-18 -64 -12 -74 M6 -54 Q0 -66 6 -78" stroke="' + OL + '" stroke-width="3" stroke-linecap="round" fill="none" opacity=".35"/>' +
        hl('M-26 -20 V20', 4) + face(0, 6, 1);
    }, 104, 130, 46, [P.pink, P.cream, P.sky, P.mint]],
    laptop: [function (c) {
      return '<rect x="-84" y="-70" width="168" height="106" rx="12" fill="' + c + '"' + O + '/>' +
        '<rect x="-72" y="-58" width="144" height="82" rx="6" fill="#F4F8FF"' + O + '/>' +
        '<path d="M-60 12 L-38 -20 L-28 -14 L-20 -28 L-10 -20 L0 -34 L10 -28 L18 -40 L40 -44 Q54 -44 60 -16" stroke="' + P.coral + '" stroke-width="3.2" fill="none" stroke-linejoin="round" stroke-linecap="round"/>' +
        '<path d="M-104 36 H104 Q110 50 96 52 H-96 Q-110 50 -104 36Z" fill="#E6E1F7"' + O + '/>' +
        '<path d="M60 -64 q4 -6 8 0 q4 -6 8 0 q0 6 -8 12 q-8 -6 -8 -12z" fill="' + P.pink + '" stroke="' + OL + '" stroke-width="2"/>';
    }, 216, 126, 52, [P.lav, P.sky, P.mint, P.pink]],
    plant: [function (c) {
      return '<path d="M0 -8 Q-34 -40 -40 -76 Q-8 -64 0 -8Z" fill="' + P.green + '"' + O + '/>' +
        '<path d="M0 -8 Q30 -36 42 -66 Q8 -62 0 -8Z" fill="' + P.green + '"' + O + '/>' +
        '<path d="M0 -6 Q-4 -46 4 -88 Q24 -50 0 -6Z" fill="#8FD6A8"' + O + '/>' +
        '<rect x="-38" y="-10" width="76" height="16" rx="6" fill="' + c + '"' + O + '/>' +
        '<path d="M-32 6 H32 L26 52 Q25 58 18 58 H-18 Q-25 58 -26 52Z" fill="' + c + '"' + O + '/>' + face(0, 26, .9);
    }, 92, 150, 58, [P.coral, P.orange, P.sky, P.lav]]
  };

  var NAME = {
    cyl: ['Cylinders', '원주형 공시체', 'Cylinder', '원주형 공시체'], cube: ['Cubes', '정육면체 공시체', 'Cube', '정육면체 공시체'],
    beaker: ['Beakers', '비커', 'Beaker', '비커'], helmet: ['Hard hats', '안전모', 'Hard hat', '안전모'],
    goggles: ['Goggles', '보안경', 'Goggles', '보안경'], spool: ['Wire spools', '리드선', 'Wire spool', '리드선'],
    notebook: ['Lab notes', '연구 노트', 'Lab note', '연구 노트'], gauge: ['Strain gauges', '변형률 게이지', 'Strain gauge', '변형률 게이지'],
    spanner: ['Spanners', '스패너', 'Spanner', '스패너'], trowel: ['Trowels', '흙손', 'Trowel', '흙손'],
    meter: ['Multimeters', '멀티미터', 'Multimeter', '멀티미터'], mug: ['Mugs', '머그컵', 'Mug', '머그컵'],
    laptop: ['Laptops', '노트북', 'Laptop', '노트북'], plant: ['Plants', '화분', 'Plant', '화분']
  };

  function art(cat, k) { var A = ART[cat]; return A[0](A[4] ? A[4][(k || 0) % A[4].length] : null); }
  function fit(cat, w, h) { var A = ART[cat]; return Math.min(w / A[1], h / A[2]); }

  var DEFS =
    '<pattern id="tt-floor" width="56" height="56" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="56" height="56" fill="#CCD8F4"/><path d="M56 0 V56 H0" fill="none" stroke="#B8C7EC" stroke-width="3"/></pattern>' +
    '<pattern id="tt-peg" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="13" cy="13" r="3.2" fill="#93CBB1"/></pattern>' +
    '<filter id="tt-lift" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="12" stdDeviation="8" flood-color="#3B3355" flood-opacity=".28"/></filter>' +
    '<filter id="tt-focus" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="0" stdDeviation="5" flood-color="#6FA3F2" flood-opacity="1"/></filter>';

  // ---------- 분류 게임 방: 벽(커튼·포스터·책장) + 타일 바닥 ----------
  function sortScene() {
    var books = '', bx = 492, cols = [P.coral, P.sky, P.yellow, P.lav, P.mint];
    for (var i = 0; i < 5; i++) { var h = 54 + (i % 3) * 8; books += '<rect x="' + bx + '" y="' + (402 - h) + '" width="16" height="' + h + '" rx="4" fill="' + cols[i] + '"' + O + '/>'; bx += 18; }
    var pleats = '';
    for (var x = 14; x < 96; x += 16) pleats += '<path d="M' + x + ' 306 V560" stroke="#7FB0E8" stroke-width="3"/>';
    return '<rect width="600" height="450" fill="#DCD5F3"/>' +
      '<path d="M470 0 H600 V450 H470Z" fill="#CFC6EE"/><path d="M470 0 V450" stroke="#BDB2E6" stroke-width="4"/>' +
      '<rect x="216" y="318" width="130" height="92" rx="8" fill="#fff"' + O + '/>' +
      '<rect x="230" y="332" width="48" height="30" rx="5" fill="' + P.sky + '"/><rect x="284" y="332" width="48" height="30" rx="5" fill="' + P.yellow + '"/>' +
      '<rect x="230" y="368" width="48" height="28" rx="5" fill="' + P.pink + '"/><rect x="284" y="368" width="48" height="28" rx="5" fill="' + P.mint + '"/>' +
      books + '<rect x="482" y="402" width="110" height="12" rx="5" fill="#F4C98E"' + O + '/>' +
      '<rect y="444" width="600" height="556" fill="url(#tt-floor)"/>' +
      '<rect y="436" width="600" height="16" fill="#A9DCC6"/><path d="M0 452 H600" stroke="#8CCDB2" stroke-width="3"/>' +
      '<path d="M0 300 H112" stroke="' + OL + '" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M0 304 H96 Q100 430 88 560 H0Z" fill="#A9D3F5"' + O + '/>' + pleats +
      '<path d="M548 600 H600 V900 H548Z" fill="#BFE6D3"' + O + '/><path d="M548 650 H600 M548 760 H600" stroke="' + OL + '" stroke-width="3"/>' +
      '<circle cx="560" cy="700" r="5" fill="' + OL + '"/><circle cx="560" cy="810" r="5" fill="' + OL + '"/>';
  }

  // ---------- 채우기 게임 방: 공구판 + 창문 + 선반 + 책상 ----------
  var FILL_SLOTS = [
    ['spanner', 166, 106, .95], ['trowel', 166, 196, .9], ['goggles', 166, 286, .85],
    ['plant', 520, 206, .55, 'b'],
    ['cyl', 372, 330, .72, 'b'], ['cube', 450, 330, .68, 'b'], ['beaker', 530, 330, .66, 'b'],
    ['helmet', 400, 480, .55, 'b'], ['spool', 528, 480, .6, 'b'],
    ['laptop', 122, 568, .72, 'b'], ['meter', 262, 568, .58, 'b'], ['notebook', 354, 568, .58, 'b'], ['mug', 462, 568, .7, 'b']
  ];
  function fillScene() {
    return '<rect width="600" height="720" fill="#E2DCF6"/>' +
      '<rect y="700" width="600" height="300" fill="url(#tt-floor)"/>' +
      '<rect y="692" width="600" height="16" fill="#A9DCC6"/><path d="M0 708 H600" stroke="#8CCDB2" stroke-width="3"/>' +
      // 공구판
      '<rect x="28" y="36" width="276" height="300" rx="18" fill="#BFE6D3"' + O + '/><rect x="40" y="48" width="252" height="276" rx="10" fill="url(#tt-peg)"/>' +
      // 화이트보드 (응력–변형률 곡선)
      '<rect x="40" y="358" width="252" height="100" rx="14" fill="#fff"' + O + '/>' +
      '<path d="M66 440 V376 M66 440 H270" stroke="#B9B2CF" stroke-width="3" stroke-linecap="round" fill="none"/>' +
      '<path d="M66 440 L104 400.6 L114 405.6 L124 397 L134 401.9 L144 393.3 L156 398.2 L168 389.6 L206 385.9 Q236 385.9 252 421.6" stroke="' + P.coral + '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="none"/>' +
      '<rect x="112" y="458" width="108" height="10" rx="5" fill="#E6E1F7"' + O + '/><rect x="128" y="450" width="30" height="9" rx="4" fill="' + P.sky + '"' + O + '/>' +
      // 창문
      '<rect x="336" y="36" width="236" height="170" rx="14" fill="#fff"' + O + '/><rect x="350" y="50" width="208" height="142" rx="6" fill="#C7E6FB"/>' +
      '<path d="M380 120 q0 -18 18 -18 q6 -14 22 -10 q14 -6 22 8 q16 0 16 14 q0 10 -10 10 h-58 q-10 0 -10 -4z" fill="#fff"/>' +
      '<path d="M454 50 V192 M350 121 H558" stroke="#fff" stroke-width="7"/>' +
      '<rect x="326" y="204" width="256" height="14" rx="6" fill="' + P.cream + '"' + O + '/>' +
      // 선반 두 칸
      '<path d="M346 344 L346 372 L370 344Z M556 344 L556 372 L532 344Z M412 494 L412 520 L434 494Z M556 494 L556 522 L532 494Z" fill="#E9B878"' + O + '/>' +
      '<rect x="330" y="330" width="244" height="14" rx="6" fill="#F4C98E"' + O + '/>' +
      '<rect x="330" y="480" width="244" height="14" rx="6" fill="#F4C98E"' + O + '/>' +
      // 책상
      '<rect x="44" y="590" width="160" height="124" rx="8" fill="#F7D7A6"' + O + '/>' +
      '<path d="M44 650 H204" stroke="' + OL + '" stroke-width="3.5"/><path d="M110 618 H138 M110 680 H138" stroke="' + OL + '" stroke-width="5" stroke-linecap="round"/>' +
      '<rect x="540" y="590" width="20" height="124" rx="6" fill="#E9B878"' + O + '/>' +
      '<rect x="16" y="568" width="568" height="24" rx="9" fill="#F4C98E"' + O + '/>';
  }

  window.TidyArt = { OL: OL, P: P, ART: ART, NAME: NAME, art: art, fit: fit, DEFS: DEFS, sortScene: sortScene, fillScene: fillScene, FILL_SLOTS: FILL_SLOTS };
})();
