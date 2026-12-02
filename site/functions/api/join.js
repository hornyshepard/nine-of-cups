// POST /api/join {email, consent: true, a, website}: adds the email to the waitlist.
// `website` is a honeypot: people never see it, so a filled one is a bot and is quietly dropped.
import { json, arm, body, bump, isEmail, CONSENT } from './_lib.js';
export async function onRequestPost({ request, env }) {
  const b = await body(request);
  if (!b) return json({ ok: false, error: 'bad_request' }, 400);
  if (b.website) return json({ ok: true });
  const email = String(b.email || '').trim().toLowerCase();
  if (!isEmail(email)) return json({ ok: false, error: 'email' }, 400);
  if (b.consent !== true) return json({ ok: false, error: 'consent' }, 400);
  const a = arm(b.a);
  const r = await env.DB.prepare('INSERT OR IGNORE INTO waitlist (email, arm, consent, created_at) VALUES (?1, ?2, ?3, ?4)')
    .bind(email, a, CONSENT, new Date().toISOString()).run();
  if (r.meta && r.meta.changes === 1) await bump(env.DB, a, 'join');
  return json({ ok: true });
}
