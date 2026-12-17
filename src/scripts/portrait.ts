// Hero portrait: the real photo assembles itself from falling pixel blocks, then a
// split slider compares it with the 32×32 race-day avatar. Hover / drag / arrow keys move it.
import { buildAvatar, avatarPalette } from './avatar';

const REST = 0.16; // how much of the avatar peeks out when idle
const GRID = 10;   // blocks per side for the intro

const easeOutBounce = (x: number) => {
  const n = 7.5625, d = 2.75;
  if (x < 1 / d) return n * x * x;
  if (x < 2 / d) return n * (x -= 1.5 / d) * x + 0.75;
  if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + 0.9375;
  return n * (x -= 2.625 / d) * x + 0.984375;
};

export function initPortrait(frame: HTMLElement, { reduce }: { reduce: boolean }) {
  const img = frame.querySelector('img')!;
  const canvas = frame.querySelector<HTMLCanvasElement>('[data-portrait]')!;
  const ctx = canvas.getContext('2d')!;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  // avatar rendered once at 1px per pixel, scaled up with smoothing off
  const rows = buildAvatar();
  const av = document.createElement('canvas');
  av.width = av.height = rows.length;
  const actx = av.getContext('2d')!;
  rows.forEach((r, y) => [...r].forEach((c, x) => {
    if (c === '.') return;
    actx.fillStyle = avatarPalette[c];
    actx.fillRect(x, y, 1, 1);
  }));

  let W = 0, H = 0, dpr = 1;
  let split = reduce ? REST : 0, target = split;
  let t0 = 0;
  const assembleMs = 1500;
  let assembling = !reduce;
  let raf = 0, running = false, dragging = false;
  const seeds = Array.from({ length: GRID * GRID }, (_, i) => ({
    delay: Math.floor(i / GRID) * 55 + Math.random() * 260,
    drop: 0.5 + Math.random() * 0.6,
  }));

  const resize = () => {
    const r = frame.getBoundingClientRect();
    dpr = Math.min(2, devicePixelRatio || 1);
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    kick();
  };

  const cover = () => {
    const s = Math.max(W / img.naturalWidth, H / img.naturalHeight);
    const sw = W / s, sh = H / s;
    return { sx: (img.naturalWidth - sw) / 2, sy: (img.naturalHeight - sh) / 2, sw, sh, s };
  };

  function drawAvatarSide(x1: number) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, x1, H);
    ctx.clip();
    // deep green "race board" backdrop with a faint pixel checker
    ctx.fillStyle = '#1d6b3a';
    ctx.fillRect(0, 0, x1, H);
    const cell = W / 32;
    ctx.fillStyle = 'rgba(255,255,255,.05)';
    for (let y = 0; y < 32; y++) for (let x = (y % 2); x < 32; x += 2) ctx.fillRect(x * cell, y * cell, cell, cell);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(av, 0, 0, W, H);
    ctx.restore();
  }

  function label(text: string, x: number, align: CanvasTextAlign) {
    ctx.font = "500 12px 'Pixelify Sans', monospace";
    ctx.textAlign = align;
    const w = ctx.measureText(text).width + 12;
    const bx = align === 'left' ? x : x - w;
    ctx.fillStyle = 'rgba(16,21,15,.82)';
    ctx.fillRect(bx, H - 28, w, 20);
    ctx.fillStyle = '#f6f6f0';
    ctx.fillText(text, align === 'left' ? x + 6 : x - 6, H - 14);
  }

  function draw(now: number) {
    if (!img.complete || !img.naturalWidth || !W) return;
    ctx.clearRect(0, 0, W, H);
    const c = cover();
    ctx.imageSmoothingEnabled = true;

    if (assembling) {
      const el = now - t0;
      const bw = W / GRID, bh = H / GRID;
      let done = true;
      seeds.forEach((sd, i) => {
        const gx = i % GRID, gy = Math.floor(i / GRID);
        const p = Math.min(1, Math.max(0, (el - sd.delay) / (assembleMs * 0.45)));
        if (p < 1) done = false;
        if (p <= 0) return;
        const y = gy * bh - (1 - easeOutBounce(p)) * H * sd.drop;
        ctx.globalAlpha = Math.min(1, p * 3);
        ctx.drawImage(img, c.sx + gx * bw / c.s, c.sy + gy * bh / c.s, bw / c.s, bh / c.s, gx * bw, y, bw + .5, bh + .5);
      });
      ctx.globalAlpha = 1;
      if (done) {
        assembling = false;
        // teach the slider: sweep in, then settle
        target = 0.55;
        setTimeout(() => { if (!dragging) target = REST; kick(); }, 650);
      }
      return;
    }

    ctx.drawImage(img, c.sx, c.sy, c.sw, c.sh, 0, 0, W, H);
    const x = Math.round(split * W);
    if (x > 0) drawAvatarSide(x);

    // divider + handle
    ctx.fillStyle = '#f6f6f0';
    ctx.fillRect(x - 1.5, 0, 3, H);
    const hs = 30;
    ctx.fillStyle = '#10150f';
    ctx.fillRect(x - hs / 2, H / 2 - hs / 2, hs, hs);
    ctx.fillStyle = '#46b649';
    ctx.fillRect(x - hs / 2 + 3, H / 2 - hs / 2 + 3, hs - 6, hs - 6);
    ctx.fillStyle = '#10150f';
    // ◀ ▶ as pixel triangles
    for (let i = 0; i < 4; i++) {
      ctx.fillRect(x - 9 + i * 2, H / 2 - i * 2 - 1, 2, i * 4 + 2);
      ctx.fillRect(x + 7 - i * 2, H / 2 - i * 2 - 1, 2, i * 4 + 2);
    }
    if (split > 0.3) label('8-BIT', 8, 'left');
    if (split < 0.7) label('HD', W - 8, 'right');
  }

  function loop(now: number) {
    running = true;
    split += (target - split) * (reduce ? 1 : 0.18);
    draw(now);
    const settled = !assembling && Math.abs(target - split) < 0.001;
    if (settled) { split = target; draw(now); running = false; return; }
    raf = requestAnimationFrame(loop);
  }
  function kick() { if (!running) { cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); } }
  const setAria = () => frame.setAttribute('aria-valuenow', String(Math.round(target * 100)));
  const fromEvent = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    return Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
  };

  frame.addEventListener('pointermove', (e) => {
    if (assembling) return;
    if (fine || dragging) { target = fromEvent(e); setAria(); kick(); }
  });
  frame.addEventListener('pointerleave', () => { if (fine && !dragging) { target = REST; setAria(); kick(); } });
  frame.addEventListener('pointerdown', (e) => {
    if (assembling) return;
    dragging = true;
    frame.setPointerCapture(e.pointerId);
    target = fromEvent(e); setAria(); kick();
  });
  const end = () => { dragging = false; };
  frame.addEventListener('pointerup', end);
  frame.addEventListener('pointercancel', end);
  frame.addEventListener('keydown', (e) => {
    const step = e.key === 'ArrowLeft' ? -0.1 : e.key === 'ArrowRight' ? 0.1 : 0;
    if (!step && e.key !== 'Home' && e.key !== 'End') return;
    e.preventDefault();
    assembling = false;
    target = e.key === 'Home' ? 0 : e.key === 'End' ? 1 : Math.min(1, Math.max(0, target + step));
    setAria(); kick();
  });

  new ResizeObserver(resize).observe(frame);
  const start = () => { t0 = performance.now(); resize(); frame.classList.add('is-live'); };
  if (img.complete && img.naturalWidth) start(); else img.addEventListener('load', start, { once: true });
  document.fonts?.ready.then(kick);
}
