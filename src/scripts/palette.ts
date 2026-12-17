// Ctrl/⌘ + K command palette.

export interface Cmd { id: string; label: string; group: string; hint?: string; keywords?: string }

const fold = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');

export function initPalette(cmds: Cmd[], run: (id: string) => void, opts: { empty: string }) {
  const dlg = document.querySelector<HTMLDialogElement>('[data-pal]');
  if (!dlg) return { open: () => {} };
  const input = dlg.querySelector<HTMLInputElement>('[data-pal-input]')!;
  const list = dlg.querySelector<HTMLUListElement>('[data-pal-list]')!;
  let shown: Cmd[] = [];
  let sel = 0;

  function render() {
    const q = fold(input.value.trim());
    const words = q.split(/\s+/).filter(Boolean);
    shown = cmds.filter((c) => {
      const hay = fold(`${c.label} ${c.group} ${c.keywords ?? ''}`);
      return words.every((w) => hay.includes(w));
    });
    // when nothing typed, keep the list short: hide the long tech-filter group
    if (!words.length) shown = shown.filter((c) => !c.id.startsWith('filter:') || c.id === 'filter:Vue 3' || c.id === 'filter:React');
    sel = Math.min(sel, Math.max(0, shown.length - 1));
    list.replaceChildren();
    if (!shown.length) {
      const li = document.createElement('li');
      li.className = 'pal__empty';
      li.textContent = opts.empty;
      list.append(li);
      return;
    }
    let lastGroup = '';
    shown.forEach((c, i) => {
      if (c.group !== lastGroup) {
        const g = document.createElement('li');
        g.className = 'pal__group';
        g.setAttribute('role', 'presentation');
        g.textContent = c.group;
        list.append(g);
        lastGroup = c.group;
      }
      const li = document.createElement('li');
      li.className = 'pal__item';
      li.id = `pal-${i}`;
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', String(i === sel));
      li.dataset.i = String(i);
      const label = document.createElement('span');
      label.textContent = c.label;
      li.append(label);
      if (c.hint) {
        const h = document.createElement('kbd');
        h.textContent = c.hint;
        li.append(h);
      }
      list.append(li);
    });
    input.setAttribute('aria-activedescendant', `pal-${sel}`);
    list.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }

  function open() {
    if (dlg!.open) return;
    input.value = '';
    sel = 0;
    render();
    dlg!.showModal();
    document.documentElement.classList.add('pal-open');
    requestAnimationFrame(() => input.focus());
  }
  function close() {
    dlg!.close();
  }
  dlg.addEventListener('close', () => document.documentElement.classList.remove('pal-open'));
  function exec(i: number) {
    const c = shown[i];
    if (!c) return;
    close();
    run(c.id);
  }

  input.addEventListener('input', () => { sel = 0; render(); });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); sel = (sel + 1) % Math.max(1, shown.length); render(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sel = (sel - 1 + shown.length) % Math.max(1, shown.length); render(); }
    else if (e.key === 'Enter') { e.preventDefault(); exec(sel); }
  });
  list.addEventListener('click', (e) => {
    const li = (e.target as HTMLElement).closest<HTMLElement>('.pal__item');
    if (li) exec(Number(li.dataset.i));
  });
  list.addEventListener('pointermove', (e) => {
    const li = (e.target as HTMLElement).closest<HTMLElement>('.pal__item');
    if (li && Number(li.dataset.i) !== sel) { sel = Number(li.dataset.i); render(); }
  });
  dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });

  addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (dlg.open) close(); else open();
    }
  });
  document.querySelectorAll('[data-pal-open]').forEach((b) => b.addEventListener('click', open));
  return { open };
}
