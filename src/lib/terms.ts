import { terms, type Lang } from '../data/profile';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const reEsc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const spellings = terms
  .flatMap((t) => t.match.map((m) => ({ m, key: t.key })))
  .sort((a, b) => b.m.length - a.m.length);
const byText = new Map(spellings.map((s) => [s.m, s.key]));
// word-ish boundaries that also work next to Vietnamese letters
const re = new RegExp(`(?<![\\p{L}\\p{N}])(${spellings.map((s) => reEsc(esc(s.m))).join('|')})(?![\\p{L}\\p{N}])`, 'gu');

/**
 * Escape `text` and wrap glossary words in a focusable button.
 * Each term is wrapped once per call so paragraphs don't turn into link soup.
 */
export function withTerms(text: string, _lang?: Lang, seen: Set<string> = new Set()): string {
  return esc(text).replace(re, (m) => {
    const key = byText.get(m.replace(/&amp;/g, '&'));
    if (!key || seen.has(key)) return m;
    seen.add(key);
    return `<button type="button" class="term" data-term="${key}">${m}</button>`;
  });
}
