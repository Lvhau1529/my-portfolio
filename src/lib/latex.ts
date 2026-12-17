// Builds a single-file version of a resume: the harvardcv class is inlined into the
// preamble, so the .tex compiles on its own (copy-paste into Overleaf works).
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

export function standaloneTex(name: 'cv-vi.tex' | 'cv-en.tex'): string {
  const tex = readFileSync(resolve('cv', name), 'utf-8');
  const cls = readFileSync(resolve('cv', 'harvardcv.cls'), 'utf-8')
    .replace(/^\\NeedsTeXFormat[^\n]*\n/m, '')
    .replace(/^\\ProvidesClass[^\n]*\n/m, '')
    .replace(/^\\LoadClass[^\n]*\n/m, '');
  const head = [
    '% Single-file build: the harvardcv class is included below, no other .tex/.cls needed.',
    '% Compile with XeLaTeX (Overleaf: Menu > Settings > Compiler > XeLaTeX).',
    '% Optional: upload photo.jpg next to this file; without it the CV is built without a photo.',
    '\\documentclass[10pt]{article}',
    '\\makeatletter',
    cls.trim(),
    '\\makeatother',
  ].join('\n');
  return tex.replace(/^\\documentclass\{harvardcv\}\s*$/m, () => head);
}
