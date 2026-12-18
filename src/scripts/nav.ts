/** Header, mega menus, mobile sheet, WeChat modal, copy toast, sticky bar, language switch, FAQ animation. */
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));

export function initNav() {
  header();
  dropdowns();
  sheet();
  wechat();
  stickyBar();
  langSwitch();
  faqAnim();
  prefillLinks();
}

function header() {
  const hdr = $('[data-hdr]');
  if (!hdr) return;
  const bar = $<HTMLElement>('[data-progress]');
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const y = window.scrollY;
    hdr.classList.toggle('is-solid', y > 80);
    if (bar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    }
  };
  onScroll();
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
}

function dropdowns() {
  const items = $$('[data-dd]');
  const close = (except?: Element) => items.forEach((it) => { if (it !== except) { it.dataset.open = 'false'; $('button', it)?.setAttribute('aria-expanded', 'false'); } });
  items.forEach((it) => {
    const btn = $<HTMLButtonElement>('button', it)!;
    // menu thumbnails load on first open, not with the page
    const hydrate = () => it.querySelectorAll<HTMLElement>('[data-srcset], [data-src]').forEach((el) => {
      if (el.dataset.srcset) { el.setAttribute('srcset', el.dataset.srcset); delete el.dataset.srcset; }
      if (el.dataset.src) { el.setAttribute('src', el.dataset.src); delete el.dataset.src; }
    });
    const set = (open: boolean) => { if (open) hydrate(); it.dataset.open = String(open); btn.setAttribute('aria-expanded', String(open)); };
    btn.addEventListener('pointerenter', hydrate, { once: true });
    btn.addEventListener('focus', hydrate, { once: true });
    // A mouse user has already opened the menu by pointing at it, so their click must not flip it
    // shut: for mouse, click only opens. Keyboard and touch clicks toggle.
    let lastPointer = '';
    btn.addEventListener('pointerdown', (e) => { lastPointer = e.pointerType; });
    btn.addEventListener('click', (e) => {
      const mouse = (e as PointerEvent).pointerType === 'mouse' || (lastPointer === 'mouse' && e.detail > 0);
      lastPointer = '';
      const o = mouse ? true : it.dataset.open !== 'true';
      close(it); set(o);
    });
    let t: number | undefined;
    it.addEventListener('pointerenter', (e) => { if ((e as PointerEvent).pointerType === 'mouse') { clearTimeout(t); close(it); set(true); } });
    it.addEventListener('pointerleave', (e) => { if ((e as PointerEvent).pointerType === 'mouse') t = window.setTimeout(() => set(false), 180); });
    it.addEventListener('keydown', (e) => { if ((e as KeyboardEvent).key === 'Escape') { set(false); btn.focus(); } });
    it.addEventListener('focusout', (e) => { if (!it.contains((e as FocusEvent).relatedTarget as Node)) set(false); });
  });
  document.addEventListener('click', (e) => { if (!(e.target as Element).closest('[data-dd]')) close(); });
}

function sheet() {
  const s = $('[data-sheet]');
  const burger = $<HTMLButtonElement>('[data-burger]');
  if (!s || !burger) return;
  const others = () => [$('main'), $('[data-hdr]'), $('[data-footer]'), $('[data-cta-band]'), $('[data-mbar]')].filter(Boolean) as HTMLElement[];
  const open = () => {
    s.hidden = false;
    // focus only once the sheet is visible (it is visibility:hidden until .is-open lands)
    requestAnimationFrame(() => { s.classList.add('is-open'); requestAnimationFrame(() => $<HTMLElement>('[data-sheet-close]', s)?.focus()); });
    document.body.classList.add('menu-open');
    document.body.style.overflow = 'hidden';
    burger.setAttribute('aria-expanded', 'true');
    others().forEach((el) => el.setAttribute('inert', ''));
  };
  const close = () => {
    s.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    document.body.style.overflow = '';
    burger.setAttribute('aria-expanded', 'false');
    others().forEach((el) => el.removeAttribute('inert'));
    setTimeout(() => { if (!s.classList.contains('is-open')) s.hidden = true; }, 420);
    burger.focus();
  };
  burger.addEventListener('click', open);
  $('[data-sheet-close]', s)?.addEventListener('click', close);
  s.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') trap(e, s);
  });
  $$('a', s).forEach((a) => a.addEventListener('click', () => close()));
}

function trap(e: KeyboardEvent, root: HTMLElement) {
  const f = $$<HTMLElement>('a[href], button:not([disabled]), summary, input, select, textarea, [tabindex]:not([tabindex="-1"])', root).filter((el) => el.offsetParent !== null);
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}

function wechat() {
  const dlg = $<HTMLDialogElement>('[data-wechat-modal]');
  if (!dlg) return;
  let trigger: HTMLElement | null = null;
  document.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-wechat]');
    if (!b) return;
    trigger = b;
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    $<HTMLElement>('[data-close]', dlg)?.focus();
  });
  $('[data-close]', dlg)?.addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => trigger?.focus());
  const toast = $('[data-toast]');
  $$('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    const v = b.dataset.copy || '';
    try { await navigator.clipboard.writeText(v); } catch {
      const ta = document.createElement('textarea'); ta.value = v; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch { /* ignore */ }
      ta.remove();
    }
    if (toast) { toast.textContent = toast.dataset.copied || 'Copied'; toast.classList.add('is-on'); setTimeout(() => toast.classList.remove('is-on'), 1800); }
  }));
}

function stickyBar() {
  const bar = $('[data-mbar]');
  if (!bar) return;
  const forms = $$('[data-quote-form]');
  const visible = new Set<Element>();
  if ('IntersectionObserver' in window && forms.length) {
    const io = new IntersectionObserver((es) => {
      es.forEach((en) => (en.isIntersecting ? visible.add(en.target) : visible.delete(en.target)));
      bar.classList.toggle('is-hidden', visible.size > 0);
    }, { threshold: 0.15 });
    forms.forEach((f) => io.observe(f));
  }
  // hide while typing (virtual keyboard open)
  document.addEventListener('focusin', (e) => { if ((e.target as Element).matches('input, textarea, select')) bar.classList.add('is-hidden'); });
  document.addEventListener('focusout', () => { if (!visible.size) bar.classList.remove('is-hidden'); });
}

function langSwitch() {
  $$<HTMLAnchorElement>('[data-lang-switch]').forEach((a) => a.addEventListener('click', () => {
    try { localStorage.setItem('scs-lang', a.hreflang); } catch { /* storage blocked */ }
    if (location.hash) a.href = a.href.split('#')[0] + location.hash;
  }));
}

function faqAnim() {
  const reduce = document.documentElement.classList.contains('rm');
  $$<HTMLDetailsElement>('[data-acc] details').forEach((d) => {
    const s = $('summary', d)!;
    const body = $<HTMLElement>('.acc__a', d)!;
    if (d.open) d.classList.add('is-open');
    s.addEventListener('click', (e) => {
      e.preventDefault();
      if (d.open) {
        d.classList.remove('is-open');
        if (reduce) { d.open = false; return; }
        const done = () => { if (!d.classList.contains('is-open')) d.open = false; };
        body.addEventListener('transitionend', done, { once: true });
        setTimeout(done, 450);
      } else {
        d.open = true;
        requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add('is-open')));
      }
    });
  });
}

/** Links/buttons with data-prefill="pp" open the contact form with the product chip checked. */
function prefillLinks() {
  const params = new URLSearchParams(location.search);
  const p = params.get('product');
  const msg = params.get('message');
  const form = $<HTMLFormElement>('#quote-form');
  if (form && p) p.split(',').forEach((v) => { const cb = form.querySelector<HTMLInputElement>(`input[name="product"][value="${CSS.escape(v)}"]`); if (cb) cb.checked = true; });
  if (form && msg) { const ta = form.querySelector<HTMLTextAreaElement>('textarea[name="message"]'); if (ta) ta.value = msg; }
  if (form) ['tiers', 'row_length', 'rows', 'belt_width'].forEach((k) => { const v = params.get(k); const el = form.querySelector<HTMLInputElement>(`[name="${k}"]`); if (v && el) el.value = v; });
}
