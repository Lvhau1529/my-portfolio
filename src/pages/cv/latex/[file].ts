// Serves the current LaTeX sources of the resume, read from cv/ at build time:
//   /cv/latex/cv-vi.tex   /cv/latex/cv-en.tex   /cv/latex/harvardcv.cls   /cv/latex/photo.jpg
import type { APIRoute, GetStaticPaths } from 'astro';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { standaloneTex } from '../../../lib/latex';

export const LATEX_FILES = ['cv-vi.tex', 'cv-en.tex', 'harvardcv.cls', 'photo.jpg'] as const;

export const getStaticPaths: GetStaticPaths = () => LATEX_FILES.map((file) => ({ params: { file } }));

export const GET: APIRoute = ({ params }) => {
  const file = params.file as string;
  // .tex files are served self-contained (class inlined); the rest as-is
  const body = file.endsWith('.tex') ? standaloneTex(file as 'cv-vi.tex' | 'cv-en.tex') : readFileSync(resolve('cv', file));
  const type = file.endsWith('.jpg') ? 'image/jpeg' : 'text/plain; charset=utf-8';
  return new Response(body, { headers: { 'Content-Type': type } });
};
