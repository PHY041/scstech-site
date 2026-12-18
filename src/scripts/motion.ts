/**
 * Motion layer (loaded after idle, never under prefers-reduced-motion): Lenis smooth wheel scrolling +
 * GSAP ScrollTrigger choreography. Only transform / opacity / clip-path are animated.
 * Above-the-fold copy is never hidden waiting for this file: the hero intro is CSS (global.css `rise`).
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));
const EXPO = 'expo.out';
const desktop = '(min-width: 1024px) and (pointer: fine)';

function smooth(): Lenis | null {
  if (!window.matchMedia('(pointer: fine)').matches) return null; // touch keeps native scrolling
  const lenis = new Lenis({ duration: 1.1, easing: (t: number) => 1 - Math.pow(1 - t, 4), smoothWheel: true, syncTouch: false });
  (window as any).__lenis = lenis;
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  // in-page anchors glide (header height offset)
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href')!;
    if (id.length < 2) return;
    const el = document.querySelector<HTMLElement>(id);
    if (!el) return;
    e.preventDefault();
    lenis.scrollTo(el, { offset: -72, duration: 1.4 });
    history.replaceState(null, '', id);
  });
  // stop smooth scrolling while the menu sheet or a dialog is open
  new MutationObserver(() => (document.body.classList.contains('menu-open') ? lenis.stop() : lenis.start())).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  return lenis;
}

function ticker(lenis: Lenis | null) {
  const track = $('[data-ticker]');
  if (!track || !track.getAnimations) return;
  const anim = track.getAnimations()[0];
  if (!anim) return;
  let boost = 0;
  gsap.ticker.add(() => {
    const v = lenis ? lenis.velocity : 0;
    boost += (Math.max(-40, Math.min(40, v)) * 0.08 - boost) * 0.06; // eases back over ~0.6 s
    anim.playbackRate = 1 + boost;
  });
}

function below(el: Element) { return el.getBoundingClientRect().top > window.innerHeight * 0.9; }

function reveals() {
  const groups = new Map<Element, HTMLElement[]>();
  $$('[data-reveal]').filter(below).forEach((el) => {
    const p = el.parentElement!;
    if (!groups.has(p)) groups.set(p, []);
    groups.get(p)!.push(el);
  });
  groups.forEach((els) => {
    gsap.set(els, { opacity: 0, y: 26 });
    ScrollTrigger.batch(els, { start: 'top 88%', once: true, onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: 0.85, ease: EXPO, stagger: 0.08, overwrite: true }) });
  });
  $$('.h2, .display, .ss__t, .weld__q, .tiers__k, .film__line').filter(below).forEach((h) => {
    gsap.from(h, { y: 34, opacity: 0, duration: 0.9, ease: EXPO, scrollTrigger: { trigger: h, start: 'top 90%', once: true } });
  });
  // photos wipe up into their frames
  $$('.ss__fig .media__frame, .figrow .media__frame, .proc__figs .media__frame, .weld__card .media__frame, .stmt__fig .media__frame').filter(below).forEach((f) => {
    gsap.fromTo(f, { clipPath: 'inset(12% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.1, ease: EXPO, scrollTrigger: { trigger: f, start: 'top 92%', once: true } });
  });
}

function hero() {
  const media = $('[data-hero-media]');
  const sec = $('[data-hero]');
  if (media && sec) {
    gsap.to(media, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero__in', { yPercent: -10, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: sec, start: '45% top', end: 'bottom top', scrub: true } });
  }
  $$('[data-phero] .phero__media').forEach((m) => {
    gsap.to(m, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: m.closest('[data-phero]')!, start: 'top top', end: 'bottom top', scrub: true } });
  });
}

function statement(mm: gsap.MatchMedia) {
  const st = $('[data-words]');
  if (!st) return;
  const words = st.textContent!.trim().split(/(\s+)/);
  const cjk = /[㐀-鿿]/.test(st.textContent!);
  const parts = cjk ? Array.from(st.textContent!.trim()) : words;
  st.innerHTML = parts.map((w) => (/^\s+$/.test(w) ? w : `<span class="w">${w}</span>`)).join('');
  const spans = $$('.w', st);
  mm.add('(min-width: 900px)', () => {
    // one statement only, and it finishes early (within ~40% of the section's travel) so it is rarely half-grey
    gsap.fromTo(spans, { opacity: 0.32 }, { opacity: 1, ease: 'none', stagger: 0.12, scrollTrigger: { trigger: st, start: 'top 88%', end: 'top 52%', scrub: 0.3 } });
  });
  mm.add('(max-width: 899px)', () => {
    gsap.from(st, { y: 24, opacity: 0, duration: 0.9, ease: EXPO, scrollTrigger: { trigger: st, start: 'top 88%', once: true } });
  });
}

function how(mm: gsap.MatchMedia) {
  const sec = $('[data-how]');
  if (!sec) return;
  const pin = $('[data-how-pin]', sec)!;
  const steps = $$('[data-step]', sec);
  const dg = $<SVGSVGElement>('[data-dg]', sec);
  const bg = $('[data-how-bg]', sec);
  mm.add(desktop, () => {
    sec.classList.add('is-pinned');
    let cur = -1;
    const set = (k: number) => {
      if (k === cur) return;
      cur = k;
      steps.forEach((s, i) => s.classList.toggle('is-on', i === k));
      if (dg) dg.dataset.hi = String(k + 1);
    };
    set(0);
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: pin, start: 'top top', end: '+=140%', pin: true, scrub: 0.4, anticipatePin: 1,
        onUpdate: (s) => set(s.progress < 0.34 ? 0 : s.progress < 0.67 ? 1 : 2),
      },
    });
    if (bg) tl.fromTo(bg, { scale: 1 }, { scale: 1.18, ease: 'none' }, 0);
    return () => sec.classList.remove('is-pinned');
  });
}

function bands() {
  [['[data-tiers-media]', '.tiers'], ['[data-weld-media]', '.weld']].forEach(([m, s]) => {
    const media = $(m), sec = $(s);
    if (media && sec) gsap.fromTo(media, { scale: 1.1 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

function stations(mm: gsap.MatchMedia) {
  $$('[data-stations]').forEach((box) => {
    const fill = $('[data-fill]', box)!;
    const st = $$('[data-station]', box);
    const update = (p: number) => st.forEach((el, i) => el.classList.toggle('is-on', p >= i / st.length + 0.02 || p > 0.98));
    mm.add('(min-width: 900px)', () => {
      gsap.fromTo(fill, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: box, start: 'top 75%', end: 'bottom 55%', scrub: 0.4, onUpdate: (s) => update(s.progress) } });
    });
    mm.add('(max-width: 899px)', () => {
      gsap.fromTo(fill, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: box, start: 'top 70%', end: 'bottom 60%', scrub: 0.4, onUpdate: (s) => update(s.progress) } });
    });
  });
}

function strips(mm: gsap.MatchMedia) {
  mm.add(desktop, () => {
    $$('[data-strip]').forEach((strip) => {
      const track = $('[data-strip-track]', strip)!;
      strip.classList.add('is-driven');
      const dist = () => Math.max(0, track.scrollWidth - strip.clientWidth);
      gsap.fromTo(track, { x: () => dist() * 0.08 }, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: strip, start: 'top bottom', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true } });
    });
    return () => $$('[data-strip]').forEach((s) => s.classList.remove('is-driven'));
  });
}

/** Deep links (/#quote, /#calculator): the pinned "How the belt works" section adds its spacer after the browser has
 * already jumped to the anchor, which leaves the jump ~1,200 px short. Re-apply the hash once pins exist and again on load. */
function honourHash(lenis: Lenis | null) {
  const go = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const el = document.getElementById(id);
    if (!el) return;
    ScrollTrigger.refresh();
    const y = el.getBoundingClientRect().top + window.scrollY - 72;
    if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
    else window.scrollTo(0, y);
  };
  if (!location.hash) return;
  requestAnimationFrame(go);
  if (document.readyState === 'complete') setTimeout(go, 400);
  else addEventListener('load', () => setTimeout(go, 50), { once: true });
}

export function initMotion() {
  document.documentElement.classList.add('motion');
  const lenis = smooth();
  const mm = gsap.matchMedia();
  ticker(lenis);
  hero();
  statement(mm);
  how(mm);
  bands();
  stations(mm);
  strips(mm);
  reveals();
  addEventListener('load', () => ScrollTrigger.refresh());
  honourHash(lenis);
  // late-loading images change heights: refresh once things settle
  setTimeout(() => ScrollTrigger.refresh(), 1200);
}
