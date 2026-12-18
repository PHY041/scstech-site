/** Belt quantity estimator (CONTENT.md §14): m² ≈ width × (row length × 2 + allowance) × tiers × rows. */
const PP_DENSITY = 0.905; // kg per m² per mm (0.905 g/cm³)

export function initCalculator() {
  document.querySelectorAll<HTMLFormElement>('[data-calc]').forEach((form) => {
    const lang = form.dataset.lang === 'zh' ? 'zh-CN' : 'en';
    const nf = (d = 0) => new Intl.NumberFormat(lang, { maximumFractionDigits: d, minimumFractionDigits: d });
    const get = (n: string) => form.querySelector<HTMLInputElement>(`[name="${n}"]`)!;
    const out = (k: string) => form.querySelector<HTMLElement>(`[data-out="${k}"]`)!;
    const sendLink = form.querySelector<HTMLAnchorElement>('[data-send]')!;
    const base = form.dataset.lang === 'zh' ? '/zh/' : '/';

    const read = (n: string) => {
      const el = get(n);
      const v = parseFloat(el.value.replace(',', '.'));
      const min = parseFloat(el.min), max = parseFloat(el.max);
      const ok = Number.isFinite(v) && v >= min && v <= max && (el.step !== '1' || Number.isInteger(v));
      el.setAttribute('aria-invalid', ok ? 'false' : 'true');
      el.closest('.field')?.classList.toggle('has-err', !ok);
      return ok ? v : NaN;
    };

    const calc = () => {
      const width = read('width_mm'), rowLen = read('row_len_m'), tiers = read('tiers'), rows = read('rows'), allow = read('allowance_m'), thick = read('thickness_mm');
      if ([width, rowLen, tiers, rows, allow].some((v) => !Number.isFinite(v))) {
        ['belt_len', 'belt_area', 'belts', 'total_area', 'total_len', 'weight'].forEach((k) => (out(k).textContent = '—'));
        sendLink.href = `${base}contact/?product=pp#quote`; // never carry figures the visitor no longer sees
        return;
      }
      const beltLen = rowLen * 2 + allow;
      const beltArea = (width / 1000) * beltLen;
      const belts = tiers * rows;
      const totalArea = beltArea * belts;
      const totalLen = beltLen * belts;
      out('belt_len').textContent = nf(1).format(beltLen);
      out('belt_area').textContent = nf(1).format(beltArea);
      out('belts').textContent = nf(0).format(belts);
      out('total_area').textContent = nf(0).format(totalArea);
      out('total_len').textContent = nf(0).format(totalLen);
      out('weight').textContent = Number.isFinite(thick) ? nf(0).format(totalArea * thick * PP_DENSITY) : '—';
      const msg = form.dataset.lang === 'zh'
        ? `计算器估算：带宽 ${width} 毫米，列长 ${rowLen} 米，${tiers} 层，${rows} 列，每条余量 ${allow} 米 → 总用量约 ${nf(0).format(totalArea)} ㎡，${nf(0).format(totalLen)} 延长米。`
        : `Calculator estimate: width ${width} mm, row length ${rowLen} m, ${tiers} tiers, ${rows} rows, ${allow} m allowance per belt → about ${nf(0).format(totalArea)} m², ${nf(0).format(totalLen)} linear metres.`;
      const q = new URLSearchParams({ product: 'pp', tiers: String(tiers), row_length: String(rowLen), rows: String(rows), belt_width: String(width), message: msg });
      sendLink.href = `${base}contact/?${q.toString()}#quote`;
    };
    form.addEventListener('input', calc);
    form.addEventListener('submit', (e) => { e.preventDefault(); calc(); });
    calc();
  });
}
