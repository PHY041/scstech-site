import { initNav } from './nav';
import { initForms } from './form';
import { initMedia } from './media';

const root = document.documentElement;
initNav();
initForms();
initMedia();

if (document.querySelector('[data-calc]')) import('./calculator').then((m) => m.initCalculator());

const idle = (cb: () => void) => ('requestIdleCallback' in window ? (window as any).requestIdleCallback(cb, { timeout: 900 }) : setTimeout(cb, 300));
if (!root.classList.contains('rm')) idle(() => import('./motion').then((m) => m.initMotion()).catch(() => { /* static page still works */ }));

// Decode the next band's images before they scroll in, so smooth scrolling doesn't hitch on decode.
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      const img = e.target as HTMLImageElement;
      io.unobserve(img);
      img.loading = 'eager';
      img.decode?.().catch(() => { /* not decodable yet */ });
    });
  }, { rootMargin: '600px 0px' });
  document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((img) => io.observe(img));
}
