// Interactive dot grid for the hero — echoes the dotted header of the original CV.
// Dots drift on a slow wave and get pushed away / lit up around the pointer.

interface Opts { reduce: boolean }

export function initField(canvas: HTMLCanvasElement, { reduce }: Opts) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const GAP = 26;
  const R = 170; // pointer influence radius
  let w = 0, h = 0, dpr = 1, cols = 0, rows = 0;
  let dot = '#bbb', accent = '#f60';
  let visible = true;
  const ptr = { x: -9999, y: -9999, tx: -9999, ty: -9999, on: false };

  const readColors = () => {
    const cs = getComputedStyle(document.documentElement);
    dot = cs.getPropertyValue('--dot').trim() || dot;
    accent = cs.getPropertyValue('--accent').trim() || accent;
  };

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(2, devicePixelRatio || 1);
    w = r.width; h = r.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(w / GAP) + 1;
    rows = Math.ceil(h / GAP) + 1;
    if (reduce) draw(0);
  };

  const hexToRgb = (c: string) => {
    const m = c.replace('#', '');
    const n = parseInt(m.length === 3 ? m.split('').map((x) => x + x).join('') : m, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  };

  function draw(t: number) {
    ctx!.clearRect(0, 0, w, h);
    ptr.x += (ptr.tx - ptr.x) * 0.12;
    ptr.y += (ptr.ty - ptr.y) * 0.12;
    const [dr, dg, db] = hexToRgb(dot);
    const [ar, ag, ab] = hexToRgb(accent);
    const time = t * 0.0006;
    const ox = (w % GAP) / 2;

    for (let j = 0; j < rows; j++) {
      const baseY = j * GAP + 8;
      // fade towards the bottom so the stats row stays clean
      const fade = Math.max(0, 1 - Math.max(0, baseY - h * 0.55) / (h * 0.45));
      if (fade <= 0) continue;
      for (let i = 0; i < cols; i++) {
        const baseX = i * GAP + ox;
        const wave = reduce ? 0 : Math.sin(i * 0.35 + time * 2) * Math.cos(j * 0.3 + time) * 2.2;
        let x = baseX + wave;
        let y = baseY + wave * 0.6;
        let k = 0;
        if (ptr.on) {
          const dx = x - ptr.x, dy = y - ptr.y;
          const d = Math.hypot(dx, dy);
          if (d < R) {
            k = 1 - d / R;
            k *= k;
            const push = k * 22;
            x += (dx / (d || 1)) * push;
            y += (dy / (d || 1)) * push;
          }
        }
        const r = 1.1 + k * 2.4;
        const cr = dr + (ar - dr) * k, cg = dg + (ag - dg) * k, cb = db + (ab - db) * k;
        ctx!.fillStyle = `rgba(${cr | 0},${cg | 0},${cb | 0},${(0.9 * fade + k * 0.1).toFixed(3)})`;
        ctx!.fillRect(x - r, y - r, r * 2, r * 2);
      }
    }
  }

  const loop = (t: number) => {
    if (visible) draw(t);
    requestAnimationFrame(loop);
  };

  readColors();
  resize();
  addEventListener('resize', resize);
  addEventListener('themechange', () => { readColors(); if (reduce) draw(0); });

  const host = canvas.parentElement!;
  host.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    ptr.tx = e.clientX - r.left;
    ptr.ty = e.clientY - r.top;
    if (!ptr.on) { ptr.x = ptr.tx; ptr.y = ptr.ty; }
    ptr.on = true;
  }, { passive: true });
  host.addEventListener('pointerleave', () => { ptr.on = false; });

  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);
  if (!reduce) requestAnimationFrame(loop);
}
