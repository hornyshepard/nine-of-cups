// Shared bits for the waitlist API (Cloudflare Pages Functions, D1 bound as DB).
export const CONSENT = 'Email me when Nine of Cups launches and send my 50% discount. Used only for that.';
export const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
});
export const arm = (v) => (String(v || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 8) || 'none');
export const day = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Amsterdam' }).format(new Date());
export const isEmail = (e) => typeof e === 'string' && e.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
export async function body(request) {
  if (!(request.headers.get('content-type') || '').includes('application/json')) return null;
  try { const b = await request.json(); return b && typeof b === 'object' ? b : null; } catch { return null; }
}
export function bump(db, a, kind) {
  return db.prepare('INSERT INTO counts (day, arm, kind, n) VALUES (?1, ?2, ?3, 1) ON CONFLICT (day, arm, kind) DO UPDATE SET n = n + 1')
    .bind(day(), a, kind).run();
}
