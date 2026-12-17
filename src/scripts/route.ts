import { gsap } from 'gsap';
import { drawSprite, runnerFrames, runnerPalette } from './sprites';

interface Sample { l: number; x: number; y: number }

/**
 * Draws the winding road through every checkpoint node and moves the pixel runner
 * to the point of the road that sits ~55% down the viewport.
 */
export function initRoute(map: HTMLElement, { reduce }: { reduce: boolean }) {
  const road = map.querySelector<SVGPathElement>('[data-road]')!;
  const lane = map.querySelector<SVGPathElement>('[data-lane]')!;
  const done = map.querySelector<SVGPathElement>('[data-done]')!;
  const canvas = map.querySelector<HTMLCanvasElement>('[data-runner]')!;
  const ctx = canvas.getContext('2d')!;
  const cps = Array.from(map.querySelectorAll<HTMLElement>('[data-cp]'));

  const SCALE = 3;
  let samples: Sample[] = [];
  let len = 0;
  let nodeLens: number[] = [];
  let mapTop = 0;
  let cur = 0;
  let travelled = 0;
  let facingLeft = false;
  let lastFrame = -1;
  let lastFlip = false;
  let accent = '#1b8238';

  const readAccent = () => {
    accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || accent;
    lastFrame = -1;
  };

  function build() {
    const mr = map.getBoundingClientRect();
    mapTop = mr.top + scrollY;
    const W = mr.width;
    const H = mr.height;
    const pts = cps.map((cp) => {
      const n = cp.querySelector('[data-node]')!.getBoundingClientRect();
      const c = cp.querySelector('.cp__card')!.getBoundingClientRect();
      return { x: n.left + n.width / 2 - mr.left, y: n.top + n.height / 2 - mr.top, b: c.bottom - mr.top + 24 };
    });
    if (!pts.length) return;
    const narrow = innerWidth <= 900;
    const sx = narrow ? pts[0].x : W / 2;
    const sy = 70;
    const fx = narrow ? pts[0].x : W / 2;
    const fy = H - 46;
    let d = `M${sx},${sy}`;
    const curve = (x1: number, y1: number, x2: number, y2: number) => {
      const g = (y2 - y1) / 2;
      return ` C${x1},${y1 + g} ${x2},${y2 - g} ${x2},${y2}`;
    };
    d += curve(sx, sy, pts[0].x, pts[0].y);
    pts.forEach((p, i) => {
      d += ` L${p.x},${p.b}`;
      const next = pts[i + 1];
      d += next ? curve(p.x, p.b, next.x, next.y) : curve(p.x, p.b, fx, fy);
    });
    for (const el of [road, lane, done]) el.setAttribute('d', d);
    len = road.getTotalLength();
    done.style.strokeDasharray = `${len}`;

    samples = [];
    const step = 6;
    for (let l = 0; l <= len; l += step) {
      const p = road.getPointAtLength(l);
      samples.push({ l, x: p.x, y: p.y });
    }
    const end = road.getPointAtLength(len);
    samples.push({ l: len, x: end.x, y: end.y });
    nodeLens = pts.map((p) => {
      let best = 0, bd = Infinity;
      for (const s of samples) {
        const dd = Math.hypot(s.x - p.x, s.y - p.y);
        if (dd < bd) { bd = dd; best = s.l; }
      }
      return best;
    });
    cur = Math.min(cur, len);
    if (reduce) {
      cps.forEach((cp) => cp.classList.add('is-reached'));
      done.style.strokeDashoffset = '0';
      place(len, true);
    }
  }

  // road is drawn downward, so y grows with length → binary search by y
  const lenAtY = (y: number) => {
    if (!samples.length) return 0;
    let lo = 0, hi = samples.length - 1;
    if (y <= samples[0].y) return 0;
    if (y >= samples[hi].y) return len;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (samples[mid].y < y) lo = mid + 1; else hi = mid;
    }
    return samples[lo].l;
  };
  const pointAt = (l: number) => {
    const i = Math.min(samples.length - 1, Math.max(0, Math.round(l / 6)));
    return samples[i];
  };

  function drawRunner(frame: number, flip: boolean) {
    if (frame === lastFrame && flip === lastFlip) return;
    lastFrame = frame; lastFlip = flip;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const rows = frame < 0 ? runnerFrames.idle : runnerFrames.run[frame];
    drawSprite(ctx, rows, runnerPalette(accent), 0, 0, SCALE, flip);
  }

  function place(l: number, idle: boolean) {
    const p = pointAt(l);
    if (!p) return;
    canvas.style.transform = `translate(${p.x - 18}px, ${p.y - 42}px)`;
    drawRunner(idle ? -1 : Math.floor(travelled / 16) % 4, facingLeft);
  }

  let still = 0;
  function tick() {
    if (!samples.length) return;
    const target = lenAtY(scrollY + innerHeight * 0.55 - mapTop);
    const prev = cur;
    cur += (target - cur) * 0.14;
    if (Math.abs(target - cur) < 0.2) cur = target;
    const delta = cur - prev;
    if (Math.abs(delta) > 0.15) {
      travelled += Math.abs(delta);
      const a = pointAt(prev), b = pointAt(cur);
      const dx = (b.x - a.x) * Math.sign(delta);
      if (Math.abs(dx) > 0.4) facingLeft = dx < 0;
      still = 0;
    } else still++;
    place(cur, still > 6);
    done.style.strokeDashoffset = String(len - cur);

    nodeLens.forEach((nl, i) => {
      const cp = cps[i];
      const reached = cur >= nl - 4;
      if (reached && !cp.classList.contains('is-reached')) {
        cp.classList.add('is-reached', 'is-popped');
      } else if (!reached && cp.classList.contains('is-reached')) {
        cp.classList.remove('is-reached');
      }
    });
  }

  readAccent();
  addEventListener('themechange', readAccent);
  // fonts / images change the layout: rebuild whenever the map resizes
  new ResizeObserver(() => build()).observe(map);
  build();
  if (!reduce) gsap.ticker.add(tick);
  else place(len, true);
}
