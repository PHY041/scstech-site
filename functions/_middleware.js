// Production rules that _redirects cannot express (ported from vercel.json, 2026-12-06):
// 1) bare scsbelt.com and *.pages.dev -> www.scsbelt.com (one canonical host; pages.dev gets noindex instead)
// 2) old site URLs that depend on ?id= (col.jsp?id=101 -> about, 102 -> contact)
export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  if (url.hostname === 'scsbelt.com') { url.hostname = 'www.scsbelt.com'; return Response.redirect(url.toString(), 301); }
  const id = url.searchParams.get('id');
  if (id && /^\/(cn\/)?col\.jsp$/.test(url.pathname)) {
    const zh = url.pathname.startsWith('/cn/');
    const map = { '101': 'about/', '102': 'contact/' };
    if (map[id]) return Response.redirect(`https://www.scsbelt.com/${zh ? 'zh/' : ''}${map[id]}`, 301);
  }
  const res = await next();
  if (url.hostname.endsWith('.pages.dev')) {
    const r = new Response(res.body, res);
    r.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return r;
  }
  return res;
}
