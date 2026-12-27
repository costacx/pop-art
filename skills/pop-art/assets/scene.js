// scene.js: the example. A telephone rings, a robot answers, the page breaks into four, and it all ends with a bang.
import { run, ease, ramp, pop, beat } from './stage.js';
import { fill, black, shine, dots, stripes, ink, outline, tube, piece, rect, circle, spiky, sparkle, heart, balloon, rays, word, caption, at, panel, BLACK, YELLOW, RED, BLUE, SKY, PINK, CREAM, WHITE, NAVY, GREEN, ORANGE, PURPLE } from './pop.js';
const { sin, cos, PI, hypot, max, min, floor } = Math, END = 7.35, DUR = 10.4, PAGE = rect(-20, -20, 760, 1320);
const THEMES = [
  { skin: CREAM, shade: PINK, suit: RED, spot: WHITE, ear: RED, glass: NAVY, glow: SKY, glove: SKY, fold: BLUE, tel: RED, wink: YELLOW },
  { skin: YELLOW, shade: ORANGE, suit: PURPLE, spot: PINK, ear: PURPLE, glass: '#6a1030', glow: PINK, glove: PINK, fold: RED, tel: BLUE, wink: SKY },
  { skin: SKY, shade: BLUE, suit: YELLOW, spot: RED, ear: ORANGE, glass: '#3a1a5a', glow: PURPLE, glove: YELLOW, fold: ORANGE, tel: GREEN, wink: YELLOW },
  { skin: PINK, shade: RED, suit: GREEN, spot: YELLOW, ear: YELLOW, glass: '#0f4a3a', glow: GREEN, glove: ORANGE, fold: RED, tel: PURPLE, wink: WHITE },
];

// ---- the robot. (0, 0) is the middle of its head ----
const HANDSET = 'M232 -176Q330 -200 340 -120L346 100Q340 176 236 164Q206 150 212 110Q222 84 278 88L276 -104Q222 -96 210 -124Q204 -166 232 -176Z';
/** One eye in its place. mood: open, wow, wink, happy, shut */
function eye(x, mood, c, look = 0, mirror = 1) {
  at(x, 0, () => { if (mood === 'open' || mood === 'wow') { const k = mood === 'wow' ? 1.25 : 1, d = circle(0, -4, 34 * k, 40 * k); fill(d, WHITE); fill(circle(6 + look, 2, 21, 25), c.glow === PURPLE ? PINK : SKY); black(circle(8 + look, 2, 12, 15)); fill(circle(look, -8, 7), WHITE); outline(d, 7); if (mood === 'open') ink('M-38 -22Q0 -66 38 -20', 17, { ends: 0.4 }); for (const [x, y, u, v] of [[-34, -30, -54, -46], [-20, -44, -32, -66], [0, -50, -2, -74]]) ink(`M${x * k} ${y * k}L${u * k} ${v * k}`, 11, { ends: 0.1, fat: 0.1 }); }
    else { const d = mood === 'shut' ? 'M-38 4H38' : 'M-38 6Q0 -34 40 6'; ink(d, 30, { ends: 0.8 }); ink(d, 16, { ends: 0.8, color: c.wink }); } }, { sx: mirror });
}
function robot(t, c = THEMES[0], { eyes = ['open', 'open'], look = 0, tilt = 0, phone = 1, wave = 0, mouth = 'lips' } = {}) {
  piece('M-44 120H44V310H-44Z', c.skin, { dot: c.shade, size: 12, grow: () => 0.75, line: 10 }); for (const y of [170, 206, 242]) ink(`M-42 ${y}Q0 ${y + 16} 42 ${y}`, 8, { ends: 0.6 });
  const body = 'M-128 620Q-140 310 -60 280H60Q140 310 128 620Z'; fill(body, c.suit); dots(body, c.spot, { size: 34, grow: () => 0.3 }); black('M60 280Q140 310 128 620H78Q104 380 40 300Z'); outline(body, 10); piece('M-92 276Q0 330 92 276L60 346L0 316L-60 346Z', WHITE, { line: 8 });
  piece('M-118 340Q-250 390 -236 500Q-200 550 -124 530L-128 480Q-176 480 -180 460Q-170 410 -116 400Z', c.skin, { dot: c.shade, size: 12, grow: (x, y) => (y - 360) / 220 });
  at(0, 130, () => at(0, -130, () => {
    ink('M0 -140Q6 -180 -12 -216', 18, { ends: 0.95 }); at(0, -146, () => piece(circle(-14, -92, 27), YELLOW, { dot: RED, size: 9, grow: (x) => (x + 26) / 50 }), { r: 0.1 * sin(t * 7) });
    for (const s of [-1, 1]) { const d = rect(s * 196 - 30, -64, 60, 128, 24); fill(d, c.ear); black(rect(s * 196 + (s > 0 ? 18 : -30), -60, 12, 120, 6)); outline(d, 10); }
    piece(rect(-190, -146, 380, 300, 104), c.skin, { dot: c.shade, size: 13, grow: (x, y) => max((x + 20) / 230, (y - 30) / 130) * 0.62, line: 13 }); ink('M-150 -108Q-172 -84 -176 -40', 12); ink('M176 60Q164 118 110 136', 22);
    piece(rect(-142, -88, 284, 188, 62), c.glass, { dot: c.glow, size: 13, grow: (x, y) => (40 - y - x * 0.4) / 330, line: 10 }); shine('M-104 -74H-34L-92 84Q-130 72 -130 30Z');
    eye(-58, eyes[0], c, look); eye(62, eyes[1], c, look); for (const s of [-1, 1]) fill(circle(s * 112, 52, 17, 11), PINK);
    if (mouth === 'lips') { const d = 'M-34 56Q-14 38 0 48Q14 38 34 56Q0 90 -34 56Z'; fill(d, RED); dots(d, PINK, { size: 7, grow: (x, y) => (70 - y) / 40 }); outline(d, 6); ink('M-26 57Q0 66 26 57', 6); } else { const o = mouth === 'talk' ? 0.55 + 0.45 * (floor(t * 12) % 2) : 1; at(0, 62, () => { fill(circle(0, 0, 25, 24), RED); black(circle(0, 2, 16, 15)); fill(circle(0, 11, 10, 6), PINK); outline(circle(0, 0, 25, 24), 7); }, { sy: o }); }
  }), { r: tilt });
  if (phone > 0) at(300, 40, () => at(-300, -40, () => {
    let d = 'M'; for (let i = 0; i <= 170; i++) { const u = i / 170, x = 268 - 66 * u + 46 * sin(u * 3 + t * 2), y = 168 + 460 * u; d += `${i ? 'L' : ''}${(x + 17 * cos(u * 66)).toFixed(1)} ${(y + 12 * sin(u * 66)).toFixed(1)}`; } tube(d, 6, c.tel);
    piece('M112 330Q260 380 300 260L306 90L234 86L226 230Q210 280 100 284Z', c.skin, { dot: c.shade, size: 12, grow: (x) => (x - 210) / 120 }); fill(HANDSET, c.tel); ink('M262 -164Q314 -166 318 -110', 12, { color: WHITE }); black('M316 -60L340 -90L346 100Q340 176 250 166Q318 150 320 90Z'); outline(HANDSET, 11); hand(c);
  }), { r: tilt * 0.8 });
  else at(112, 316, () => { piece('M-14 -30Q110 20 150 -110L148 -200L84 -204L82 -110Q60 -50 -6 -44Z', c.skin, { dot: c.shade, size: 12, grow: (x) => (x - 50) / 130 }); at(118, -210, () => { const d = 'M-52 10Q-66 -30 -78 -52Q-74 -76 -52 -66L-38 -42L-46 -104Q-36 -126 -18 -108L-10 -52L-2 -118Q16 -134 28 -112L22 -50L42 -98Q62 -106 66 -84L50 -26Q50 10 34 22H-36Z'; piece(d, c.glove, { dot: c.fold, size: 11, grow: (x, y) => (y + 60) / 110, line: 10 }); piece(rect(-58, 4, 112, 34, 12), WHITE); }, { r: wave }); }, { r: wave * 0.5 });
}
/** Gloved fist around the handset */
function hand(c) { piece('M226 66Q206 -40 262 -48H352Q384 -42 372 -14Q392 0 374 22Q386 40 364 54Q366 78 334 78Z', c.glove, { dot: c.fold, size: 11, grow: (x, y) => (y + 20) / 110, line: 10 }); for (const [y, x] of [[-14, 372], [22, 374], [54, 364]]) ink(`M284 ${y - 2}Q330 ${y + 6} ${x} ${y}`, 9); ink('M236 40Q236 -10 262 -20', 10); piece(rect(218, 62, 118, 34, 12), WHITE); }

// ---- the telephone on the table. (0, 0) is the middle of the dial. up: 0 on the hook, 1 lifted ----
function telephone(t, ring, up, c = THEMES[0]) {
  const j = ring * (floor(t * 24) % 2 ? 1 : -1); at(0, 0, () => {
    const base = 'M-120 -110Q0 -140 120 -110Q190 60 214 150Q210 186 180 188H-180Q-210 186 -214 150Q-190 60 -120 -110Z'; fill(base, c.tel); dots(base, PINK, { size: 13, grow: (x, y) => (-x - 40 - y * 0.3) / 260 }); black('M120 -110Q190 60 214 150Q210 186 180 188H-180Q-206 187 -212 160Q60 190 150 130Q170 60 96 -116Z'); outline(base, 13); for (const s of [-1, 1]) piece(rect(s * 92 - 24, -158, 48, 56, 12), c.tel, { line: 10 });
    piece(circle(0, 30, 96), WHITE, { dot: SKY, size: 12, grow: (x, y) => (x + y) / 260, line: 11 }); at(0, 30, () => { for (let i = 0; i < 10; i++) { const a = i * 0.55 + 0.2; piece(circle(cos(a) * 68, sin(a) * 68, 14.5), BLACK === c.tel ? WHITE : NAVY, { line: 5 }); } piece(circle(0, 0, 34), YELLOW, { line: 8 }); black(heart(0, 1, 13)); }, { r: ring * 0.1 * sin(t * 30) });
    at(0, -186 - 460 * up, () => { const d = 'M-250 -10Q-264 -86 -176 -84Q0 -110 176 -84Q264 -86 250 -10Q244 40 190 38Q146 36 140 -14Q0 -32 -140 -14Q-146 36 -190 38Q-244 40 -250 -10Z'; fill(d, c.tel); ink('M-200 -58Q0 -92 150 -66', 13, { color: WHITE }); black('M250 -10Q244 40 190 38Q160 36 148 14Q214 16 226 -66Q256 -54 250 -10Z'); black('M-190 38Q-160 36 -148 14Q-200 20 -236 6Q-226 38 -190 38Z'); outline(d, 13); }, { r: up * -0.25 + j * 0.035 });
  }, { r: j * 0.03 });
}

const LOOKS = [[BLUE, CREAM, 20, 0.62, 0.18], [YELLOW, RED, 16, 0, 0.8], [CREAM, SKY, 14, 0.8, 0]], HOT = [[YELLOW, null], [RED, YELLOW, 18, 0.1, 0.5]], tick = (t, n = 6) => floor(t * n) / n, inOut = (t, a, b, d = 0.35) => pop(t, a, d) * (1 - ramp(t, b, 0.1));

function ringing(t) {
  const on = t < 0.62 || (t > 0.85 && t < 1.42), up = ease(ramp(t, 1.62, 0.3)); rays(360, 700, 20, [[PINK, null], [CREAM, PINK, 16, 0.7, 0]], { turn: 0.04 * beat(t, 0, 0.25) }); const table = 'M-20 910H740V1300H-20Z'; fill(table, BLUE); dots(table, NAVY, { size: 18, grow: (x, y) => (y - 880) / 420 }); ink('M-20 912H740', 14, { ends: 1 }); black('M150 940Q400 900 690 950Q560 1000 300 990Q170 980 150 940Z');
  at(360, 760, () => telephone(t, on ? 1 : 0, up), { s: 1.12 + 0.05 * (on ? floor(t * 12) % 2 : 0) }); for (const s of [-1, 1]) if (on) for (const [a, r] of [[0.3, 330], [0.62, 350], [0.94, 330]]) ink(`M${360 + s * cos(a) * r * 0.86} ${600 - sin(a) * r * 0.8}L${360 + s * cos(a) * (r + 60)} ${600 - sin(a) * (r + 80)}`, 16, { ends: 0.1, fat: 0.7 });
  if (t < 1.6) { word('RING!', 214, 300, 178, YELLOW, { tilt: -0.16 + (on ? 0.03 * (floor(t * 12) % 2) : 0), dot: RED, s: pop(t, 0.02, 0.25) }); word('RING!', 500, 446, 150, WHITE, { tilt: 0.12 - (on ? 0.03 * (floor(t * 12) % 2) : 0), dot: SKY, s: pop(t, 0.85, 0.25) }); }
  const k = ease(ramp(t, 1.3, 0.3)); if (k > 0) at(360 + 470 * (1 - k) + 6, 552 - 515 * up, () => { const c = THEMES[0]; piece('M84 -84L560 -330L620 -210L136 30Z', c.skin, { dot: c.shade, size: 12, grow: (x, y) => (y + 160) / 260 }); at(20, 10, () => at(-300, -16, () => hand(c)), { r: -2.04, s: 1.3 }); });
}
function hello(t) {
  const u = t - 1.95, b = beat(t, 1.95, 0.5), wink = t > 3.15 && t < 4.0; rays(330, 730, 18, b % 2 ? [LOOKS[1], LOOKS[2], LOOKS[0]] : LOOKS, { turn: 0.12 + 0.05 * b });
  at(330, 700 + 500 * (1 - pop(u, 0, 0.35)), () => robot(t, THEMES[0], { eyes: wink ? ['open', 'wink'] : t % 1.3 > 1.2 ? ['shut', 'shut'] : ['open', 'open'], look: t < 2.9 ? 6 : -2, tilt: 0.045 * sin(t * 5), mouth: t > 2.5 && t < 3.05 ? 'talk' : 'lips' }));
  const s = pop(u, 0.5, 0.3); if (s) at(330, 520, () => at(-330, -520, () => { const d = balloon(214, 346, 158, 84, 262, 474); piece(d, WHITE, { line: 10 }); word('HELLO?', 214, 380, 86, RED, { deep: [5, 6], edge: 6, tilt: -0.05 }); }), { s }); word('POP ART', 352, 206, 206, WHITE, { deep: [14, 18], dot: SKY, tilt: -0.03 + 0.012 * (b % 2), edge: 13, s: u < 0.2 ? 0 : 1 + 0.8 * (1 - ramp(u, 0.2, 0.17)) ** 2 });
  [[640, 380, 46], [598, 446, 22], [60, 560, 26], [496, 640, 34]].forEach(([x, y, s], i) => { const k = i === 3 ? inOut(t, 3.15, 3.7, 0.25) : 0.75 + 0.25 * sin(t * 9 + i * 2); if (k > 0.02) piece(sparkle(x, y, s * k), WHITE, { line: 7 }); });
}
function four(t) {
  const b = beat(t, 4.95, 0.25), M = [['wow', 'wow'], ['open', 'wink'], ['happy', 'happy'], ['open', 'open']], BG = [[SKY, WHITE], [RED, YELLOW], [YELLOW, PINK], [PURPLE, SKY]];
  if (t < 4.45) hello(t); else fill(PAGE, WHITE); [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(([i, j], n) => { const k = pop(t, 4.15 + n * 0.16, 0.22); if (!k) return; const x = 22 + i * 343, y = 22 + j * 623, m = (n + b) % 4; at(x + 166, y + 306, () => at(-x - 166, -y - 306, () => panel(rect(x, y, 333, 613), () => { const [p, d] = BG[(m + 1) % 4]; fill(rect(x, y, 333, 613), p); m % 2 ? stripes(rect(x, y, 333, 613), d, { size: 44, angle: 0.6 + n }) : dots(rect(x, y, 333, 613), d, { size: 30, grow: (X, Y) => 0.15 + 0.5 * (Y - y) / 613 }); at(x + 126, y + 276, () => robot(t + n * 0.3, THEMES[m], { eyes: M[(n + b) % 4], tilt: 0.06 * sin(t * 6 + n * 1.6), mouth: M[(n + b) % 4][0] === 'wow' ? 'talk' : 'lips' }), { s: 0.55 }); })), { s: k }); });
}
function closeUp(t) {
  const u = t - 5.75, c = THEMES[0], look = u < 0.35 ? -14 : 12; fill(PAGE, c.glass); dots(PAGE, c.glow, { size: 30, grow: (x, y) => (1000 - y - x * 0.4) / 1300 }); shine('M80 -20H260L60 1300H-160Z', 0.16);
  at(360, 640, () => { eye(-52, u > 0.62 ? 'wow' : 'open', c, look); eye(52, u > 0.62 ? 'wow' : 'open', c, look, -1); fill(circle(-84, 74, 22, 14), PINK); fill(circle(84, 74, 22, 14), PINK); }, { s: 3.5 + 0.3 * u, r: -0.04 }); caption('AND THEN…', 210, 130, 66, { tilt: -0.04, s: pop(u, 0.05, 0.2) }); if (u > 0.4) word('!', 590, 300, 260, YELLOW, { dot: RED, tilt: 0.12, s: pop(u, 0.4, 0.2) });
}
function pow(t) {
  const u = t - 6.55, k = pop(u, 0, 0.25), g = 1 + 3.4 * ease(ramp(u, 0.52, 0.28)) ** 2; if (u < 0.17) closeUp(t); else rays(360, 640, 24, HOT, { turn: 0.06 * beat(t, 6.55, 0.17) }); at(360, 640, () => { black(spiky(12, 16, 400, 470, 15, 0.68, 0.1)); piece(spiky(0, 0, 390, 460, 15, 0.68, 0.1), RED, { dot: ORANGE, size: 20, grow: (x, y) => 1 - hypot(x, y) / 420, line: 13 }); piece(spiky(0, 0, 285, 330, 13, 0.7, 0.3), YELLOW, { line: 11 }); }, { s: k * g, r: -0.05 + 0.03 * beat(t, 6.55, 0.17) }); if (g < 3) word('POW!', 352, 730, 262, WHITE, { tilt: -0.1, dot: SKY, deep: [18, 22], edge: 16, s: pop(u, 0.08, 0.25) * g });
}
function signature(t) {
  const u = t - END, b = beat(u, 0, 0.5); rays(360, 720, 18, [[YELLOW, null], [ORANGE, YELLOW, 16, 0.7, 0.1]], { turn: 0.05 * b, line: 5 }); const k = pop(u, 0.12, 0.3); if (k) at(360, 740, () => { black(spiky(12, 14, 330, 330, 18, 0.82, 0.1)); piece(spiky(0, 0, 322, 322, 18, 0.82, 0.1), SKY, { dot: WHITE, size: 22, grow: (x, y) => 0.7 - (y + 300) / 700, line: 12 }); }, { s: k, r: 0.04 * (b % 2) });
  const up = pop(u, 0.4, 0.35), floorY = rect(-20, 1010, 760, 300); if (up) panelClip(up, t, u); fill(floorY, RED); dots(floorY, WHITE, { size: 30, grow: () => 0.26 }); ink('M-20 1010H740', 14, { ends: 1 });
  caption('MADE BY', 360, 96, 56, { tilt: -0.03, paper: WHITE, s: pop(u, 0.25, 0.22) }); word('COSTACX', 352, 340, 190, WHITE, { dot: SKY, deep: [14, 17], tilt: -0.03, edge: 13, s: u < 0.7 ? 0 : 1 + 0.8 * (1 - ramp(u, 0.7, 0.17)) ** 2 }); caption('costacx.com', 360, 1160, 84, { paper: YELLOW, tilt: 0.015, s: pop(u, 1.45, 0.25) }); [[92, 520, 40], [640, 560, 34], [610, 470, 20]].forEach(([x, y, s], i) => { const q = pop(u, 1 + i * 0.12, 0.25) * (0.8 + 0.2 * sin(t * 9 + i * 2)); if (q > 0.02) piece(sparkle(x, y, s * q), WHITE, { line: 7 }); });
}
function panelClip(up, t, u) { at(330, 690 + 460 * (1 - up), () => robot(t, THEMES[0], { phone: 0, eyes: u > 1.9 && u < 2.5 ? ['open', 'wink'] : t % 1.4 > 1.3 ? ['shut', 'shut'] : ['happy', 'happy'], tilt: 0.05 * sin(t * 5), wave: 0.22 * sin(t * 10) }), { s: 0.72 }); }
const many = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const sounds = [...many(7, (i) => [0.02 + i * 0.085, 'bell', 0.35]), ...many(7, (i) => [0.86 + i * 0.085, 'bell', 0.35]), [1.32, 'whoosh', 0.5], [1.62, 'pop', 0.6], [1.95, 'thud', 0.8], [2.16, 'thud', 0.8], [2.45, 'pop', 0.7], [3.15, 'chime', 0.6], ...many(4, (i) => [4.15 + i * 0.16, 'thud', 0.6]), ...many(3, (i) => [4.95 + i * 0.25, 'blip', 0.6]), [5.75, 'whoosh', 0.7], [6.15, 'pop', 0.7], [6.55, 'thud', 1], [6.63, 'scratch', 0.6], [7.08, 'whoosh', 0.8], [END + 0.12, 'pop', 0.5], [END + 0.4, 'pop', 0.6], [END + 0.7, 'thud', 0.9], [END + 1.45, 'thud', 0.6], [END + 1.9, 'chime', 0.7]];   // [second, type, volume]
run({ dur: DUR, sounds, draw: (t) => t < 1.95 ? ringing(t) : t < 4.15 ? hello(t) : t < 5.75 ? four(t) : t < 6.55 ? closeUp(t) : t < END ? pow(t) : signature(t) });
