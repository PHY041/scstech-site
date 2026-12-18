/** Lead forms: validation, honeypot + timing spam check, POST to the scs-lead Worker, success/error + mailto fallback. */
const REGIONS = 'AF AL DZ AO AR AM AU AT AZ BH BD BY BE BJ BO BA BW BR BN BG BF BI KH CM CA CF TD CL CN CO CG CD CR CI HR CU CY CZ DK DJ DO EC EG SV GQ ER EE SZ ET FJ FI FR GA GM GE DE GH GR GT GN GW GY HT HN HK HU IS IN ID IR IQ IE IL IT JM JP JO KZ KE KW KG LA LV LB LS LR LY LT LU MO MG MW MY MV ML MT MR MU MX MD MN ME MA MZ MM NA NP NL NZ NI NE NG MK NO OM PK PS PA PG PY PE PH PL PT QA RO RU RW SA SN RS SL SG SK SI SO ZA KR SS ES LK SD SR SE CH SY TW TJ TZ TH TL TG TT TN TR TM UG UA AE GB US UY UZ VE VN YE ZM ZW'.split(' ');

type Lang = 'en' | 'zh';
const MSG = {
  en: { name: 'Enter your name.', country: 'Enter your country or region.', email: 'Enter a valid email address.', emailOrPhone: 'Enter an email address or a phone number.', contact: 'Enter an email address or a phone / WeChat number.', product: 'Choose at least one product.', consent: 'Please tick to agree that we may contact you.', tooFast: 'That was very fast — please check the form and press send again.' },
  zh: { name: '请填写姓名。', country: '请填写国家或地区。', email: '邮箱格式不对。', emailOrPhone: '邮箱和电话至少填一个。', contact: '请填写邮箱或电话 / 微信。', product: '请至少选一种产品。', consent: '请勾选同意我们与您联系。', tooFast: '提交太快了，请检查后再点一次提交。' },
};
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function initForms() {
  document.querySelectorAll<HTMLFormElement>('[data-quote-form]').forEach(setup);
}

function setup(form: HTMLFormElement) {
  const lang = (form.dataset.lang as Lang) || 'en';
  const m = MSG[lang];
  const started = Date.now();
  form.dataset.started = String(started);
  const page = form.querySelector<HTMLInputElement>('[data-page]');
  if (page) page.value = location.href.split('#')[0];
  const country = form.querySelector<HTMLInputElement>('[data-country]');
  const dl = form.querySelector<HTMLDataListElement>('[data-countries]');
  if (dl && 'DisplayNames' in Intl) {
    try {
      const dn = new Intl.DisplayNames([lang === 'en' ? 'en' : 'zh-CN'], { type: 'region' });
      const names = REGIONS.map((r) => dn.of(r) || r).sort((a, b) => a.localeCompare(b, lang === 'en' ? 'en' : 'zh-CN'));
      dl.innerHTML = names.map((n) => `<option value="${n.replace(/"/g, '&quot;')}"></option>`).join('');
      if (country && !country.value && lang === 'en') {
        const region = (navigator.language.split('-')[1] || '').toUpperCase();
        if (region && REGIONS.includes(region) && region !== 'US') country.value = dn.of(region) || '';
      }
    } catch { /* leave free text */ }
  }

  form.addEventListener('input', (e) => {
    const el = e.target as HTMLElement;
    const field = el.closest('.field');
    if (field?.classList.contains('has-err')) validate(form, m, false);
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (form.dataset.sent || form.dataset.busy) return; // no duplicate enquiries after success or while sending
    const errors = validate(form, m, true);
    if (errors.length) return;
    const honey = form.querySelector<HTMLInputElement>('[name="_honey"]');
    if (honey && honey.value) { showOk(form); return; } // silently drop bots
    const minS = Number(form.dataset.minSeconds || 3);
    if ((Date.now() - started) / 1000 < minS) { summary(form, [{ id: '', msg: m.tooFast }]); return; }

    const data = collect(form);
    const btn = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
    btn.disabled = true; btn.textContent = btn.dataset.sending || '…'; form.dataset.busy = '1';
    try {
      const res = await fetch(form.dataset.endpoint!, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === false || json.success === 'false') throw new Error(json.message || `HTTP ${res.status}`);
      track('quote_submit', { variant: form.dataset.variant });
      showOk(form);
    } catch (err) {
      showErr(form, data);
    } finally {
      delete form.dataset.busy;
      btn.textContent = btn.dataset.label || 'Send';
      btn.disabled = !!form.dataset.sent;
    }
  });
}

interface Err { id: string; msg: string }

function setErr(field: Element | null, msg: string): void {
  if (!field) return;
  field.classList.toggle('has-err', !!msg);
  const span = field.querySelector('[data-err]');
  if (span) span.textContent = msg;
  field.querySelectorAll('input, textarea').forEach((i) => { if ((i as HTMLInputElement).type !== 'checkbox' || (i as HTMLInputElement).name === 'consent') i.setAttribute('aria-invalid', msg ? 'true' : 'false'); });
}

function validate(form: HTMLFormElement, m: typeof MSG.en, show: boolean): Err[] {
  const errs: Err[] = [];
  const val = (n: string) => (form.querySelector<HTMLInputElement>(`[name="${n}"]`)?.value || '').trim();
  const fieldOf = (n: string) => form.querySelector(`[name="${n}"]`)?.closest('.field') || null;
  const check = (n: string, msg: string, bad: boolean) => {
    const f = fieldOf(n);
    if (!f) return;
    setErr(f, bad ? msg : '');
    if (bad) errs.push({ id: (form.querySelector(`[name="${n}"]`) as HTMLElement).id, msg });
  };
  check('name', m.name, !val('name'));
  if (form.dataset.variant === 'full') {
    check('country', m.country, !val('country'));
    const email = val('email'), phone = val('phone');
    if (email && !EMAIL_RE.test(email)) check('email', m.email, true);
    else check('email', m.emailOrPhone, !email && !phone);
    const anyProduct = form.querySelectorAll('input[name="product"]:checked').length > 0;
    const pf = form.querySelector('[data-products]');
    setErr(pf, anyProduct ? '' : m.product);
    if (!anyProduct) errs.push({ id: (form.querySelector('input[name="product"]') as HTMLElement).id || '', msg: m.product });
  } else {
    const c = val('contact');
    check('contact', m.contact, !c || (c.includes('@') && !EMAIL_RE.test(c)) || (!c.includes('@') && c.replace(/\D/g, '').length < 5 && c.length < 5));
  }
  const consent = form.querySelector<HTMLInputElement>('[name="consent"]');
  check('consent', m.consent, !!consent && !consent.checked);
  if (show) summary(form, errs);
  return errs;
}

function summary(form: HTMLFormElement, errs: Err[]) {
  const box = form.querySelector<HTMLElement>('[data-summary]')!;
  const ul = box.querySelector('ul')!;
  if (!errs.length) { box.classList.remove('is-shown'); return; }
  ul.innerHTML = errs.map((e) => (e.id ? `<li><a href="#${e.id}">${e.msg}</a></li>` : `<li>${e.msg}</li>`)).join('');
  box.classList.add('is-shown');
  box.focus();
  ul.querySelectorAll('a').forEach((a) => a.addEventListener('click', (ev) => { ev.preventDefault(); (document.getElementById(a.getAttribute('href')!.slice(1)) as HTMLElement)?.focus(); }));
}

function collect(form: HTMLFormElement): Record<string, string> {
  const fd = new FormData(form);
  const lang = form.dataset.lang;
  const products = form.dataset.variant === 'full'
    ? Array.from(form.querySelectorAll<HTMLInputElement>('input[name="product"]:checked')).map((i) => i.dataset.label || i.value).join(', ')
    : String(fd.get('product') || '');
  const out: Record<string, string> = {};
  for (const [k, v] of fd.entries()) {
    if (k === 'product' || k === '_honey' || k === 'consent') continue;
    if (typeof v === 'string' && v.trim()) out[k] = v.trim();
  }
  if (form.dataset.variant !== 'full' && out.contact) {
    if (out.contact.includes('@')) out.email = out.contact; else out.phone = out.contact;
  }
  out.product = products;
  out.consent = 'yes';
  out._subject = `${lang === 'zh' ? '官网询价' : 'Website enquiry'} — ${out.name || ''}${out.company ? ' / ' + out.company : ''}${out.country ? ' (' + out.country + ')' : ''}`;
  out._t = String(Math.round((Date.now() - Number(form.dataset.started || Date.now())) / 1000));
  if (out.email) out._replyto = out.email;
  const params = new URLSearchParams(location.search);
  ['utm_source', 'utm_medium', 'utm_campaign'].forEach((k) => { const v = params.get(k); if (v) out[k] = v; });
  return out;
}

function showOk(form: HTMLFormElement) {
  const st = form.querySelector<HTMLElement>('[data-status]')!;
  st.className = 'form__status is-ok';
  st.innerHTML = `<h3>${st.dataset.okTitle}</h3><p>${st.dataset.ok}</p><p><button type="button" class="link-btn" data-again>${st.dataset.againLabel}</button></p>`;
  form.dataset.sent = '1';
  Array.from(form.children).forEach((c) => { if (c !== st) (c as HTMLElement).hidden = true; });
  form.querySelectorAll<HTMLButtonElement>('button[type="submit"]').forEach((b) => { b.disabled = true; });
  st.querySelector<HTMLButtonElement>('[data-again]')?.addEventListener('click', () => {
    form.reset();
    delete form.dataset.sent;
    Array.from(form.children).forEach((c) => { if (c !== st) (c as HTMLElement).hidden = false; });
    form.querySelectorAll<HTMLButtonElement>('button[type="submit"]').forEach((b) => { b.disabled = false; });
    st.className = 'form__status'; st.innerHTML = '';
    form.querySelector<HTMLElement>('input:not([type="hidden"])')?.focus();
  });
  st.focus();
}

function showErr(form: HTMLFormElement, data: Record<string, string>) {
  const st = form.querySelector<HTMLElement>('[data-status]')!;
  const skip = new Set(['_subject', '_t', '_replyto', 'consent', 'page_title', 'language']);
  const body = Object.entries(data).filter(([k]) => !skip.has(k)).map(([k, v]) => `${k}: ${v}`).join('\n');
  const href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(data._subject || 'Website enquiry')}&body=${encodeURIComponent(body)}`;
  st.className = 'form__status is-err';
  st.innerHTML = `<h3>${st.dataset.errTitle}</h3><p>${st.dataset.errText}</p><p><a class="btn btn--ghost btn--sm" href="${href}" data-track="click_email">${st.dataset.errBtn}</a></p><p class="small">${form.dataset.email}</p>`;
  st.focus();
}

function track(event: string, detail: Record<string, unknown> = {}) {
  window.dispatchEvent(new CustomEvent('scs:track', { detail: { event, ...detail } }));
  const w = window as any;
  if (typeof w.gtag === 'function') w.gtag('event', event, detail);
}

// analytics hook for data-track links
document.addEventListener('click', (e) => {
  const el = (e.target as Element).closest<HTMLElement>('[data-track]');
  if (el) track(el.dataset.track!);
});
