// Builds the LaTeX resumes in cv/ with XeLaTeX and copies them to public/files/.
// Usage: pnpm cv:pdf   (needs MiKTeX or TeX Live; xelatex on PATH or the default MiKTeX user install)
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const candidates = [
  process.env.XELATEX,
  process.env.LOCALAPPDATA && join(process.env.LOCALAPPDATA, 'Programs/MiKTeX/miktex/bin/x64/xelatex.exe'),
  'C:/Program Files/MiKTeX/miktex/bin/x64/xelatex.exe',
  'xelatex',
].filter(Boolean);
const xelatex = candidates.find((c) => c === 'xelatex' || existsSync(c));

const cvDir = resolve('cv');
const out = resolve('public/files');
mkdirSync(out, { recursive: true });
const jobs = [
  ['cv-vi', 'Hau-Le-CV-Frontend-VI.pdf'],
  ['cv-en', 'Hau-Le-Resume-Frontend-EN.pdf'],
];
for (const [name, file] of jobs) {
  execFileSync(xelatex, ['-interaction=nonstopmode', '-halt-on-error', `${name}.tex`], { cwd: cvDir, stdio: 'ignore' });
  copyFileSync(join(cvDir, `${name}.pdf`), join(out, file));
  console.log('PDF  ', file);
}
