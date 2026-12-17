// Tiny pixel-art sprites, drawn from strings so there are no image assets.
// Runner = me: dark hair, glasses, orange tee, running shoes.

const RUN: string[][] = [
  [
    '....hhhh....',
    '...hhhhhh...',
    '...hsssss...',
    '...gggsggg..',
    '...hsssss...',
    '....ssss....',
    '...oooooo...',
    '..oooooooos.',
    '.s.oooooo...',
    '....oooo....',
    '....dddd....',
    '...dd..dd...',
    '..dd....dd..',
    '..s......s..',
    '.ww......ww.',
    '............',
  ],
  [
    '....hhhh....',
    '...hhhhhh...',
    '...hsssss...',
    '...gggsggg..',
    '...hsssss...',
    '....ssss....',
    '...oooooo...',
    '...ooooooo..',
    '...soooos...',
    '....oooo....',
    '....dddd....',
    '....dddd....',
    '.....dd.....',
    '....ss.s....',
    '....ww.ww...',
    '............',
  ],
  [
    '............',
    '....hhhh....',
    '...hhhhhh...',
    '...hsssss...',
    '...gggsggg..',
    '...hsssss...',
    '....ssss....',
    '..soooooo...',
    '...oooooooos',
    '....oooo....',
    '....dddd....',
    '...ddd.dd...',
    '..dd....d...',
    '.ss.....s...',
    '.w......ww..',
    '............',
  ],
  [
    '....hhhh....',
    '...hhhhhh...',
    '...hsssss...',
    '...gggsggg..',
    '...hsssss...',
    '....ssss....',
    '...oooooo...',
    '..ooooooo...',
    '...soooos...',
    '....oooo....',
    '....dddd....',
    '....dddd....',
    '.....dd.....',
    '....s.ss....',
    '...ww.ww....',
    '............',
  ],
];

const IDLE: string[] = [
  '....hhhh....',
  '...hhhhhh...',
  '...hsssss...',
  '...gggsggg..',
  '...hsssss...',
  '....ssss....',
  '...oooooo...',
  '..oooooooo..',
  '..s.oooo.s..',
  '....oooo....',
  '....dddd....',
  '....dd.dd...',
  '....dd.dd...',
  '....ss.ss...',
  '...ww..ww...',
  '............',
];

export const BUG: string[] = [
  '.k......k.',
  '..k....k..',
  '...bbbb...',
  '..bwbbwb..',
  '.bbbbbbbb.',
  'lbbbbbbbbl',
  '.bbbbbbbb.',
  'l.bbbbbb.l',
  '..l....l..',
];

export type Palette = Record<string, string>;

// Race-day kit: grey headband, green tee with a white bib, black shorts, coral shoes.
export const runnerPalette = (_accent?: string): Palette => ({
  h: '#1d1813', b: '#8a909a', s: '#f1c9a1', g: '#1d1813', o: '#46b649', W: '#f6f6f0', d: '#1f1f24', w: '#ff7a63',
});

/** Turn the plain sprite into the race-day look (headband row + bib on the chest). */
function raceKit(rows: string[]): string[] {
  const out = [...rows];
  const band = out.findIndex((r) => (r.match(/h/g) ?? []).length >= 6);
  if (band >= 0) out[band] = out[band].replace(/h/g, 'b');
  const chest = out.findIndex((r) => (r.match(/o/g) ?? []).length >= 7);
  if (chest >= 0) out[chest] = out[chest].slice(0, 5) + 'WW' + out[chest].slice(7);
  return out;
}
export const bugPalette: Palette = { k: '#2c2a33', b: '#7b55c7', w: '#f6f2ea', l: '#2c2a33' };

export function drawSprite(ctx: CanvasRenderingContext2D, rows: string[], pal: Palette, x: number, y: number, scale: number, flip = false) {
  const w = rows[0].length;
  for (let j = 0; j < rows.length; j++) {
    const row = rows[j];
    for (let i = 0; i < w; i++) {
      const c = row[i];
      if (c === '.' || c === ' ') continue;
      ctx.fillStyle = pal[c] ?? '#f0f';
      const px = flip ? w - 1 - i : i;
      ctx.fillRect(Math.round(x + px * scale), Math.round(y + j * scale), scale, scale);
    }
  }
}

export const runnerFrames = { run: RUN.map(raceKit), idle: raceKit(IDLE), w: 12, h: 16 };
