// stage.js: the printing press, the stop-motion clock and the capture hook.
import { use, press } from './pop.js';
// The page is 720 x 1280 units; the output can be any 9:16 size
export const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
export const ramp = (t, start, dur) => Math.min(1, Math.max(0, (t - start) / dur));
/** 0 -> 1 with a small overshoot */
export const pop = (t, start, dur = 0.35) => { const k = ramp(t, start, dur), u = k - 1; return k <= 0 ? 0 : 1 + 3.2 * u * u * u + 2.2 * u * u; };
/** Counts beats: 0, 1, 2… every length seconds after start */
export const beat = (t, start, length) => Math.max(0, Math.floor((t - start) / length + 1e-6));

/** draw(t) draws one pose. poses: pictures per second. off: how far the colours are printed from their place */
export async function run({ draw: page, dur = 8, poses = 12, sounds = [], off = [-2, -6] }) {
  const Q = new URLSearchParams(location.search), [w, h] = (Q.get('size') || '1080x1920').split('x').map(Number), S = w / 720; await document.fonts.load('40px Bangers');
  const make = () => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }, out = make(), color = make(), black = make(), dust = make(), c = color.getContext('2d'), k = black.getContext('2d'), d = dust.getContext('2d'); document.body.appendChild(out); use(c, k, S);
  let n = 9; const R = () => { n = (n * 16807) % 2147483647; return n / 2147483647; }; for (let i = 0; i < 26000; i++) { d.fillStyle = i % 3 ? 'rgba(255,248,225,.13)' : 'rgba(60,30,20,.07)'; d.fillRect(R() * w, R() * h, R() * 2.2 * S, R() * 2.2 * S); }
  let t = 0, pose = -1, drawn = -2; const step = () => { const i = Math.floor(t * poses + 1e-4); if (i === pose) return 0; pose = i; return 1; };
  const draw = () => { if (drawn === pose) return; drawn = pose; for (const q of [c, k]) { q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, w, h); q.setTransform(S, 0, 0, S, 0, 0); } page(pose / poses); press(out, color, black, off); out.getContext('2d').drawImage(dust, 0, 0); };
  const restart = () => { t = 0; pose = -1; drawn = -2; step(); }; restart(); draw(); window.__stage = { dur, poses, sounds, restart, advance: (x) => { t += x; return step(); }, paint: draw }; window.__ready = 1;
  if (!Q.has('capture')) { let p = 0; const loop = (now) => { t += Math.min(0.1, (now - (p || now)) / 1000); p = now; if (t > dur) restart(); step(); draw(); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
}
