// Test area: alva.segalautomations.com/test/<site>/ shows the working branch's Cloudflare preview.
// Only /test/* reaches this code (see _routes.json). The password is random (about 79 bits) and only its
// SHA-256 is kept here; to change it, replace the hash.
const BRANCH = 'claude-gallant-shannon-1bync';
const PASSWORD_SHA256 = '7fbfcdebcf2ac3702e545a7a2ed8040d551dadc6089435c3fa8ab19999e54f1e';
const SITES = {
  portfolio: `https://${BRANCH}.alva-4ly.pages.dev`,
  sales: `https://${BRANCH}.alva-sales.pages.dev`,
};
const HEADERS = { 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'private, no-store' };
const text = (body, status, extra) =>
  new Response(body, { status, headers: { 'Content-Type': 'text/plain; charset=utf-8', ...HEADERS, ...extra } });

const digest = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))]
  .map(x => x.toString(16).padStart(2, '0')).join('');
async function allowed(request) {
  const [scheme, value] = (request.headers.get('Authorization') || '').split(' ');
  if (scheme !== 'Basic' || !value) return false;
  let given;
  try { given = new TextDecoder().decode(Uint8Array.from(atob(value), c => c.charCodeAt(0))); } catch { return false; }
  return (await digest(given.slice(given.indexOf(':') + 1).trim())) === PASSWORD_SHA256;
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const m = url.pathname.match(/^\/test\/(portfolio|sales)(\/.*)?$/);
    if (!m) return text('לא נמצא', 404);
    if (!(await allowed(request)))
      return text('נדרשת סיסמה', 401, { 'WWW-Authenticate': 'Basic realm="test", charset="UTF-8"' });
    if (request.method !== 'GET' && request.method !== 'HEAD') return text('לא נתמך', 405);
    if (!m[2]) return Response.redirect(url.origin + url.pathname + '/', 302);
    const res = await fetch(SITES[m[1]] + m[2] + url.search, { method: request.method });
    const out = new Response(res.body, res);
    for (const [k, v] of Object.entries(HEADERS)) out.headers.set(k, v);
    return out;
  },
};
