// Nine of Cups waitlist site: static pages from public/, plus the small API in src/api.
// Only /api/* reaches this code (runWorkerFirst); everything else is served as a static asset.
import { onRequestPost as event } from './api/event.js';
import { onRequestPost as join } from './api/join.js';
import { onRequestPost as leave } from './api/leave.js';
import { onRequestGet as stats } from './api/stats.js';
import { json } from './api/_lib.js';

const routes = {
  'POST /api/event': event,
  'POST /api/join': join,
  'POST /api/leave': leave,
  'GET /api/stats': stats,
};

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    const handler = routes[`${request.method} ${pathname}`];
    if (handler) {
      try { return await handler({ request, env }); } catch { return json({ ok: false }, 500); }
    }
    if (pathname.startsWith('/api/')) return json({ ok: false }, 404);
    return env.ASSETS.fetch(request);
  },
};
