/**
 * Media + state that must work with or without the motion layer:
 *  - videos: attach sources when in view (heroes after load + idle), play/pause by visibility, pause button,
 *    never load under reduced motion or Save-Data (the poster stays)
 *  - weld-dot seams fill when their section enters
 *  - product stage follows the row in view; "how it works" steps follow the card in view (phones)
 *  - SMIL dots in belt diagrams pause off-screen / under reduced motion
 */
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));
const root = document.documentElement;
const reduce = root.classList.contains('rm');
const conn = (navigator as any).connection;
/** Save-Data or a slow connection: keep posters, never fetch video. */
const saveData = root.classList.contains('sd') || /(^|-)(2g|3g)$/.test(conn?.effectiveType ?? '');
const idle = (cb: () => void) => ('requestIdleCallback' in window ? (window as any).requestIdleCallback(cb, { timeout: 1500 }) : setTimeout(cb, 400));
const loaded = new Promise<void>((res) => (document.readyState === 'complete' ? res() : addEventListener('load', () => res(), { once: true })));

interface VState { el: HTMLElement; video: HTMLVideoElement; ready: boolean; inView: boolean; userPaused: boolean; btns: HTMLButtonElement[] }

function attach(st: VState) {
  if (st.ready) return;
  st.ready = true;
  const k = st.el.dataset.k!;
  const sizes = (st.el.dataset.sizes || '1280').split(',').map(Number);
  const size = window.innerWidth >= 1100 && sizes.includes(1920) ? 1920 : 1280;
  for (const ext of ['webm', 'mp4'] as const) {
    const s = document.createElement('source');
    s.src = `/media/video/${k}-${size}.${ext}`;
    s.type = `video/${ext}`;
    st.video.appendChild(s);
  }
  st.video.addEventListener('playing', () => st.el.classList.add('is-playing'), { once: true });
  st.video.load();
}

function sync(st: VState) {
  const play = st.inView && !st.userPaused && !document.hidden;
  if (play) {
    attach(st);
    st.video.play().catch(() => { /* autoplay refused: poster stays */ });
  } else if (!st.video.paused) st.video.pause();
  st.btns.forEach((b) => {
    b.setAttribute('aria-pressed', String(st.userPaused));
    b.setAttribute('aria-label', st.userPaused ? b.dataset.lPlay || 'Play' : b.dataset.lPause || 'Pause');
    b.classList.toggle('is-paused', st.userPaused);
  });
}

function videos() {
  const els = $$('[data-video]');
  if (!els.length) return;
  if (reduce || saveData) { root.classList.add('no-video'); return; }
  const states: VState[] = els.map((el) => ({ el, video: el.querySelector('video')!, ready: false, inView: false, userPaused: false, btns: [] }));
  states.forEach((st) => {
    const own = st.el.querySelector<HTMLButtonElement>('[data-vbtn]');
    if (own) st.btns.push(own);
    const heroSec = st.el.closest('section[data-hero]');
    const hb = heroSec?.querySelector<HTMLButtonElement>('[data-vbtn-for="hero"]');
    if (hb) st.btns.push(hb);
    st.btns.forEach((b) => {
      b.hidden = false;
      b.addEventListener('click', () => { st.userPaused = !st.userPaused; sync(st); });
    });
  });
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const st = states.find((s) => s.el === e.target);
      if (!st) return;
      st.inView = e.isIntersecting;
      if (st.el.hasAttribute('data-hero') && !st.ready && st.inView) {
        loaded.then(() => idle(() => sync(st)));
        return;
      }
      sync(st);
    });
  }, { rootMargin: '150px 0px', threshold: 0.01 });
  states.forEach((st) => io.observe(st.el));
  document.addEventListener('visibilitychange', () => states.forEach(sync));
}

function seams() {
  const list = $$('.seam');
  if (reduce || !('IntersectionObserver' in window)) { list.forEach((s) => s.classList.add('is-on')); return; }
  root.classList.add('seams');
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-on'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  list.forEach((s) => io.observe(s));
}

function stage() {
  const rows = $$('[data-line]');
  const imgs = $$('[data-stage-img]');
  const n = document.querySelector<HTMLElement>('[data-stage-n]');
  if (!rows.length || !imgs.length) return;
  const set = (i: number) => {
    rows.forEach((r, k) => r.classList.toggle('is-on', k === i));
    imgs.forEach((im, k) => im.classList.toggle('is-on', k === i));
    if (n) n.textContent = String(i + 1).padStart(2, '0');
  };
  set(0);
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) set(rows.indexOf(e.target as HTMLElement)); }), { rootMargin: '-45% 0px -45% 0px' });
  rows.forEach((r) => io.observe(r));
}

/** Phones and reduced motion: the diagram sticks while the step cards scroll; highlight the card in view. */
function howSteps() {
  const sec = document.querySelector<HTMLElement>('[data-how]');
  if (!sec) return;
  const steps = $$('[data-step]', sec);
  const dg = sec.querySelector<SVGSVGElement>('[data-dg]');
  const mq = window.matchMedia('(min-width: 1024px) and (pointer: fine)');
  const set = (k: number) => {
    steps.forEach((s, i) => s.classList.toggle('is-on', i === k));
    if (dg) dg.dataset.hi = String(k + 1);
  };
  const io = new IntersectionObserver((es) => {
    if (mq.matches && !reduce) return; // desktop: the pinned timeline drives the steps
    es.forEach((e) => { if (e.isIntersecting) set(steps.indexOf(e.target as HTMLElement)); });
  }, { rootMargin: '-55% 0px -35% 0px' });
  steps.forEach((s) => io.observe(s));
  if (reduce && mq.matches && dg) dg.dataset.hi = 'all';
}

function diagrams() {
  const svgs = $$<SVGSVGElement>('[data-dg]');
  if (!svgs.length) return;
  if (reduce) { svgs.forEach((s) => s.pauseAnimations?.()); return; }
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    const s = e.target as SVGSVGElement;
    if (e.isIntersecting) s.unpauseAnimations?.(); else s.pauseAnimations?.();
  }));
  svgs.forEach((s) => { s.pauseAnimations?.(); io.observe(s); });
}

function dims() {
  const list = $$('[data-dims]');
  if (reduce || !('IntersectionObserver' in window)) { list.forEach((d) => d.classList.add('is-drawn')); return; }
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { setTimeout(() => e.target.classList.add('is-drawn'), 450); io.unobserve(e.target); } }), { threshold: 0.3 });
  list.forEach((d) => io.observe(d));
}

export function initMedia() {
  videos();
  dims();
  seams();
  stage();
  howSteps();
  diagrams();
}
