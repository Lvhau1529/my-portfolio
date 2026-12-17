// "Bug Run" — a tiny endless runner at the finish line. Jump the bugs, grab the tech coins.
import { BUG, bugPalette, drawSprite, runnerFrames, runnerPalette } from './sprites';

const COINS = ['Vue', 'React', 'TS', 'Vite', 'Tauri', 'Nest', 'zod', 'PWA', 'GSAP', 'Rust'];
const PX = 3;

interface Thing { x: number; y: number; w: number; h: number; kind: 'bug' | 'coin'; label?: string; hit?: boolean }
interface Pop { x: number; y: number; t: number; text: string }

export function initGame(canvas: HTMLCanvasElement, onCoins: (list: string[]) => void) {
  const ctx = canvas.getContext('2d')!;
  let W = 0, H = 0, dpr = 1;
  let state: 'ready' | 'run' | 'over' = 'ready';
  let raf = 0, last = 0, visible = false;
  let y = 0, vy = 0, onGround = true;
  let speed = 0, dist = 0, coins = 0, best = 0, spawnIn = 0, frameAcc = 0;
  let things: Thing[] = [];
  let pops: Pop[] = [];
  let got: string[] = [];
  let col = { fg: '#111', bg: '#fff', line: '#ccc', accent: '#1b8238', muted: '#888', onAccent: '#fff' };
  try { best = Number(localStorage.getItem('bugrun-best') || 0); } catch {}

  const ground = () => H - 26;
  const RW = runnerFrames.w * PX, RH = runnerFrames.h * PX;
  const RX = 56;

  function readColors() {
    const cs = getComputedStyle(document.documentElement);
    const v = (n: string) => cs.getPropertyValue(n).trim();
    col = { fg: v('--fg'), bg: v('--bg'), line: v('--line'), accent: v('--accent'), muted: v('--muted'), onAccent: v('--on-accent') };
  }
  function resize() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(2, devicePixelRatio || 1);
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = false;
    if (state !== 'run') draw();
  }

  function reset() {
    y = 0; vy = 0; onGround = true; speed = 5.2; dist = 0; coins = 0; spawnIn = 50; things = []; pops = []; got = [];
    onCoins(got);
  }
  function start() { reset(); state = 'run'; last = performance.now(); loop(last); }
  function jump() {
    if (state === 'ready' || state === 'over') return start();
    if (onGround) { vy = -12.5; onGround = false; }
  }

  function spawn() {
    const g = ground();
    if (Math.random() < 0.68) {
      things.push({ kind: 'bug', x: W + 20, y: g - BUG.length * PX, w: BUG[0].length * PX, h: BUG.length * PX });
    } else {
      const label = COINS[Math.floor(Math.random() * COINS.length)];
      things.push({ kind: 'coin', x: W + 20, y: g - 70 - Math.random() * 30, w: 26, h: 26, label });
    }
    spawnIn = 46 + Math.random() * 70 - Math.min(26, speed * 2);
  }

  function update(k: number) {
    speed += 0.0028 * k;
    dist += speed * k;
    vy += 0.62 * k;
    y = Math.min(0, y + vy * k);
    if (y === 0) { vy = 0; onGround = true; }
    frameAcc += speed * k;
    spawnIn -= k;
    if (spawnIn <= 0) spawn();

    const ry = ground() - RH + y;
    for (const t of things) {
      t.x -= speed * k;
      if (t.hit) continue;
      const pad = t.kind === 'bug' ? 7 : 2;
      if (RX + pad < t.x + t.w && RX + RW - pad > t.x && ry + pad < t.y + t.h && ry + RH - pad > t.y) {
        if (t.kind === 'coin') {
          t.hit = true; coins++;
          got = [...new Set([...got, t.label!])];
          onCoins(got);
          pops.push({ x: t.x, y: t.y, t: 0, text: `+${t.label}` });
        } else {
          state = 'over';
          const score = Math.floor(dist / 10) + coins * 10;
          if (score > best) { best = score; try { localStorage.setItem('bugrun-best', String(best)); } catch {} }
        }
      }
    }
    things = things.filter((t) => t.x + t.w > -10 && !(t.kind === 'coin' && t.hit));
    pops = pops.filter((p) => (p.t += k) < 40);
  }

  function text(s: string, x: number, yy: number, size: number, color: string, align: CanvasTextAlign = 'left') {
    ctx.font = `${size}px 'Pixelify Sans', monospace`;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.fillText(s, x, yy);
  }

  function draw() {
    const g = ground();
    ctx.clearRect(0, 0, W, H);
    // ground: dashed track scrolling with distance
    ctx.fillStyle = col.line;
    ctx.fillRect(0, g, W, 2);
    const off = -(dist % 28);
    for (let x = off; x < W; x += 28) ctx.fillRect(x, g + 10, 12, 2);

    for (const t of things) {
      if (t.kind === 'bug') drawSprite(ctx, BUG, bugPalette, t.x, t.y, PX);
      else {
        ctx.fillStyle = col.accent;
        ctx.fillRect(t.x, t.y + 4, t.w, t.h - 8);
        ctx.fillRect(t.x + 4, t.y, t.w - 8, t.h);
        text(t.label!.slice(0, 2), t.x + t.w / 2, t.y + 18, 13, col.onAccent, 'center');
      }
    }
    for (const p of pops) text(p.text, p.x, p.y - p.t, 14, col.accent);

    const frame = state === 'run' ? (onGround ? runnerFrames.run[Math.floor(frameAcc / 26) % 4] : runnerFrames.run[2]) : runnerFrames.idle;
    drawSprite(ctx, frame, runnerPalette(col.accent), RX, g - RH + y, PX);

    const score = Math.floor(dist / 10) + coins * 10;
    text(`SCORE ${String(score).padStart(5, '0')}`, W - 14, 26, 16, col.fg, 'right');
    text(`HI ${String(best).padStart(5, '0')}`, W - 14, 46, 13, col.muted, 'right');
    if (state === 'ready') text('PRESS SPACE / TAP TO RUN', W / 2, H / 2 - 10, 18, col.fg, 'center');
    if (state === 'over') {
      text('BUG WINS!', W / 2, H / 2 - 22, 26, col.accent, 'center');
      text('SPACE / TAP TO RETRY', W / 2, H / 2 + 6, 15, col.fg, 'center');
    }
  }

  function loop(now: number) {
    cancelAnimationFrame(raf);
    const k = Math.min(3, (now - last) / 16.67);
    last = now;
    if (state === 'run' && visible && !document.hidden) update(k);
    draw();
    if (state === 'run') raf = requestAnimationFrame(loop);
  }

  canvas.addEventListener('pointerdown', (e) => { e.preventDefault(); canvas.focus({ preventScroll: true }); jump(); });
  addEventListener('keydown', (e) => {
    if (e.code !== 'Space' && e.code !== 'ArrowUp') return;
    const typing = (e.target as HTMLElement)?.closest('input, textarea, [contenteditable], dialog');
    if (typing) return;
    // only steal Space when the game has focus or is running on screen
    if (document.activeElement === canvas || (state === 'run' && visible)) {
      e.preventDefault();
      jump();
    }
  });
  new IntersectionObserver(([en]) => {
    visible = en.isIntersecting;
    if (visible && state === 'run') { last = performance.now(); loop(last); }
  }).observe(canvas);

  readColors();
  addEventListener('themechange', () => { readColors(); draw(); });
  addEventListener('resize', resize);
  document.fonts?.ready.then(() => draw());
  resize();
  return { focus: () => { canvas.scrollIntoView({ block: 'center' }); canvas.focus({ preventScroll: true }); } };
}
