// 32×32 pixel avatar drawn from the race-day photo: grey headband, glasses,
// green running tee with a race bib, and a ✌ hand. Built from primitives + auto outline.

const N = 32;

export const avatarPalette: Record<string, string> = {
  K: '#10150f', // outline
  h: '#211c18', // hair
  b: '#7a808a', // headband
  B: '#4d535c', // headband shade
  s: '#f1c7a3', // skin
  S: '#d9a07d', // skin shade
  g: '#151515', // glasses frame
  l: '#cde9f3', // lens glare
  e: '#151515', // eye
  m: '#a5463a', // mouth
  t: '#46b649', // tee
  T: '#2c8a3b', // tee shade
  p: '#8fdc7a', // tee print
  w: '#f6f6f0', // bib
  n: '#1d1d1d', // bib digits
};

export function buildAvatar(): string[] {
  const g: string[][] = Array.from({ length: N }, () => Array(N).fill('.'));
  const set = (x: number, y: number, c: string) => { if (x >= 0 && y >= 0 && x < N && y < N) g[y][x] = c; };
  const rect = (x: number, y: number, w: number, h: number, c: string) => {
    for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) set(i, j, c);
  };

  // tee: shoulders widen downward
  for (let y = 21; y < N; y++) {
    const hw = y === 21 ? 7 : y === 22 ? 10 : 13;
    rect(16 - hw, y, hw * 2, 1, 't');
    set(16 - hw, y, 'T'); set(15 + hw, y, 'T');
  }
  // sleeve seams + print stripes
  for (let y = 24; y < N; y++) { set(6, y, 'T'); set(25, y, 'T'); }
  for (let i = 0; i < 5; i++) { set(8 + i, 27 + (i % 2), 'p'); set(19 + i, 28 + (i % 2), 'p'); }
  // neck + collar
  rect(13, 19, 6, 2, 's');
  rect(13, 20, 6, 1, 'S');
  rect(13, 21, 6, 1, 's'); rect(14, 22, 4, 1, 's'); rect(15, 23, 2, 1, 's');
  // race bib
  rect(11, 26, 10, 6, 'w');
  rect(11, 26, 10, 1, 'T');
  // "VH" printed on the bib
  for (const [x, y] of [[12, 27], [14, 27], [12, 28], [14, 28], [13, 29], [13, 30],
    [16, 27], [16, 28], [16, 29], [16, 30], [18, 27], [18, 28], [18, 29], [18, 30], [17, 28]]) set(x, y, 'n');

  // head
  rect(9, 5, 14, 12, 's');
  rect(10, 17, 12, 1, 's');
  rect(11, 18, 10, 1, 's');
  rect(12, 19, 8, 1, 's');
  for (let y = 9; y < 17; y++) { set(9, y, 'S'); set(22, y, 'S'); }
  set(10, 17, 'S'); set(21, 17, 'S');
  rect(8, 11, 1, 3, 's'); rect(23, 11, 1, 3, 'S'); // ears
  // hair
  rect(12, 1, 8, 1, 'h');
  rect(10, 2, 12, 1, 'h');
  rect(9, 3, 14, 3, 'h');
  rect(9, 6, 1, 2, 'h'); rect(22, 6, 1, 2, 'h');
  // headband
  rect(8, 5, 16, 2, 'b');
  rect(8, 6, 16, 1, 'B');
  set(24, 6, 'B'); set(25, 7, 'B'); // knot tail
  // brows
  rect(11, 8, 3, 1, 'h'); rect(18, 8, 3, 1, 'h');
  // glasses
  rect(10, 10, 5, 1, 'g'); rect(17, 10, 5, 1, 'g');
  rect(10, 12, 5, 1, 'g'); rect(17, 12, 5, 1, 'g');
  set(10, 11, 'g'); set(14, 11, 'g'); set(17, 11, 'g'); set(21, 11, 'g');
  rect(15, 11, 2, 1, 'g');
  rect(11, 11, 3, 1, 'l'); rect(18, 11, 3, 1, 'l');
  set(12, 11, 'e'); set(19, 11, 'e');
  // nose + smile
  rect(15, 14, 2, 1, 'S');
  set(13, 16, 'm'); set(18, 16, 'm'); rect(14, 17, 4, 1, 'm');

  // ✌ hand on the right
  rect(26, 22, 3, 4, 's');            // forearm
  rect(25, 18, 4, 4, 's');            // palm
  set(28, 21, 'S'); set(25, 21, 'S');
  rect(25, 14, 1, 4, 's'); rect(24, 13, 1, 2, 's'); // index
  rect(27, 14, 1, 4, 's'); rect(28, 13, 1, 2, 's'); // middle
  rect(26, 26, 4, 2, 't');            // sleeve
  set(29, 26, 'T'); set(29, 27, 'T');

  // 1px outline around everything
  const out = g.map((r) => [...r]);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    if (g[y][x] !== '.') continue;
    const near = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => g[y + dy]?.[x + dx] && g[y + dy][x + dx] !== '.');
    if (near) out[y][x] = 'K';
  }
  return out.map((r) => r.join(''));
}
