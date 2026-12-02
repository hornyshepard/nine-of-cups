// POST /api/event {kind: 'view' | 'draw', a}: one more in today's total for that arm. Nothing else is kept.
import { json, arm, body, bump } from './_lib.js';
export async function onRequestPost({ request, env }) {
  const b = await body(request);
  if (!b || !['view', 'draw'].includes(b.kind)) return json({ ok: false }, 400);
  await bump(env.DB, arm(b.a), b.kind);
  return json({ ok: true });
}
