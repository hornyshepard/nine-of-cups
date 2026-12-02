// GET /api/stats?key=…: read-only totals per day and arm, for typing into Vetto each evening.
// The key is the STATS_KEY secret. No emails are ever returned.
import { json } from './_lib.js';
export async function onRequestGet({ request, env }) {
  const key = new URL(request.url).searchParams.get('key') || '';
  if (!env.STATS_KEY || key !== env.STATS_KEY) return json({ ok: false }, 403);
  const { results } = await env.DB.prepare('SELECT day, arm, kind, n FROM counts ORDER BY day DESC, arm').all();
  const rows = {};
  for (const r of results) {
    const k = `${r.day}|${r.arm}`;
    rows[k] ??= { day: r.day, arm: r.arm, views: 0, draws: 0, joins: 0 };
    rows[k][{ view: 'views', draw: 'draws', join: 'joins' }[r.kind]] = r.n;
  }
  const byArm = (await env.DB.prepare('SELECT arm, COUNT(*) AS n FROM waitlist GROUP BY arm').all()).results;
  const total = byArm.reduce((s, r) => s + r.n, 0);
  return json({ ok: true, waitlist_now: total, waitlist_by_arm: byArm, days: Object.values(rows) });
}
