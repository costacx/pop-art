// burger.js: second example. A burger falls layer by layer, with a big CRUNCH. Copy it over assets/scene.js to see it.
import { run, pop, ramp, beat } from './stage.js';
import { fill, black, dots, ink, outline, piece, rect, circle, spiky, balloon, rays, word, caption, at, BLACK, YELLOW, RED, SKY, PINK, CREAM, WHITE, GREEN, ORANGE } from './pop.js';
const BROWN = '#8a3f1c', BUN = '#f6a640';

// 1. the layers of the burger, each one drawn around (0, 0), from the plate up: [height, start, draw]
const layers = [
  [150, 0.35, () => { const d = 'M-216 -34H216Q228 44 160 52H-160Q-228 44 -216 -34Z'; fill(d, BUN); dots(d, RED, { size: 13, grow: (x, y) => (x + y + 40) / 420 }); outline(d, 12); ink('M-176 10Q-170 30 -140 34', 10); }],
  [92, 0.6, () => { const d = rect(-226, -34, 452, 68, 34); fill(d, BROWN); dots(d, BLACK, { size: 12, grow: (x) => (x + 40) / 420 }); outline(d, 12); ink('M-180 -12Q-60 -22 60 -14', 9, { color: ORANGE }); }],
  [52, 0.85, () => piece('M-232 -14H232L190 18L120 14L84 62L40 14H-60L-110 40L-160 14L-214 20Z', YELLOW, { dot: ORANGE, size: 12, grow: (x, y) => y / 70, line: 11 })],
  [22, 1.1, () => { let d = 'M-244 -10'; for (let i = 0; i < 9; i++) d += `Q${-218 + i * 54} ${i % 2 ? 44 : 30} ${-190 + i * 54} 2`; piece(d + 'Q250 -20 236 -26H-236Z', GREEN, { dot: YELLOW, size: 11, grow: (x, y) => -y / 40 + 0.2, line: 11 }); }],
  [-14, 1.35, () => { const d = 'M-226 24Q-232 -156 0 -160Q232 -156 226 24Z'; fill(d, BUN); dots(d, RED, { size: 14, grow: (x, y) => (x * 0.9 + y + 60) / 330 }); black('M226 24Q232 -120 90 -150Q190 -90 176 24Z'); outline(d, 13); ink('M-180 -40Q-160 -110 -80 -128', 16, { color: WHITE }); for (const [x, y] of [[-90, -92], [-20, -126], [50, -96], [-130, -40], [-40, -60], [60, -40], [110, -80]]) piece(circle(x, y, 11, 7), CREAM, { line: 5 }); }],
];
// 2. every pose, from back to front
function draw(t) {
  rays(360, 700, 18, [[SKY, WHITE, 18, 0.6, 0.05], [WHITE, SKY, 16, 0.1, 0.7]], { turn: 0.05 * beat(t, 0, 0.4) });
  const boom = pop(t, 1.55, 0.25); if (boom) at(360, 690, () => { black(spiky(12, 16, 400, 380, 16)); piece(spiky(0, 0, 390, 370, 16), YELLOW, { dot: ORANGE, size: 20, grow: (x, y) => 1.1 - Math.hypot(x, y) / 340, line: 13 }); }, { s: boom, r: 0.03 * beat(t, 1.55, 0.3) });
  const hit = 1 - 0.12 * Math.sin(ramp(t, 1.5, 0.25) * 3.14); black('M130 900Q360 860 640 906Q520 950 330 942Q160 930 130 900Z');
  at(360, 890, () => layers.forEach(([y, start, fn]) => { const k = ramp(t, start, 0.17); if (k) at(0, y - 200 - 800 * (1 - k * k), fn, { r: 0.08 * (1 - k) }); }), { sy: hit, sx: 2 - hit });
  word('CRUNCH!', 356, 330, 190, RED, { dot: YELLOW, tilt: -0.08, s: pop(t, 1.6, 0.22) }); const b = pop(t, 2.4, 0.25); if (b) at(520, 1060, () => at(-520, -1060, () => { piece(balloon(510, 1080, 150, 74, 420, 960), WHITE); word('YUM!', 510, 1108, 84, PINK, { deep: [4, 5], edge: 6 }); }), { s: b });
  caption('LUNCH TIME', 200, 110, 58, { tilt: -0.03, s: pop(t, 0.05, 0.2) });
}
run({ draw, dur: 4, sounds: [[0.05, 'pop'], [0.52, 'thud'], [0.77, 'thud'], [1.02, 'thud'], [1.27, 'thud'], [1.55, 'scratch'], [1.65, 'thud'], [2.4, 'pop'], [2.7, 'chime']] });
