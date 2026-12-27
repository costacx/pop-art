// pop.js: flat colour, dot screens and a loaded ink brush. Two printing plates: C for the colours, K for the black. Units: a 720 x 1280 page.
const { sin, cos, PI, max, min, floor, ceil, hypot, sqrt } = Math; let C = null, K = null, S = 1, spare = null;
export const use = (color, ink, scale) => { C = color; K = ink; S = scale; };
export const BLACK = '#14110f', YELLOW = '#ffd800', RED = '#e8202a', BLUE = '#1c6fc4', SKY = '#38b6e8', PINK = '#ff6fa3', CREAM = '#fff3d6', WHITE = '#fffdf4', NAVY = '#1d2a78', GREEN = '#2fae5a', ORANGE = '#ff8a1f', PURPLE = '#7a3fb0';
const P = (d) => typeof d === 'string' ? new Path2D(d) : d, svg = document.createElementNS('http://www.w3.org/2000/svg', 'path'), rub = (fn) => { K.save(); K.globalCompositeOperation = 'destination-out'; fn(); K.restore(); };

// ---- paint and ink. Shapes are SVG paths ----
/** Flat colour. It covers the ink that was there */
export function fill(d, color) { const p = P(d); C.fillStyle = color; C.fill(p); rub(() => K.fill(p)); }
/** Solid black: shadows, hair, the dark side of things */
export function black(d) { K.fillStyle = BLACK; K.fill(P(d)); }
/** Light that is laid over the colour, such as the shine of a glass */
export function shine(d, alpha = 0.25, color = WHITE) { C.save(); C.globalAlpha = alpha; C.fillStyle = color; C.fill(P(d)); C.restore(); }
/** Dot screen inside a shape. grow(x, y): 0 to 1, size of the dots at each point; more than 0.8 and they melt together */
export function dots(d, color, { size = 14, angle = PI / 4, grow = () => 0.5, on = C, shape = null } = {}) {
  on.save(); if (d) on.clip(P(d)); on.fillStyle = color; const m = on.getTransform().inverse(), W = on.canvas.width, H = on.canvas.height, c = cos(angle), s = sin(angle), q = [[0, 0], [W, 0], [0, H], [W, H]].map(([x, y]) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]).map(([x, y]) => [(x * c + y * s) / size, (-x * s + y * c) / size, x, y]);
  const lo = (k) => floor(min(...q.map((v) => v[k]))) - 1, hi = (k) => ceil(max(...q.map((v) => v[k]))) + 1, x0 = lo(2), x1 = hi(2), y0 = lo(3), y1 = hi(3); on.beginPath();
  for (let i = lo(0); i <= hi(0); i++) for (let j = lo(1); j <= hi(1); j++) { const x = (i * c - j * s) * size, y = (i * s + j * c) * size; if (x < x0 - size || x > x1 + size || y < y0 - size || y > y1 + size) continue; const r = size * 0.72 * sqrt(max(0, min(1, grow(x, y)))); if (r < size * 0.05) continue; on.moveTo(x + r, y); on.arc(x, y, r, 0, 7); } on.fill(); on.restore();
}
/** Parallel stripes inside a shape */
export function stripes(d, color, { size = 16, angle = 0.6, fat = 0.5 } = {}) { C.save(); C.clip(P(d)); C.rotate(angle); C.fillStyle = color; for (let i = -140; i < 140; i++) C.fillRect(-2200, i * size, 4400, size * fat); C.restore(); }
/** Ink line that swells and thins, like a brush. ends: width at the ends, 0 to 1. fat: where it is thickest, 0 to 1 */
export function ink(d, w = 9, { ends = 0.25, fat = 0.5, color = null } = {}) {
  if (d.lastIndexOf('M') > 0) return d.split(/(?=M)/).forEach((s) => ink(s, w, { ends, fat, color })); svg.setAttribute('d', d); const T = svg.getTotalLength(), n = max(6, floor(T / 6)), A = [], B = [], shape = new Path2D();
  for (let i = 0; i <= n; i++) { const u = i / n, p = svg.getPointAtLength(u * T), a = svg.getPointAtLength(max(0, u * T - 1)), b = svg.getPointAtLength(min(T, u * T + 1)), L = hypot(b.x - a.x, b.y - a.y) || 1, v = u < fat ? u / max(fat, 0.01) : (1 - u) / max(1 - fat, 0.01), k = w / 2 * (ends + (1 - ends) * sin(v * PI / 2)); A.push([p.x - (b.y - a.y) / L * k, p.y + (b.x - a.x) / L * k, p, k]); B.unshift([p.x + (b.y - a.y) / L * k, p.y - (b.x - a.x) / L * k]); }
  [...A, ...B].forEach((p) => shape.lineTo(p[0], p[1])); shape.closePath(); if (ends > 0.5) for (const [, , p, k] of [A[0], A[n]]) { shape.moveTo(p.x + k, p.y); shape.arc(p.x, p.y, k, 0, 7); } color ? fill(shape, color) : black(shape);
}
/** Even black line all around a shape */
export const outline = (d, w = 9) => { K.strokeStyle = BLACK; K.lineWidth = w; K.lineJoin = K.lineCap = 'round'; K.stroke(P(d)); };
/** Coloured tube with a black edge: cords, pipes, hair */
export const tube = (d, w, color, edge = 5) => { const p = P(d); for (const q of [C, K]) { q.lineJoin = q.lineCap = 'round'; } K.strokeStyle = BLACK; K.lineWidth = w + edge * 2; K.stroke(p); C.strokeStyle = color; C.lineWidth = w + 3; C.stroke(p); rub(() => { K.lineWidth = w; K.lineJoin = K.lineCap = 'round'; K.stroke(p); }); };
/** colour + optional screen + outline, in one go */
export const piece = (d, color, { dot, line = 9, ...o } = {}) => { fill(d, color); if (dot) dots(d, dot, o); if (line) outline(d, line); };

// ---- shapes ----
export const rect = (x, y, w, h, r = 0) => r ? `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z` : `M${x} ${y}H${x + w}V${y + h}H${x}Z`;
export const circle = (x, y, r, k = r) => `M${x - r} ${y}A${r} ${k} 0 1 1 ${x + r} ${y}A${r} ${k} 0 1 1 ${x - r} ${y}Z`;
/** Explosion with n points. deep: how far in the valleys are */
export const spiky = (x, y, a, b, n, deep = 0.7, turn = 0) => { let d = ''; for (let i = 0; i < n * 2; i++) { const t = i * PI / n + turn, k = i % 2 ? deep * (0.94 + 0.1 * sin(i * 5.3)) : 1 + 0.13 * sin(i * 3.7); d += `${i ? 'L' : 'M'}${(x + cos(t) * a * k).toFixed(1)} ${(y + sin(t) * b * k).toFixed(1)}`; } return d + 'Z'; };
export const sparkle = (x, y, s) => `M${x} ${y - s}Q${x + s * 0.12} ${y - s * 0.12} ${x + s} ${y}Q${x + s * 0.12} ${y + s * 0.12} ${x} ${y + s}Q${x - s * 0.12} ${y + s * 0.12} ${x - s} ${y}Q${x - s * 0.12} ${y - s * 0.12} ${x} ${y - s}Z`;
export const heart = (x, y, s) => `M${x} ${y + s}C${x - s * 1.7} ${y - s * 0.2} ${x - s * 0.9} ${y - s * 1.3} ${x} ${y - s * 0.45}C${x + s * 0.9} ${y - s * 1.3} ${x + s * 1.7} ${y - s * 0.2} ${x} ${y + s}Z`;
/** Speech balloon around (x, y) with its tail pointing to (X, Y) */
export const balloon = (x, y, w, h, X, Y) => { const a = Math.atan2((Y - y) / h, (X - x) / w), p = (t) => `${(x + cos(t) * w).toFixed(1)} ${(y + sin(t) * h).toFixed(1)}`; return `M${p(a + 0.2)}A${w} ${h} 0 1 1 ${p(a - 0.2)}L${X} ${Y}Z`; };
/** Sun rays from (x, y), each with its own screen. looks: [paper, dots, dotSize, from, to]; the dots go from size "from" to size "to" as they leave the centre */
export function rays(x, y, n, looks, { turn = 0, line = 6 } = {}) { for (let i = 0; i < n; i++) { const p = (j) => `${x + cos(j / n * 2 * PI + turn) * 1700} ${y + sin(j / n * 2 * PI + turn) * 1700}`, d = `M${x} ${y}L${p(i)}L${p(i + 1)}Z`, [paper, dot, size = 16, from = 0, to = 0.8] = looks[i % looks.length]; fill(d, paper); if (dot) dots(d, dot, { size, angle: i / n * 2 * PI + turn, grow: (X, Y) => from + (to - from) * min(1, max(0, (hypot(X - x, Y - y) - 200) / 700)) }); if (line) outline(d, line); } }

// ---- lettering ----
/** Fat comic word with a solid side. deep: [x, y] of the side. dot: colour of a screen that grows downwards */
export function word(text, x, y, size, color, { deep = [size * 0.05, size * 0.06], side = BLACK, tilt = 0, dot = null, edge = size * 0.065, s = 1 } = {}) {
  if (s <= 0.01) return; for (const q of [K, C]) { q.save(); q.translate(x, y); q.rotate(tilt); q.scale(s, s); q.font = `${size}px Bangers`; q.textAlign = 'center'; q.lineJoin = 'round'; } K.fillStyle = K.strokeStyle = BLACK; K.lineWidth = edge * 1.6; const n = max(3, ceil(size / 14)); for (let i = n; i >= 0; i--) K.strokeText(text, deep[0] * i / n, deep[1] * i / n);
  if (side !== BLACK) { C.fillStyle = side; for (let i = n; i >= 0; i--) { C.fillText(text, deep[0] * i / n, deep[1] * i / n); rub(() => K.fillText(text, deep[0] * i / n, deep[1] * i / n)); } K.lineWidth = edge * 0.9; K.strokeText(text, 0, 0); } rub(() => K.fillText(text, 0, 0)); C.fillStyle = color; C.fillText(text, 0, 0);
  if (dot) { const c = C.canvas; spare ||= document.createElement('canvas'); if (spare.width !== c.width) { spare.width = c.width; spare.height = c.height; } const g = spare.getContext('2d'), m = C.getTransform(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, c.width, c.height); g.setTransform(m); dots(null, dot, { size: max(6, size * 0.054), grow: (X, Y) => (Y + size * 0.62) / size * 0.85, on: g }); g.globalCompositeOperation = 'destination-in'; g.font = C.font; g.textAlign = 'center'; g.fillText(text, 0, 0); C.setTransform(1, 0, 0, 1, 0, 0); C.drawImage(spare, 0, 0); } K.restore(); C.restore();
}
/** Text on a box, as the voice of the storyteller */
export function caption(text, x, y, size, { paper = YELLOW, color = BLACK, tilt = 0, s = 1 } = {}) { at(x, y, () => { C.font = `${size}px Bangers`; const w = C.measureText(text).width + size * 0.9, d = rect(-w / 2, -size * 0.78, w, size * 1.4); black(rect(-w / 2 + 7, -size * 0.78 + 8, w, size * 1.4)); piece(d, paper, { line: 7 }); const q = color === BLACK ? K : C; q.save(); q.fillStyle = color; q.font = `${size}px Bangers`; q.textAlign = 'center'; q.fillText(text, 0, size * 0.29); q.restore(); }, { r: tilt, s }); }

// ---- moving and framing ----
/** Everything drawn inside fn goes around (x, y), turned and sized */
export function at(x, y, fn, { r = 0, s = 1, sx = 1, sy = 1 } = {}) { if (!s || !sx || !sy) return; for (const q of [C, K]) { q.save(); q.translate(x, y); q.rotate(r); q.scale(s * sx, s * sy); } fn(); for (const q of [C, K]) q.restore(); }
/** A panel of the comic: fn is seen only inside the shape d, with a black frame and a white gutter */
export function panel(d, fn, { line = 12, gutter = 10 } = {}) { const p = P(d); fill(p, WHITE); for (const q of [C, K]) { q.save(); q.clip(p); } fn(); for (const q of [C, K]) q.restore(); if (gutter) { C.strokeStyle = WHITE; C.lineWidth = line + gutter * 2; C.stroke(p); rub(() => { K.lineWidth = line + gutter * 2; K.stroke(p); }); } K.lineJoin = 'miter'; K.strokeStyle = BLACK; K.lineWidth = line; K.stroke(p); }
/** The two plates on paper. off: how far the colour is from its place */
export function press(out, color, black, off = [-2, -6]) { const g = out.getContext('2d'), W = out.width, H = out.height; g.globalCompositeOperation = 'source-over'; g.fillStyle = '#f7ecd2'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'multiply'; g.drawImage(color, (off[0] - 5) * S, (off[1] - 5) * S, W + 16 * S, H + 16 * S * H / W); g.drawImage(black, 0, 0); g.globalCompositeOperation = 'source-over'; }
