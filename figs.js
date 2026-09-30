/* ══════════════════════════════════════════════════════════════
   ITQ 한글 — 그림 모음 (보조04 · 2026-10-01)
   공용 그리기 도우미 links/fig.js 를 쓴다. index.html(배우기) · 수업 슬라이드가 함께 부른다.

   한 칸의 모양
     키: { cap:'캡션 한 줄', cards:['배우기 카드 제목'…], draw:function(){ … } }
       cards — index.html 의 LEARN 카드 제목(t)과 **똑같이**. 그 카드 본문 아래에 그림이 붙는다.
       슬라이드는 lesson.js 의 fig:'키' 로 부른다(figq:1 이면 정답 이름표를 ? 로 가린다).
     순서 = 카드 안에 나오는 순서.

   근거: 배우기 카드 본문 · 수업 슬라이드 요점 · 강의 슬라이드 7강(_작업/T7추출/*.pptx.txt) ·
         ITQ 한글 A형 공개 문제지. 표·차트의 숫자(라인별 생산량)는 모양을 보이려는 예시다(캡션에 적음).
   ══════════════════════════════════════════════════════════════ */
var FIGS = (function () {
  var F = window.FIG;
  if (!F) return {};
  var C = F.C;
  var t = F.t, box = F.box, line = F.line, arrow = F.arrow, callout = F.callout;

  /* 작은 도우미 */
  function pg(x, y, w, h) { return box(x, y, w, h, { fill: '#fff', c: C.line, w: 1.4, r: 3 }); }   /* 종이 한 장 */
  function tl(x1, x2, y, o) { o = o || {}; return line(x1, y, x2, y, { c: o.c || C.grayM, w: o.w || 5 }); } /* 글자 줄 */
  function lines(x1, x2, y0, n, gap, last) {
    var s = '';
    for (var i = 0; i < n; i++) s += tl(x1, i === n - 1 && last ? x1 + (x2 - x1) * last : x2, y0 + i * gap);
    return s;
  }
  function file(x, y, lab, o) { /* 파일 아이콘 (x,y = 왼쪽 위, 26×32) */
    o = o || {};
    return F.path('M' + x + ',' + y + ' H' + (x + 18) + ' L' + (x + 26) + ',' + (y + 8) + ' V' + (y + 32) + ' H' + x + ' Z',
      { fill: o.fill || '#fff', c: o.c || C.ink, w: 1.6, dash: o.dash }) +
      t(x + 13, y + 19, lab, { a: 'm', b: 1, size: 15, c: o.lc || C.ink, halo: false });
  }
  function cellT(x, y, w, h, s, o) { /* 표 칸 */
    o = o || {};
    return box(x, y, w, h, { fill: o.fill || '#fff', c: C.ink, w: 1, r: 0 }) +
      t(o.a === 'e' ? x + w - 6 : x + w / 2, y + h / 2, s, { a: o.a || 'm', size: o.size || 14, b: o.b, c: o.c, halo: false });
  }

  /* 라인별 생산량 표(예시) — table · chartRange 가 같이 쓴다 */
  var ROWS = [['1월', 120, 95, 80, 295], ['2월', 130, 110, 90, 330]];
  var AVG = ['평균', '125.00', '102.50', '85.00', '312.50'];

  return {

  /* ─────────── 시험 개요 ─────────── */
  pages: { cards: ['ITQ 한글은 이렇게 생겼습니다', '페이지 나누기 — 구역 나누기로 3쪽을 만든다'],
    cap: '문서 한 개 · 세 쪽 — 쪽마다 들어갈 문제가 정해져 있다',
    draw: function () {
      var s = '', X = [20, 176, 332], W = 128, Y = 42, H = 160;
      var P = [
        ['1쪽', '기능평가 I', '150점', [['1. 스타일', '50점', C.blueL], ['2. 표 · 차트', '100점', C.blueL]]],
        ['2쪽', '기능평가 II', '150점', [['3. 수식', '40점', C.blueL], ['4. 도형', '110점', C.blueL]]],
        ['3쪽', '문서작성 능력평가', '200점', [['문서작성', '200점', C.orangeL]]]];
      P.forEach(function (p, i) {
        var x = X[i];
        s += t(x + W / 2, 26, p[0], { a: 'm', b: 1, size: 17, c: C.blue });
        s += pg(x, Y, W, H);
        if (p[3].length === 2) {
          s += box(x + 10, Y + 12, W - 20, 62, { fill: p[3][0][2], c: C.blue, w: 1.2, label: p[3][0][0] + '\n' + p[3][0][1], size: 15 });
          s += box(x + 10, Y + 84, W - 20, 62, { fill: p[3][1][2], c: C.blue, w: 1.2, label: p[3][1][0] + '\n' + p[3][1][1], size: 15 });
        } else {
          s += box(x + 10, Y + 12, W - 20, 134, { fill: p[3][0][2], c: C.orange, w: 1.6, label: '문서작성\n능력평가\n200점', size: 16 });
        }
        s += t(x + W / 2, Y + H + 18, p[1], { a: 'm', size: 14, c: C.sub });
        if (i < 2) s += arrow(x + W + 4, Y + H / 2, x + W + 24, Y + H / 2, { c: C.green, w: 2.4 });
      });
      s += t(236, 250, '쪽 사이 ▶ =', { a: 'e', size: 15 }) +
        t(244, 250, '구역 나누기', { a: 's', size: 15, b: 1, c: C.green, ans: true }) +
        t(340, 250, 'Alt+Shift+Enter', { a: 's', size: 14, c: C.sub, ans: true });
      return F.svg(480, 270, s);
    } },

  time: { cards: ['ITQ 한글은 이렇게 생겼습니다'],
    cap: '막대 높이 = 배점 — 시간이 모자라면 배점이 큰 쪽부터',
    draw: function () {
      var s = t(16, 26, '문제별 배점 (합계 500점)', { b: 1, size: 17 });
      var B = [['1. 스타일', 50], ['2. 표·차트', 100], ['3. 수식', 40], ['4. 도형', 110], ['문서작성', 200]];
      var base = 210, k = 0.72;
      s += line(22, base, 462, base, { c: C.ink, w: 1.6 });
      B.forEach(function (b, i) {
        var cx = 60 + i * 90, h = b[1] * k, c = i === 4 ? C.orange : (i === 2 ? C.grayM : C.blue);
        s += box(cx - 28, base - h, 56, h, { fill: i === 4 ? C.orangeL : (i === 2 ? C.grayL : C.blueL), c: c, w: 1.6, r: 3 });
        s += t(cx, base - h - 12, b[1] + '점', { a: 'm', b: 1, size: 15, c: i === 4 ? C.orange : C.ink });
        s += t(cx, base + 17, b[0], { a: 'm', size: 14 });
      });
      s += t(240, 118, '시간은 가장 많이 든다', { a: 'm', size: 13, c: C.red, ans: true });
      s += t(240, 137, '→ 맨 나중에', { a: 'm', size: 14, c: C.red, b: 1, ans: true });
      s += '<g class="fig-ans">' + arrow(240, 148, 240, 160, { c: C.red, w: 1.6, head: 8 }) + '</g>';
      return F.svg(480, 240, s);
    } },

  /* ─────────── 유형 01 · 답안 준비 ─────────── */
  flow: { cards: ['수험자 유의사항 — 실격되는 세 가지', '온라인 답안 작성 절차와 공통 서식'],
    cap: '온라인 답안 작성 절차 — 전송되는 것은 마지막으로 저장한 파일',
    draw: function () {
      var s = '', L = ['수험자\n등록', '시험\n시작', '답안파일\n저장', '답안\n전송', '시험\n종료'];
      L.forEach(function (v, i) {
        var x = 16 + i * 92, hi = i === 2 ? 'o' : (i === 3 ? 'b' : '');
        s += box(x, 22, 74, 58, { fill: hi === 'o' ? C.orangeL : (hi === 'b' ? C.blueL : C.grayL),
          c: hi === 'o' ? C.orange : (hi === 'b' ? C.blue : C.line), w: hi ? 2 : 1.4, label: v, size: 15 });
        if (i < 4) s += arrow(x + 76, 51, x + 90, 51, { c: C.sub, w: 2, head: 9 });
      });
      s += t(16, 118, '마지막 5분에 고친 뒤 바로 전송하면?', { b: 1, size: 16 });
      s += line(34, 196, 452, 196, { c: C.line, w: 2 });
      /* 10:30 저장 */
      s += file(64, 142, 'A', { fill: C.orangeL, c: C.orange });
      s += line(77, 180, 77, 196, { c: C.line, w: 1.4 }) + t(77, 214, '저장', { a: 'm', size: 14, b: 1, ans: true });
      /* 고침 — 화면에만 */
      s += file(206, 142, 'B', { dash: '4 3', c: C.sub, lc: C.sub });
      s += line(219, 180, 219, 196, { c: C.line, w: 1.4 }) + t(219, 214, '고침 (화면에만)', { a: 'm', size: 14, c: C.sub, ans: true });
      /* 전송 */
      s += box(330, 148, 104, 30, { fill: C.blueL, c: C.blue, w: 1.6, label: '답안 전송', size: 15 });
      s += line(382, 180, 382, 196, { c: C.line, w: 1.4 });
      s += F.route([[400, 180], [400, 228], [48, 228], [48, 170]], { c: C.red, w: 1.6, head: 8 });
      s += t(240, 248, '간 것은 마지막 저장본 A', { a: 'm', size: 15, b: 1, c: C.red, ans: true });
      return F.svg(480, 262, s);
    } },

  margin: { cards: ['온라인 답안 작성 절차와 공통 서식'],
    cap: '편집 용지 — A4 세로, 여백 값은 매 회차 같다 (비율은 알아보기 쉽게 키움)',
    draw: function () {
      var s = '', x = 170, y = 22, w = 150, h = 226;
      s += box(x, y, w, h, { fill: '#fff', c: C.ink, w: 1.8, r: 2 });
      /* 여백 띠 (회색) */
      s += box(x, y, w, 18, { fill: C.grayL, c: 'none', r: 0 }) + box(x, y + h - 18, w, 18, { fill: C.grayL, c: 'none', r: 0 });
      s += box(x, y, 20, h, { fill: C.grayL, c: 'none', r: 0 }) + box(x + w - 20, y, 20, h, { fill: C.grayL, c: 'none', r: 0 });
      /* 머리말 · 꼬리말 칸 */
      s += box(x + 20, y + 18, w - 40, 18, { fill: C.blueL, c: C.blue, w: 1, r: 0 });
      s += box(x + 20, y + h - 36, w - 40, 18, { fill: C.blueL, c: C.blue, w: 1, r: 0 });
      s += box(x, y, w, h, { fill: 'none', c: C.ink, w: 1.8, r: 2 });
      s += lines(x + 28, x + w - 28, y + 52, 10, 14, 0.6);
      /* 이름표 — 왼쪽 */
      s += callout(x + 60, y + 9, 150, 22, '위쪽 10mm', { a: 'e' });
      s += callout(x + 30, y + 27, 150, 56, '머리말 10mm', { a: 'e', c: C.blue });
      s += callout(x + 10, y + 120, 150, 135, '왼쪽 11mm', { a: 'e' });
      s += callout(x + 30, y + h - 27, 150, 214, '꼬리말 10mm', { a: 'e', c: C.blue });
      s += callout(x + 60, y + h - 9, 150, 248, '아래쪽 10mm', { a: 'e' });
      /* 오른쪽 */
      s += callout(x + w - 10, y + 120, 340, 135, '오른쪽 11mm', { a: 's' });
      s += t(340, 50, 'A4 210×297mm', { size: 15, b: 1 }) + t(340, 71, '세로 · 제본 0mm', { size: 14, c: C.sub });
      s += t(240, 276, '기본 글꼴 : 함초롬바탕 10pt · 줄간격 160% · 양쪽정렬', { a: 'm', size: 14 });
      return F.svg(480, 294, s);
    } },

  section: { cards: ['페이지 나누기 — 구역 나누기로 3쪽을 만든다'],
    cap: 'Enter 로 밀어 넘긴 쪽은 앞이 한 줄만 늘어도 어긋난다 — 구역을 나눈다',
    draw: function () {
      var s = F.line(240, 16, 240, 236, { c: C.grayM, w: 1.4, dash: '6 5' });
      /* 왼쪽 — Enter */
      s += t(122, 28, 'Enter 여러 번 ✗', { a: 'm', b: 1, size: 16, c: C.red });
      s += pg(20, 44, 96, 130) + pg(128, 44, 96, 130);
      s += t(28, 60, '1.', { size: 13, b: 1, halo: false }) + lines(28, 108, 76, 3, 12, 0.7);
      for (var i = 0; i < 4; i++) s += t(30, 118 + i * 13, '↵', { size: 13, c: C.sub, halo: false });
      s += t(28, 170, '2.', { size: 13, b: 1, halo: false });
      s += t(136, 90, '3.', { size: 13, b: 1, c: C.red, halo: false }) + lines(136, 216, 104, 3, 12, 0.6);
      s += arrow(160, 60, 160, 82, { c: C.red, w: 1.6, head: 8 });
      s += t(122, 196, '앞이 한 줄 늘면', { a: 'm', size: 14, c: C.red });
      s += t(122, 216, '뒤 쪽이 통째로 밀린다', { a: 'm', size: 14, c: C.red });
      /* 오른쪽 — 구역 나누기 */
      s += t(358, 28, '구역 나누기 ✓', { a: 'm', b: 1, size: 16, c: C.green });
      s += pg(256, 44, 96, 130) + pg(364, 44, 96, 130);
      s += t(264, 60, '1.', { size: 13, b: 1, halo: false }) + lines(264, 344, 76, 3, 12, 0.7) +
        t(264, 124, '2.', { size: 13, b: 1, halo: false }) + lines(264, 344, 140, 2, 12, 0.5);
      s += line(260, 166, 348, 166, { c: C.green, w: 2, dash: '5 3' });
      s += t(372, 60, '3.', { size: 13, b: 1, halo: false }) + lines(372, 452, 76, 3, 12, 0.6);
      s += box(386, 150, 62, 18, { fill: C.greenL, c: C.green, w: 1, r: 3, label: '쪽 서식', size: 13 });
      s += t(358, 196, 'Alt+Shift+Enter', { a: 'm', size: 14, b: 1, c: C.green });
      s += t(358, 216, '쪽마다 서식이 따로 논다', { a: 'm', size: 14, c: C.green });
      return F.svg(480, 234, s);
    } },

  /* ─────────── 유형 02 · 스타일 ─────────── */
  style: { cards: ['1번 문제 — 스타일 지정 (50점)'],
    cap: '스타일 — 영문 · 한글 두 단락, 간격은 Enter 가 아니라 문단 아래 간격',
    draw: function () {
      var s = '', L0 = 26, L1 = 66, R = 372;
      s += t(L0, 36, '1.', { b: 1, size: 16 });
      s += box(L1 - 6, 54, R - L1 + 12, 132, { fill: 'rgba(37,99,235,.08)', c: C.blue, w: 1.2, r: 4, dash: '5 3' });
      s += t(L1, 66, '영문 단락 — 영문 글꼴', { size: 14, c: C.blue, b: 1 });
      s += lines(L1, R, 86, 3, 14, 0.62);
      s += t(L1, 140, '한글 단락 — 한글 글꼴', { size: 14, c: C.blue, b: 1 });
      s += lines(L1, R, 160, 2, 14, 0.5);
      /* 문단 아래 간격 */
      s += F.path('M' + (R + 10) + ',118 h8 v14 h-8', { c: C.orange, w: 1.8 });
      s += t(R + 24, 116, '문단 아래', { size: 13, c: C.orange, b: 1, ans: true });
      s += t(R + 24, 134, '간격 10pt', { size: 13, c: C.orange, b: 1, ans: true });
      /* 왼쪽 여백 */
      s += line(L1, 190, L1, 204, { c: C.ink, w: 1 }) + line(L0, 190, L0, 204, { c: C.ink, w: 1 });
      s += arrow(L0 + 2, 200, L1 - 2, 200, { c: C.ink, w: 1, head: 7, both: true });
      s += t(L1 + 8, 201, '왼쪽 여백 15pt (예)', { size: 14 });
      s += t(L1 + 186, 201, '블록에 「1.」은 빼기', { size: 14, c: C.blue });
      s += t(L0, 232, '✗ Enter 두 번으로 띄우기   ✗ 영문 글꼴을 그대로 두기', { size: 14, c: C.red, b: 1, ans: true });
      return F.svg(480, 252, s);
    } },

  /* ─────────── 유형 03 · 표 ─────────── */
  table: { cards: ['2번 문제 — 표 작성'],
    cap: '표 + 캡션이 한 묶음 — 정렬 · 셀 배경 · 이중 실선 · 블록 계산 (숫자는 예시)',
    draw: function () {
      var s = '', x0 = 24, y0 = 58, cw = [84, 80, 80, 80, 88], rh = 30, X = [x0];
      cw.forEach(function (w, i) { X.push(X[i] + w); });
      var right = X[5];
      s += t(right, 38, '라인별 생산 현황(단위 : 개)', { a: 'e', size: 14 });
      s += callout(right - 196, 38, 60, 30, '캡션', { a: 'e', c: C.purple, tc: C.purple, b: 1 });
      var head = ['', '1라인', '2라인', '3라인', '합계'];
      head.forEach(function (h, i) { s += cellT(X[i], y0, cw[i], rh, h, { fill: C.yellowL, b: 1 }); });
      s += line(X[0], y0, X[1], y0 + rh, { c: C.ink, w: 1 });
      ROWS.concat([AVG]).forEach(function (r, j) {
        var y = y0 + rh * (j + 1);
        r.forEach(function (v, i) {
          var sum = j === 0 && i === 4;
          s += cellT(X[i], y, cw[i], rh, sum ? '' : String(v), { a: i ? 'e' : 'm', fill: i ? '#fff' : C.yellowL, c: sum ? C.orange : null });
        });
      });
      /* 이중 실선 (바깥 · 첫 행 · 첫 열) */
      var bw = right - x0, bh = rh * 4;
      s += box(x0 - 3, y0 - 3, bw + 6, bh + 6, { fill: 'none', c: C.ink, w: 1.2, r: 0 });
      s += line(x0, y0 + rh + 3, right, y0 + rh + 3, { c: C.ink, w: 1 }) + line(X[1] + 3, y0, X[1] + 3, y0 + bh, { c: C.ink, w: 1 });
      /* 블록 합계 */
      s += box(X[1] + 2, y0 + rh + 4, right - X[1] - 4, rh - 8, { fill: 'none', c: C.blue, w: 2, r: 3, dash: '5 3' });
      s += t(right - 44, y0 + rh * 1.5, '?', { a: 'm', size: 16, b: 1, c: C.orange, halo: false });
      s += callout(right - 20, y0 + rh + 22, 460, 224, '블록 합계 Ctrl+Shift+S', { a: 'e', c: C.blue, tc: C.blue, b: 1, size: 14 });
      s += callout(x0 + 42, y0 + rh * 3.5, 30, 224, '문자 → 가운데', { a: 's', size: 14 });
      s += callout(X[2] - 8, y0 + rh * 3.5 + 8, 160, 224, '숫자 → 오른쪽', { a: 's', size: 14 });
      s += t(24, 280, '셀 배경 · 테두리(이중 실선 · 대각선)는 ≪출력형태≫와 같이', { size: 14, c: C.sub });
      return F.svg(480, 296, s);
    } },

  /* ─────────── 유형 04 · 차트 ─────────── */
  chartRange: { cards: ['2번 문제 — 차트 작성'],
    cap: '차트는 표에서 지시된 칸만 잡아 만든다 — 합계 · 평균이 섞이면 계열이 달라진다',
    draw: function () {
      var s = '', x0 = 14, y0 = 46, cw = [44, 44, 44, 44, 46], rh = 26, X = [x0];
      cw.forEach(function (w, i) { X.push(X[i] + w); });
      ['', '1라인', '2라인', '3라인', '합계'].forEach(function (h, i) { s += cellT(X[i], y0, cw[i], rh, h, { size: 13, b: 1 }); });
      ROWS.concat([AVG]).forEach(function (r, j) {
        r.forEach(function (v, i) {
          var out = i === 4 || j === 2, lab = String(v);
          if (j === 2 && i) lab = lab.replace('.00', '').replace('.50', '.5');
          s += cellT(X[i], y0 + rh * (j + 1), cw[i], rh, lab, { size: 13, a: i ? 'e' : 'm', fill: out ? C.grayL : '#fff', c: out ? C.sub : null });
        });
      });
      s += box(x0 - 2, y0 - 2, X[4] - x0 + 4, rh * 3 + 4, { fill: 'none', c: C.blue, w: 2.4, r: 3 });
      s += t(x0, 30, '지시된 칸만 블록', { size: 15, b: 1, c: C.blue, ans: true });
      s += t(X[5], 168, '합계 · 평균 ✗', { a: 'e', size: 14, b: 1, c: C.red, ans: true });
      s += arrow(240, 96, 272, 96, { c: C.ink, w: 2.2 });
      /* 차트 */
      var ox = 300, oy = 176, top = 50;
      s += line(ox, oy, 466, oy, { c: C.ink, w: 1.6 }) + line(ox, oy, ox, top, { c: C.ink, w: 1.6 });
      ROWS[0].slice(1, 4).forEach(function (v, i) {
        var cx = ox + 30 + i * 52, v2 = ROWS[1][i + 1];
        s += box(cx - 16, oy - v * 0.9, 16, v * 0.9, { fill: C.blue, c: C.blue, w: 1, r: 0 });
        s += box(cx, oy - v2 * 0.9, 16, v2 * 0.9, { fill: C.orange, c: C.orange, w: 1, r: 0 });
        s += t(cx, oy + 15, (i + 1) + '라인', { a: 'm', size: 13 });
      });
      s += box(410, 44, 12, 12, { fill: C.blue, c: C.blue, r: 0, w: 1 }) + t(428, 51, '1월', { size: 13 });
      s += box(410, 64, 12, 12, { fill: C.orange, c: C.orange, r: 0, w: 1 }) + t(428, 71, '2월', { size: 13 });
      s += t(240, 216, '블록 → [표 디자인] → 차트 만들기', { a: 'm', size: 14 });
      s += t(240, 238, '→ 글자처럼 취급 → 종류 변경 → 축/칸 전환', { a: 'm', size: 14, ans: true });
      return F.svg(480, 256, s);
    } },

  chartparts: { cards: ['2번 문제 — 차트 작성'],
    cap: '차트 구성 — 제목은 따로, 제목 이외의 글꼴(범례 · 축)은 문제에 적힌 값으로',
    draw: function () {
      var s = '';
      s += box(12, 14, 318, 236, { fill: '#fff', c: C.line, w: 1.4, r: 4 });
      s += box(64, 30, 200, 32, { fill: C.grayM, c: 'none', r: 2 });
      s += box(58, 24, 200, 32, { fill: '#fff', c: C.ink, w: 1.6, r: 2, label: '라인별 생산 현황', size: 15 });
      var ox = 58, oy = 196, top = 80;
      s += line(ox, oy, 236, oy, { c: C.ink, w: 1.6 }) + line(ox, oy, ox, top, { c: C.ink, w: 1.6 });
      [0, 50, 100].forEach(function (v) { s += t(ox - 6, oy - v, String(v), { a: 'e', size: 13, halo: false }); });
      ROWS[0].slice(1, 4).forEach(function (v, i) {
        var cx = ox + 32 + i * 56, v2 = ROWS[1][i + 1];
        s += box(cx - 16, oy - v * 0.85, 16, v * 0.85, { fill: C.blue, c: C.blue, w: 1, r: 0 });
        s += box(cx, oy - v2 * 0.85, 16, v2 * 0.85, { fill: C.orange, c: C.orange, w: 1, r: 0 });
        s += t(cx, oy + 14, (i + 1) + '라인', { a: 'm', size: 13 });
      });
      s += t(146, 232, '(단위 : 개)', { a: 'm', size: 13 });
      s += box(248, 96, 70, 52, { fill: '#fff', c: C.ink, w: 1.2, r: 0 });
      s += box(256, 106, 11, 11, { fill: C.blue, c: C.blue, r: 0, w: 1 }) + t(273, 112, '1월', { size: 13, halo: false });
      s += box(256, 128, 11, 11, { fill: C.orange, c: C.orange, r: 0, w: 1 }) + t(273, 134, '2월', { size: 13, halo: false });
      /* 이름표 */
      s += callout(258, 40, 344, 40, '차트 제목', { a: 's', b: 1, tc: C.ink });
      s += t(344, 60, '채우기 · 테두리', { size: 13, c: C.sub }) + t(344, 76, '· 그림자', { size: 13, c: C.sub });
      s += callout(318, 122, 344, 122, '범례', { a: 's', b: 1, tc: C.orange, c: C.orange, ans: true });
      s += t(344, 142, '테두리 검정', { size: 13, c: C.sub });
      s += callout(224, 210, 344, 196, '축 이름표', { a: 's', b: 1, tc: C.orange, c: C.orange });
      s += callout(176, 232, 344, 232, '축 제목', { a: 's', b: 1, tc: C.orange, c: C.orange });
      s += t(240, 272, '주황 글자 = 제목 이외 글꼴 (예 : 굴림 보통 10pt)', { a: 'm', size: 14, b: 1, c: C.orange, ans: true });
      return F.svg(480, 290, s);
    } },

  /* ─────────── 유형 05 · 수식 ─────────── */
  eq: { cards: ['3번 문제 — 수식 입력 (40점)'],
    cap: '수식 편집기 — 칸은 Tab 으로 옮기고, 넣기(↵)로 문서에 넣는다 (식은 예시)',
    draw: function () {
      var s = t(16, 28, '분수 · 위첨자는 칸으로 되어 있다', { b: 1, size: 16 });
      s += t(40, 110, 'y =', { size: 22, b: 1 });
      s += box(96, 52, 88, 42, { fill: C.blueL, c: C.blue, w: 1.6, r: 4, dash: '5 3', label: 'b + 1', size: 18 });
      s += line(90, 108, 190, 108, { c: C.ink, w: 2.2 });
      s += box(96, 120, 88, 42, { fill: C.blueL, c: C.blue, w: 1.6, r: 4, dash: '5 3', label: '2a', size: 18 });
      s += F.route([[188, 73], [210, 73], [210, 141], [190, 141]], { c: C.orange, w: 1.8, head: 8 });
      s += t(216, 100, 'Tab', { size: 15, b: 1, c: C.orange, ans: true });
      s += F.route([[160, 164], [160, 182], [236, 182], [236, 112]], { c: C.orange, w: 1.8, head: 8 });
      s += t(244, 150, 'Tab', { size: 15, b: 1, c: C.orange, ans: true }) + t(244, 168, '→ 분수 밖', { size: 13, c: C.sub });
      /* 위첨자 */
      s += t(330, 116, 'x', { size: 26, b: 1, a: 'm' });
      s += box(342, 70, 30, 30, { fill: C.blueL, c: C.blue, w: 1.6, r: 4, dash: '5 3', label: '2', size: 16 });
      s += arrow(376, 85, 408, 110, { c: C.orange, w: 1.8, head: 8 });
      s += t(412, 116, 'Tab', { size: 15, b: 1, c: C.orange, ans: true });
      s += t(384, 150, '위첨자도 Tab 으로 나온다', { a: 'm', size: 13, c: C.sub });
      /* 넣기 */
      s += box(26, 206, 96, 34, { fill: C.blue, c: C.blue, r: 6, label: '넣기 ↵', size: 16, lc: '#fff' });
      s += t(134, 216, '누르지 않고 닫으면 문서에 안 들어간다', { size: 14, c: C.red });
      s += t(134, 236, '고칠 때 → 완성된 수식을 더블클릭', { size: 14 });
      return F.svg(480, 258, s);
    } },

  /* ─────────── 유형 06 · 도형 ─────────── */
  shape: { cards: ['4번 문제 — 그리기 도구로 문서 작성 (110점)'],
    cap: '4번 문제 한 장 — 배경 도형 위에 제목 글상자 · 목차 · 글맵시 · 그림을 얹는다',
    draw: function () {
      var s = '';
      s += box(16, 56, 300, 222, { fill: C.blueL, c: C.blue, w: 1.6, r: 2 });
      s += t(30, 268, '배경 도형', { size: 13, c: C.blue, b: 1 });
      s += box(36, 34, 260, 40, { fill: C.redL, c: C.red, w: 1.6, r: 20, label: '제목 글상자', size: 16 });
      [0, 1, 2].forEach(function (i) {
        var y = 96 + i * 52;
        s += box(32, y, 30, 36, { fill: C.orangeL, c: C.orange, w: 1.4, r: 15 });
        s += box(36, y + 6, 22, 24, { fill: '#fff', c: C.orange, w: 1, r: 2, label: String(i + 1), size: 14 });
        s += box(70, y, 150, 36, { fill: 'none', c: C.ink, w: 1.4, r: 3, dash: '5 3', label: '목차 글상자', size: 14, b: 0 });
      });
      s += box(232, 96, 72, 66, { fill: C.purpleL, c: C.purple, w: 1.4, r: 4, label: '글맵시', size: 15 });
      s += box(232, 176, 72, 66, { fill: C.grayL, c: C.ink, w: 1.4, r: 2, label: '그림', size: 15 });
      /* 오른쪽 메모 */
      s += t(330, 64, '크기는 숫자로', { size: 15, b: 1, ans: true });
      s += t(330, 84, '[개체 속성] → [기본]', { size: 13, c: C.sub, ans: true });
      s += t(330, 102, '+ 크기 고정 체크', { size: 13, c: C.sub, ans: true });
      s += t(330, 140, '면색은 서로 다르게', { size: 15, b: 1, ans: true });
      s += t(330, 160, '(색 없음 제외)', { size: 13, c: C.sub, ans: true });
      s += callout(304, 210, 330, 204, '그림 → 하이퍼링크', { a: 's', b: 1, size: 14 });
      s += t(330, 224, '3쪽 제목 책갈피로', { size: 13, c: C.sub });
      s += t(330, 262, '묶기(그룹) = 0점', { size: 16, b: 1, c: C.red });
      return F.svg(480, 292, s);
    } },

  /* ─────────── 유형 07 · 문서작성 ─────────── */
  doc3: { cards: ['문서작성 능력평가 (200점) — 들어가는 기능'],
    cap: '문서작성 능력평가 한 장 — 기능마다 들어가는 자리 (모양은 예시)',
    draw: function () {
      var s = '', x = 160, w = 170, R = x + w - 10, L = x + 10;
      s += pg(x, 12, w, 404);
      /* 머리말 · 제목 · 덧말 */
      s += tl(R - 64, R, 28, { w: 4 });
      s += tl(x + 66, x + 104, 48, { w: 3, c: C.sub });
      s += tl(x + 38, x + 132, 64, { w: 8, c: C.ink });
      /* 본문 + 첫 글자 장식 + 각주 번호 */
      s += box(L, 82, 28, 28, { fill: C.yellowL, c: C.orange, w: 1.2, r: 2, label: '가', size: 16 });
      s += tl(L + 34, R, 88) + tl(L + 34, R, 102) + tl(L, R, 118) + tl(L, R - 50, 132);
      s += t(R - 42, 132, '①', { size: 13, c: C.orange, b: 1, halo: false });
      /* 그림 */
      s += box(R - 62, 146, 62, 50, { fill: C.grayL, c: C.ink, w: 1.2, r: 2 });
      s += tl(L, R - 70, 152) + tl(L, R - 70, 166) + tl(L, R - 70, 180) + tl(L, R - 90, 194);
      /* 문단 번호 */
      s += t(L, 222, '1.', { size: 13, b: 1, halo: false }) + tl(L + 18, R, 222);
      s += t(L + 16, 240, '가.', { size: 13, halo: false }) + tl(L + 38, R, 240);
      s += t(L + 16, 258, '나.', { size: 13, halo: false }) + tl(L + 38, R - 30, 258);
      /* 표 */
      var ty = 280;
      for (var r = 0; r < 3; r++) for (var c = 0; c < 4; c++)
        s += box(L + 4 + c * 36, ty + r * 16, 36, 16, { fill: r === 0 ? C.yellowL : '#fff', c: C.ink, w: 0.8, r: 0 });
      /* 기관명 */
      s += tl(R - 80, R, 346, { w: 8, c: C.ink });
      /* 각주 */
      s += line(L, 366, L + 50, 366, { c: C.ink, w: 1 });
      s += t(L, 382, '①', { size: 13, c: C.orange, b: 1, halo: false }) + tl(L + 18, R - 20, 382, { w: 4 });
      /* 쪽 번호 */
      s += t(R, 402, '⑥', { size: 14, a: 'e', b: 1, c: C.blue, halo: false });
      /* 이름표 — 왼쪽 */
      function lab(px, py, tx, ty, a, big, small, ans) {
        return callout(px, py, tx, ty, big, { a: a, b: 1, size: 15 }) +
          t(tx + (a === 'e' ? -6 : 6), ty + 18, small, { size: 13, c: C.sub, a: a, ans: ans });
      }
      s += lab(x + 38, 64, 146, 56, 'e', '제목 · 덧말', '18pt · 책갈피', true);
      s += lab(L + 2, 100, 146, 104, 'e', '첫 글자 장식', '2줄 · 면색 노랑');
      s += lab(L + 2, 240, 146, 226, 'e', '문단 번호', '1수준 · 2수준');
      s += lab(L + 4, 300, 146, 292, 'e', '표', '셀 배경 그라데이션');
      s += lab(L + 2, 382, 146, 364, 'e', '각주 ①②③', '구분선 5cm');
      /* 오른쪽 */
      s += lab(R, 28, 342, 24, 's', '머리말', '10pt · 오른쪽');
      s += lab(R, 170, 342, 164, 's', '그림', '자르기 · 크기 고정');
      s += lab(R, 346, 342, 320, 's', '기관명', '24pt · 진하게');
      s += lab(R - 12, 402, 342, 380, 's', '쪽 번호', '시작 번호 지정');
      return F.svg(480, 430, s);
    } },

  link: { cards: ['문서작성에서 점수를 잃는 자리'],
    cap: '2쪽 그림의 하이퍼링크는 3쪽 제목의 책갈피로 간다 — 둘이 이어져 있다',
    draw: function () {
      var s = '';
      s += t(90, 26, '2쪽 (4번 문제)', { a: 'm', b: 1, size: 15 });
      s += pg(24, 40, 132, 170);
      s += box(40, 60, 100, 118, { fill: C.blueL, c: C.blue, w: 1, r: 2 });
      s += box(70, 120, 60, 46, { fill: C.grayL, c: C.ink, w: 1.4, r: 2, label: '그림', size: 14 });
      s += t(390, 26, '3쪽 (문서작성)', { a: 'm', b: 1, size: 15 });
      s += pg(324, 40, 132, 170);
      s += tl(348, 432, 66, { w: 8, c: C.ink });
      s += lines(338, 442, 92, 6, 16, 0.6);
      /* 책갈피 깃발 */
      s += F.path('M346,50 v28 l7,-6 l7,6 v-28 z', { fill: C.orange, c: C.orange, w: 1 });
      s += F.path('M132,122 C200,40 280,40 340,62', { c: C.green, w: 2.4 });
      s += F.poly([[340, 62], [327, 62], [334, 52]], { close: 1, fill: C.green, c: C.green, w: 1 });
      s += t(240, 64, '하이퍼링크 Ctrl+K, H', { a: 'm', size: 14, b: 1, c: C.green });
      s += t(240, 126, '제목에', { a: 'm', size: 14, c: C.orange });
      s += t(240, 146, '책갈피', { a: 'm', size: 16, b: 1, c: C.orange, ans: true });
      s += t(240, 166, 'Ctrl+K, B', { a: 'm', size: 14, c: C.orange });
      s += t(240, 236, '책갈피를 안 걸면 하이퍼링크도 함께 0점', { a: 'm', size: 15, b: 1, c: C.red, ans: true });
      return F.svg(480, 254, s);
    } }

  };
})();
