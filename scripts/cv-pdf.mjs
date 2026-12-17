// Renders the OG share images (public/og-*.png) with a locally installed Chrome/Edge.
// The resume PDFs come from LaTeX now: see scripts/cv-latex.mjs.
// Usage: pnpm build && pnpm og   (starts `astro preview` itself)
import { spawn, execFileSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const browsers = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);
const chrome = browsers.find((p) => existsSync(p));
if (!chrome) throw new Error('No Chrome/Edge found — set CHROME_PATH');

const PORT = 4399;
const base = `http://localhost:${PORT}`;
const out = resolve('public/files');
mkdirSync(out, { recursive: true });

const server = spawn(process.platform === 'win32' ? 'pnpm.cmd' : 'pnpm', ['astro', 'preview', '--port', String(PORT)], { shell: true, stdio: 'ignore' });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
for (let i = 0; i < 40; i++) {
  try { if ((await fetch(base)).ok) break; } catch {}
  await wait(500);
}

const run = (args) => execFileSync(chrome, ['--headless=new', '--disable-gpu', '--no-first-run', '--hide-scrollbars', ...args], { stdio: 'ignore' });
const jobs = [];
try {
  for (const [path, file] of jobs) {
    run([`--print-to-pdf=${resolve(out, file)}`, '--no-pdf-header-footer', '--virtual-time-budget=4000', `${base}/${path}`]);
    console.log('PDF  ', file);
  }
  for (const lang of ['vi', 'en']) {
    run([`--screenshot=${resolve('public', `og-${lang}.png`)}`, '--window-size=1200,630', '--virtual-time-budget=3000', `${base}/og/${lang}/`]);
    console.log('OG   ', `og-${lang}.png`);
  }
} finally {
  server.kill();
  if (process.platform === 'win32') try { execFileSync('taskkill', ['/pid', String(server.pid), '/t', '/f'], { stdio: 'ignore' }); } catch {}
}
