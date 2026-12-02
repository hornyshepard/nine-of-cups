// POST /api/leave {email}: removes it from the waitlist. Answers the same either way, so it doesn't tell who is on the list.
import { json, body, isEmail } from './_lib.js';
export async function onRequestPost({ request, env }) {
  const b = await body(request);
  const email = String((b && b.email) || '').trim().toLowerCase();
  if (!isEmail(email)) return json({ ok: false, error: 'email' }, 400);
  await env.DB.prepare('DELETE FROM waitlist WHERE email = ?1').bind(email).run();
  return json({ ok: true });
}
