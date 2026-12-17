import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { initField } from './field';
import { initRoute } from './route';
import { initFilter, initTerms } from './interact';
import { initPalette, type Cmd } from './palette';
import { initGame } from './game';
import { initPortrait } from './portrait';

gsap.registerPlugin(ScrollTrigger, SplitText);

const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const $ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => el.querySelector<T>(s) as T | null;
const $$ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => Array.from(el.querySelectorAll<T>(s));

/* ------------------------------------------------------------------ */
/* Smooth scroll                                                        */
/* ------------------------------------------------------------------ */
let lenis: Lenis | null = null;
let menuOpen = false;
if (!reduce) {
  lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis!.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

const scrollToHash = (hash: string) => {
  const target = hash === '#top' ? 0 : $(hash);
  if (target === null) return;
  if (lenis) lenis.scrollTo(target as HTMLElement | number, { offset: -20, duration: 1.4 });
  else if (target === 0) scrollTo({ top: 0 });
  else (target as HTMLElement).scrollIntoView();
};

document.addEventListener('click', (e) => {
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href*="#"]');
  if (!a) return;
  const url = new URL(a.href);
  if (url.pathname !== location.pathname || !url.hash) return;
  e.preventDefault();
  closeMenu();
  scrollToHash(url.hash);
  history.replaceState(null, '', url.hash);
});

/* ------------------------------------------------------------------ */
/* Header: hide on scroll down, progress, active link                   */
/* ------------------------------------------------------------------ */
const hdr = $('[data-hdr]');
const progress = $('[data-progress]');
let lastY = 0;
const onScroll = () => {
  const y = scrollY;
  const max = document.documentElement.scrollHeight - innerHeight;
  hdr?.classList.toggle('is-scrolled', y > 30);
  hdr?.classList.toggle('is-hidden', y > 400 && y > lastY && !menuOpen);
  progress?.style.setProperty('--p', String(max > 0 ? y / max : 0));
  lastY = y;
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

$$('[data-nav]').forEach((a) => {
  const sec = document.getElementById(a.dataset.nav!);
  if (!sec) return;
  ScrollTrigger.create({
    trigger: sec,
    start: 'top 50%',
    end: 'bottom 50%',
    onToggle: (self) => a.classList.toggle('is-active', self.isActive),
  });
});

/* ------------------------------------------------------------------ */
/* Mobile menu                                                          */
/* ------------------------------------------------------------------ */
const menuBtn = $<HTMLButtonElement>('[data-menu-btn]');
const menu = $('[data-menu]');
function closeMenu() {
  if (!menuOpen || !menu || !menuBtn) return;
  menuOpen = false;
  menu.classList.remove('is-open');
  menuBtn.setAttribute('aria-expanded', 'false');
  lenis?.start();
  setTimeout(() => { if (!menuOpen) menu.hidden = true; }, 700);
}
menuBtn?.addEventListener('click', () => {
  if (!menu) return;
  if (menuOpen) return closeMenu();
  menuOpen = true;
  menu.hidden = false;
  requestAnimationFrame(() => menu.classList.add('is-open'));
  menuBtn.setAttribute('aria-expanded', 'true');
  lenis?.stop();
  gsap.from($$('li', menu), { yPercent: 60, opacity: 0, stagger: 0.06, duration: 0.6, ease: 'power3.out', delay: 0.15 });
});
addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

/* ------------------------------------------------------------------ */
/* Theme toggle — circular reveal from the button                       */
/* ------------------------------------------------------------------ */
const themeBtn = $<HTMLButtonElement>('[data-theme-toggle]');
themeBtn?.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  const apply = () => {
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch {}
    window.dispatchEvent(new Event('themechange'));
  };
  const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
  if (!doc.startViewTransition || reduce) return apply();
  const r = themeBtn.getBoundingClientRect();
  const x = r.left + r.width / 2;
  const y = r.top + r.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const vt = doc.startViewTransition(apply);
  vt.ready.then(() => {
    root.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 700, easing: 'cubic-bezier(.7,0,.2,1)', pseudoElement: '::view-transition-new(root)' },
    );
  });
});
// follow the OS when the user never picked a theme
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
  try { if (localStorage.getItem('theme')) return; } catch {}
  root.dataset.theme = e.matches ? 'dark' : 'light';
  window.dispatchEvent(new Event('themechange'));
});

/* ------------------------------------------------------------------ */
/* Hero                                                                 */
/* ------------------------------------------------------------------ */
const field = $<HTMLCanvasElement>('[data-field]');
if (field) initField(field, { reduce });

// word rotator
const rot = $('[data-rotator]');
if (rot) {
  const words = $$('.rot__w', rot);
  let i = 0;
  if (!reduce && words.length > 1) {
    setInterval(() => {
      const cur = words[i];
      i = (i + 1) % words.length;
      cur.classList.remove('is-on');
      cur.classList.add('is-out');
      setTimeout(() => cur.classList.remove('is-out'), 600);
      words[i].classList.add('is-on');
    }, 2600);
  }
}

// intro timeline
const splits = $$('[data-split]');
const intro = gsap.timeline({ defaults: { ease: 'expo.out' } });
if (!reduce) {
  splits.forEach((el, idx) => {
    const s = SplitText.create(el, { type: 'chars', charsClass: 'char', mask: 'chars' });
    gsap.set(el, { opacity: 1 });
    intro.from(s.chars, { yPercent: 115, rotate: 6, duration: 1.3, stagger: 0.035 }, idx * 0.18);
  });
  intro.fromTo('[data-hero-in]', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, stagger: 0.08 }, 0.35);
} else {
  gsap.set(['[data-hero-in]', '[data-split]'], { opacity: 1 });
}

// counters
$$('[data-count]').forEach((el) => {
  const end = Number(el.dataset.count);
  if (reduce) return;
  const o = { v: 0 };
  intro.to(o, { v: end, duration: 1.6, ease: 'power3.out', onUpdate: () => { el.textContent = String(Math.round(o.v)); } }, 0.8);
});

// 8-bit portrait
const portrait = $('[data-portrait-frame]');
if (portrait) initPortrait(portrait, { reduce });

/* ------------------------------------------------------------------ */
/* Generic reveal                                                       */
/* ------------------------------------------------------------------ */
if (!reduce) {
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08, overwrite: true }),
  });

  // contact title — line mask reveal
  $$('[data-split-lines]').forEach((el, i) => {
    const s = SplitText.create(el, { type: 'lines,words', linesClass: 'line', mask: 'lines' });
    gsap.from(s.lines, {
      yPercent: 110, duration: 1.3, ease: 'expo.out', delay: i * 0.12,
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  });
}

/* ------------------------------------------------------------------ */
/* Career route — road + pixel runner                                   */
/* ------------------------------------------------------------------ */
const routeMap = $('[data-route]');
if (routeMap) {
  initRoute(routeMap, { reduce });
  if (!reduce) {
    $$('.cp__card', routeMap).forEach((card) => {
      gsap.from(card, {
        y: 60, opacity: 0, rotate: card.closest('.cp--left') ? -1.5 : 1.5, duration: 1.1, ease: 'expo.out',
        scrollTrigger: { trigger: card, start: 'top 88%', once: true },
      });
    });
  }
}

/* ------------------------------------------------------------------ */
/* Process — pinned pipeline on desktop                                 */
/* ------------------------------------------------------------------ */
const pipe = $('[data-pipe]');
if (pipe) {
  const stations = $$('[data-station]', pipe);
  const fill = $('[data-pipe-fill]', pipe);
  const packet = $('[data-packet]', pipe);
  const stepLabel = $('[data-packet-step]', pipe);
  const n = stations.length;
  const setStep = (p: number) => {
    const active = Math.min(n - 1, Math.floor(p * (n - 1) + 0.5));
    stations.forEach((s, i) => s.classList.toggle('is-on', i <= active));
    if (stepLabel) stepLabel.textContent = `${String(active + 1).padStart(2, '0')}/${String(n).padStart(2, '0')}`;
  };

  if (reduce) {
    stations.forEach((s) => s.classList.add('is-on'));
  } else {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 901px)', () => {
      const st = ScrollTrigger.create({
        trigger: pipe,
        start: 'top top',
        end: () => `+=${innerHeight * 1.6}`,
        pin: true,
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          fill?.style.setProperty('--pf', String(p));
          packet?.style.setProperty('--x', String(p));
          setStep(p);
        },
      });
      setStep(0);
      return () => st.kill();
    });
    mm.add('(max-width: 900px)', () => {
      const st = ScrollTrigger.create({
        trigger: $('.pipe__board', pipe),
        start: 'top 70%',
        end: 'bottom 60%',
        scrub: true,
        onUpdate: (self) => {
          fill?.style.setProperty('--pf', String(self.progress));
          setStep(self.progress);
        },
      });
      return () => st.kill();
    });
  }
}

/* ------------------------------------------------------------------ */
/* Cards: cursor spotlight                                              */
/* ------------------------------------------------------------------ */
if (finePointer) {
  $$('[data-spot]').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  // magnetic buttons
  $$('[data-magnetic]').forEach((el) => {
    const k = Number(el.dataset.strength ?? 0.3);
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * k);
      yTo((e.clientY - (r.top + r.height / 2)) * k);
    });
    el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
  });
}

/* ------------------------------------------------------------------ */
/* Skills — "where did I use this?"                                     */
/* ------------------------------------------------------------------ */
const panelName = $('[data-skill-name]');
const panelList = $('[data-skill-list]');
const chips = $$<HTMLButtonElement>('[data-skill]');
const showSkill = (chip: HTMLButtonElement) => {
  if (!panelName || !panelList) return;
  chips.forEach((c) => c.classList.toggle('is-peek', c === chip));
  const used: string[] = JSON.parse(chip.dataset.used || '[]');
  panelName.textContent = chip.dataset.skill!;
  panelList.replaceChildren(...used.map((u) => Object.assign(document.createElement('li'), { textContent: u })));
  if (!reduce) {
    gsap.fromTo(panelName, { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, ease: 'expo.out' });
    gsap.fromTo(panelList.children, { x: -12, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4, stagger: 0.05, ease: 'power3.out' });
  }
};
chips.forEach((chip) => {
  if (finePointer) chip.addEventListener('pointerenter', () => showSkill(chip));
  chip.addEventListener('focus', () => showSkill(chip));

});
if (chips[0]) {
  const first = chips.find((c) => c.dataset.skill === 'Vue 3') ?? chips[0];
  // pre-select one so the panel is never empty
  if (panelName && panelList) {
    panelName.textContent = first.dataset.skill!;
    panelList.replaceChildren(...JSON.parse(first.dataset.used || '[]').map((u: string) => Object.assign(document.createElement('li'), { textContent: u })));
  }
}

/* ------------------------------------------------------------------ */
/* Filter, glossary, command palette, game                              */
/* ------------------------------------------------------------------ */
const cfgEl = document.getElementById('app-config');
const cfg = cfgEl ? JSON.parse(cfgEl.textContent || '{}') : null;
const scrollToEl = (el: HTMLElement) => {
  if (lenis) lenis.scrollTo(el, { offset: -innerHeight * 0.25, duration: 1.2 });
  else el.scrollIntoView({ block: 'center' });
};

function toast(text: string) {
  const el = Object.assign(document.createElement('div'), { className: 'toast px', textContent: text });
  document.body.append(el);
  setTimeout(() => el.remove(), 1800);
}

if (cfg) {
  const filter = initFilter({ aliases: cfg.aliases, labels: cfg.labels, scrollTo: scrollToEl });
  initTerms(cfg.terms, (skill) => filter.set(skill, { jump: true }), { filterBy: cfg.labels.filterBy });

  const gameCanvas = $<HTMLCanvasElement>('[data-game]');
  const gotEl = $('[data-game-got]');
  const game = gameCanvas
    ? initGame(gameCanvas, (list) => { if (gotEl) gotEl.textContent = list.length ? list.join(' · ') : '—'; })
    : null;

  const email = $<HTMLButtonElement>('[data-copy]')?.dataset.copy ?? '';
  const langLink = $<HTMLAnchorElement>('.hdr__lang');
  const cvLink = $<HTMLAnchorElement>('a[download][href$=".pdf"]');
  const cvWeb = $<HTMLAnchorElement>('.ct__cv a:not([download])');
  const gh = $<HTMLAnchorElement>('a[href*="github.com/Lvhau1529"]');
  initPalette(cfg.cmds as Cmd[], (id) => {
    if (id.startsWith('go:')) return scrollToHash(id.slice(3));
    if (id.startsWith('filter:')) return filter.set(id.slice(7), { jump: true });
    switch (id) {
      case 'theme': themeBtn?.click(); return;
      case 'lang': if (langLink) location.href = langLink.href; return;
      case 'copy': navigator.clipboard?.writeText(email).then(() => toast(cfg.labels.copied)); return;
      case 'cv': cvLink?.click(); return;
      case 'cvweb': if (cvWeb) location.href = cvWeb.href; return;
      case 'github': if (gh) window.open(gh.href, '_blank', 'noopener'); return;
      case 'game': game?.focus(); return;
      case 'clear': filter.set(null); return;
    }
  }, { empty: cfg.labels.palEmpty });

  if (/Mac|iPhone|iPad/.test(navigator.platform)) $$('[data-kbd]').forEach((k) => { k.textContent = '⌘K'; });
}

/* ------------------------------------------------------------------ */
/* Copy e-mail                                                          */
/* ------------------------------------------------------------------ */
$$<HTMLButtonElement>('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy!);
      btn.textContent = btn.dataset.done!;
      btn.classList.add('is-done');
      setTimeout(() => { btn.textContent = btn.dataset.label!; btn.classList.remove('is-done'); }, 1800);
    } catch {
      location.href = `mailto:${btn.dataset.copy}`;
    }
  });
});

// fonts change metrics → recalc triggers once loaded
document.fonts?.ready.then(() => ScrollTrigger.refresh());
(window as unknown as { __ready: boolean }).__ready = true;
