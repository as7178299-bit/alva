// Test area: alva.segalautomations.com/test/<site>/ shows the working branch's Cloudflare preview.
// Only /test/* reaches this code (see _routes.json). Needs the TEST_PASSWORD secret; without it, stays closed.
const BRANCH = 'claude-gallant-shannon-1bync';
const SITES = {
  portfolio: `https://${BRANCH}.alva-4ly.pages.dev`,
  sales: `https://${BRANCH}.alva-sales.pages.dev`,
};
const HEADERS = { 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'private, no-store' };
const text = (body, status, extra) =>
  new Response(body, { status, headers: { 'Content-Type': 'text/plain; charset=utf-8', ...HEADERS, ...extra } });

const digest = async s => new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));
async function allowed(request, password) {
  const [scheme, value] = (request.headers.get('Authorization') || '').split(' ');
  if (scheme !== 'Basic' || !value) return false;
  let given;
  try { given = new TextDecoder().decode(Uint8Array.from(atob(value), c => c.charCodeAt(0))); } catch { return false; }
  const [a, b] = await Promise.all([digest(given.slice(given.indexOf(':') + 1)), digest(password)]);
  return a.reduce((d, x, i) => d | (x ^ b[i]), 0) === 0;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const m = url.pathname.match(/^\/test\/(portfolio|sales)(\/.*)?$/);
    if (!m) return text('לא נמצא', 404);
    if (!env.TEST_PASSWORD) return text('סביבת הטסטים עוד לא הופעלה: חסרה סיסמה', 503);
    if (!(await allowed(request, env.TEST_PASSWORD)))
      return text('נדרשת סיסמה', 401, { 'WWW-Authenticate': 'Basic realm="test", charset="UTF-8"' });
    if (request.method !== 'GET' && request.method !== 'HEAD') return text('לא נתמך', 405);
    if (!m[2]) return Response.redirect(url.origin + url.pathname + '/', 302);
    const res = await fetch(SITES[m[1]] + m[2] + url.search, { method: request.method });
    const out = new Response(res.body, res);
    for (const [k, v] of Object.entries(HEADERS)) out.headers.set(k, v);
    return out;
  },
};
