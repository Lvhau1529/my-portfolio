// Tech filter across the whole page + glossary cards on keywords.

interface FilterOpts {
  aliases: Record<string, string[]>;
  labels: { filtering: string; places: string; none: string; clear: string; prev: string; next: string };
  scrollTo: (el: HTMLElement) => void;
}

const fold = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
const $$ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => Array.from(el.querySelectorAll<T>(s));

export function initFilter({ aliases, labels, scrollTo }: FilterOpts) {
  const bar = document.querySelector<HTMLElement>('[data-filterbar]');
  const barName = bar?.querySelector<HTMLElement>('[data-fb-name]');
  const barCount = bar?.querySelector<HTMLElement>('[data-fb-count]');
  let active: string | null = null;
  let matches: HTMLElement[] = [];
  let idx = -1;

  const needles = (skill: string) =>
    [...new Set([skill, skill.replace(/\s*\(.*?\)\s*/g, ''), ...(aliases[skill] ?? [])].map((s) => fold(s.trim())).filter(Boolean))];
  const techsMatch = (el: HTMLElement, skill: string) =>
    (el.dataset.techs ?? '').split('|').some((t) => fold(t) === fold(skill));
  const textMatch = (el: HTMLElement, ns: string[]) => {
    const txt = fold(el.textContent ?? '');
    return ns.some((n) => new RegExp(`(^|[^a-z0-9])${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z0-9]|$)`).test(txt));
  };

  function set(skill: string | null, opts: { jump?: boolean } = {}) {
    const body = document.body;
    $$('.is-match, .is-hit').forEach((el) => el.classList.remove('is-match', 'is-hit'));
    $$('[data-filter].is-on').forEach((el) => el.classList.remove('is-on'));
    active = skill;
    matches = [];
    idx = -1;
    if (!skill) {
      body.classList.remove('is-filtering');
      bar?.setAttribute('hidden', '');
      window.dispatchEvent(new CustomEvent('filterchange', { detail: null }));
      return;
    }
    const ns = needles(skill);
    body.classList.add('is-filtering');
    $$('[data-fbox]').forEach((box) => {
      let hit = techsMatch(box, skill);
      $$('[data-ftext]', box).forEach((line) => {
        if (techsMatch(line, skill) || textMatch(line, ns)) {
          line.classList.add('is-hit');
          hit = true;
        }
      });
      if (hit) {
        box.classList.add('is-match');
        matches.push(box);
      }
    });
    $$(`[data-filter]`).forEach((b) => { if (b.dataset.filter === skill) b.classList.add('is-on'); });
    if (bar && barName && barCount) {
      barName.textContent = skill;
      barCount.textContent = matches.length ? `${matches.length} ${labels.places}` : labels.none;
      bar.removeAttribute('hidden');
    }
    window.dispatchEvent(new CustomEvent('filterchange', { detail: skill }));
    if (opts.jump && matches[0]) { idx = 0; scrollTo(matches[0]); }
  }

  const step = (d: number) => {
    if (!matches.length) return;
    idx = (idx + d + matches.length) % matches.length;
    scrollTo(matches[idx]);
  };

  document.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-filter]');
    if (b) set(active === b.dataset.filter ? null : b.dataset.filter!);
  });
  bar?.querySelector('[data-fb-prev]')?.addEventListener('click', () => step(-1));
  bar?.querySelector('[data-fb-next]')?.addEventListener('click', () => step(1));
  bar?.querySelector('[data-fb-clear]')?.addEventListener('click', () => set(null));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && active && !document.querySelector('dialog[open]')) set(null); });

  return { set, get: () => active };
}

/* ------------------------------------------------------------------ */
interface TermData { title: string; kind: string; desc: string; skill?: string }

export function initTerms(data: Record<string, TermData>, onFilter: (skill: string) => void, labels: { filterBy: string }) {
  const card = document.querySelector<HTMLElement>('[data-termcard]');
  if (!card) return;
  const elKind = card.querySelector<HTMLElement>('[data-tc-kind]')!;
  const elTitle = card.querySelector<HTMLElement>('[data-tc-title]')!;
  const elDesc = card.querySelector<HTMLElement>('[data-tc-desc]')!;
  const elBtn = card.querySelector<HTMLButtonElement>('[data-tc-filter]')!;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  let current: HTMLElement | null = null;
  let hideT = 0;
  let shownAt = 0;

  function show(btn: HTMLElement) {
    const d = data[btn.dataset.term!];
    if (!d) return;
    clearTimeout(hideT);
    current?.classList.remove('is-open');
    current = btn;
    btn.classList.add('is-open');
    elKind.textContent = d.kind;
    elTitle.textContent = d.title;
    elDesc.textContent = d.desc;
    if (d.skill) {
      elBtn.hidden = false;
      elBtn.textContent = `${labels.filterBy} ${d.skill}`;
      elBtn.dataset.skill = d.skill;
    } else elBtn.hidden = true;
    card.hidden = false;
    shownAt = scrollY;
    const r = btn.getBoundingClientRect();
    const cw = card.offsetWidth, ch = card.offsetHeight;
    const left = Math.min(innerWidth - cw - 12, Math.max(12, r.left + r.width / 2 - cw / 2));
    const above = r.top - ch - 12 > 70;
    const top = above ? r.top - ch - 10 : r.bottom + 10;
    card.style.transform = `translate(${left}px, ${top}px)`;
    card.dataset.side = above ? 'top' : 'bottom';
    card.classList.remove('is-in');
    void card.offsetWidth;
    card.classList.add('is-in');
  }
  function hide(now = false) {
    clearTimeout(hideT);
    const go = () => { card!.hidden = true; current?.classList.remove('is-open'); current = null; };
    if (now) go(); else hideT = window.setTimeout(go, 160);
  }

  document.addEventListener('pointerover', (e) => {
    if (!fine) return;
    const t = (e.target as HTMLElement).closest<HTMLElement>('.term');
    if (t) show(t);
  });
  document.addEventListener('pointerout', (e) => {
    if (!fine) return;
    const t = (e.target as HTMLElement).closest('.term');
    if (t && !card.contains(e.relatedTarget as Node)) hide();
  });
  card.addEventListener('pointerenter', () => clearTimeout(hideT));
  card.addEventListener('pointerleave', () => hide());
  document.addEventListener('focusin', (e) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>('.term');
    if (t) show(t);
  });
  document.addEventListener('click', (e) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>('.term');
    if (t) { if (current === t && !fine) hide(true); else show(t); return; }
    if (!card.contains(e.target as Node)) hide(true);
  });
  elBtn.addEventListener('click', () => { onFilter(elBtn.dataset.skill!); hide(true); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(true); });
  addEventListener('scroll', () => { if (!card.hidden && Math.abs(scrollY - shownAt) > 60) hide(true); }, { passive: true });
}
