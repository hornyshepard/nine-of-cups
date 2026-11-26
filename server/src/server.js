import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { ApiError } from './app.js';
import { BRAND_IDS } from './brands.js';
import { isValidTimezone } from './days.js';

const MAX_BODY = 16 * 1024;
const MINUTE = 60_000;
const HOUR = 60 * MINUTE;

// New accounts per address. Each account gets free readings, and each reading is a call to
// Claude, so accounts must not be free to make in bulk (audit of 17 Nov 2026: 200 in seconds).
// Generous enough for a family or an office behind one address. In memory: a restart resets it.
export function rateLimiter({ perMinute = 5, perHour = 30, now = Date.now } = {}) {
  const hits = new Map();
  return (key) => {
    const t = now();
    const recent = (hits.get(key) ?? []).filter((x) => t - x < HOUR);
    const allowed = recent.filter((x) => t - x < MINUTE).length < perMinute && recent.length < perHour;
    if (allowed) recent.push(t);
    hits.set(key, recent);
    if (hits.size > 10_000) for (const [k, v] of hits) if (!v.length || t - v.at(-1) >= HOUR) hits.delete(k);
    return allowed;
  };
}

// Demo mode lets any client skip every limit (X-Demo: 1) and take free Plus (/api/plus/dev),
// so it may run only on a machine of the team, never on a deployed server (audit 25 Nov 2026).
// Deployed means behind a proxy (TRUST_PROXY=1) or NODE_ENV=production. Returns the problem, or null.
export function demoProblem(env) {
  if (env.DEMO !== '1') return null;
  if (env.TRUST_PROXY === '1' || env.NODE_ENV === 'production') {
    return 'DEMO=1 is for local testing only, and this looks like a deployed server (TRUST_PROXY=1 or NODE_ENV=production). Remove DEMO=1.';
  }
  return null;
}

// Behind a proxy (TRUST_PROXY=1) the address is the last one in X-Forwarded-For: the one our proxy added.
// The entries before it come from the client, which can write anything there (audit 25 Nov 2026).
// This assumes exactly one proxy in front of the server.
function clientAddress(req, trustProxy) {
  const forwarded = trustProxy && String(req.headers['x-forwarded-for'] ?? '').split(',').at(-1).trim();
  return forwarded || req.socket.remoteAddress || 'unknown';
}

const ROUTES = [
  ['POST', /^\/api\/users$/, 'createUser', { auth: false }],
  ['GET', /^\/api\/me$/, 'getMe'],
  ['PUT', /^\/api\/me$/, 'updateMe'],
  ['DELETE', /^\/api\/me$/, 'deleteMe'],
  ['GET', /^\/api\/today$/, 'today'],
  ['POST', /^\/api\/checkins$/, 'checkin'],
  ['POST', /^\/api\/draws$/, 'createDraw'],
  ['POST', /^\/api\/draws\/([\w-]+)\/pick$/, 'pick'],
  ['GET', /^\/api\/readings\/([\w-]+)\/stream$/, 'stream'],
  ['GET', /^\/api\/readings\/([\w-]+)$/, 'getReading'],
  ['POST', /^\/api\/readings\/([\w-]+)\/do$/, 'acceptDo'],
  ['POST', /^\/api\/readings\/([\w-]+)\/followups$/, 'followUp'],
  ['PUT', /^\/api\/readings\/([\w-]+)\/mood$/, 'setMood'],
  ['GET', /^\/api\/progress$/, 'progress'],
  // v3 (17 Nov 2026): asks, notifications, Plus, history.
  ['POST', /^\/api\/prompts\/([\w-]+)$/, 'answerPrompt'],
  ['GET', /^\/api\/me\/notifications$/, 'getNotifications'],
  ['PUT', /^\/api\/me\/notifications$/, 'updateNotifications'],
  ['POST', /^\/api\/devices$/, 'addDevice'],
  ['POST', /^\/api\/notifications\/([\w-]+)\/opened$/, 'notificationOpened'],
  ['GET', /^\/api\/plus$/, 'plusInfo'],
  ['POST', /^\/api\/plus\/dev$/, 'devPlus'],
  ['POST', /^\/api\/billing\/webhook$/, 'billingWebhook', { auth: false }],
  ['POST', /^\/api\/events$/, 'trackEvent'],
  ['GET', /^\/api\/history$/, 'history'],
  ['GET', /^\/api\/recap$/, 'recap'],
];

function send(res, status, body) {
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(body));
}

async function readJson(req) {
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY) throw new ApiError(400, 'invalid_input', 'Body too large.');
    chunks.push(chunk);
  }
  if (!chunks.length) return {};
  try {
    const body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    if (typeof body !== 'object' || body === null || Array.isArray(body)) throw new Error();
    return body;
  } catch {
    throw new ApiError(400, 'invalid_input', 'Body must be a JSON object.');
  }
}

function context(req) {
  const brand = req.headers['x-brand'];
  if (!BRAND_IDS.includes(brand)) throw new ApiError(400, 'invalid_input', `X-Brand must be one of ${BRAND_IDS.join(', ')}.`);
  const tz = req.headers['x-timezone'] || 'UTC';
  if (!isValidTimezone(tz)) throw new ApiError(400, 'invalid_input', 'X-Timezone is not a valid IANA time zone.');
  return { brand, tz, demo: req.headers['x-demo'] === '1' };
}

// Open streams per person (audit 25 Nov 2026: there was no limit). The app opens one at a time;
// a few more cover a reconnect before the old connection is noticed as closed.
export const MAX_STREAMS_PER_USER = 4;
const openStreams = new Map();

// SSE: replays from Last-Event-ID, then follows live events until `done`.
function stream(app, user, readingId, req, res) {
  // Check the reading before the 200 goes out: after the headers, a 404 can no longer be sent.
  app.getReading(user, readingId);
  const open = openStreams.get(user.id) ?? 0;
  if (open >= MAX_STREAMS_PER_USER) throw new ApiError(429, 'rate_limited', 'Too many open streams.');
  openStreams.set(user.id, open + 1);
  let released = false;
  const release = () => {
    if (released) return;
    released = true;
    const n = (openStreams.get(user.id) ?? 1) - 1;
    if (n > 0) openStreams.set(user.id, n); else openStreams.delete(user.id);
  };
  res.on('close', release);
  const after = Number(req.headers['last-event-id']) || 0;
  let sub;
  const write = ({ seq, event, data }) => {
    res.write(`id: ${seq}\nevent: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
    if (event === 'done' || event === 'error') res.end();
  };
  const heartbeat = setInterval(() => res.write(': keep-alive\n\n'), 15_000);
  req.on('close', () => { clearInterval(heartbeat); sub?.close(); });
  res.on('finish', () => clearInterval(heartbeat));
  res.writeHead(200, {
    'content-type': 'text/event-stream; charset=utf-8',
    'cache-control': 'no-cache, no-transform',
    connection: 'keep-alive',
    'x-accel-buffering': 'no',
  });
  sub = app.subscribe(user, readingId, after, write);
}

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
  '.woff2': 'font/woff2', '.ico': 'image/x-icon',
};

// The app's own client files, so one server runs the whole app.
async function serveStatic(root, path, res) {
  let decoded;
  try {
    decoded = decodeURIComponent(path === '/' ? '/index.html' : path);
  } catch {
    return send(res, 400, { error: { code: 'invalid_input', message: 'Bad URL.' } }); // e.g. "/%E0%A4%A"
  }
  const rel = normalize(decoded).replace(/^([/\\])+/, '');
  const file = join(root, rel);
  if (!file.startsWith(root + sep)) return send(res, 404, { error: { code: 'not_found', message: 'Not found.' } });
  try {
    const body = await readFile(file);
    res.writeHead(200, {
      'content-type': TYPES[extname(file)] || 'application/octet-stream', 'cache-control': 'no-store',
      // The app's own files only (audit 25 Nov 2026). Inline styles stay allowed: the client sets style="" in its templates.
      'content-security-policy': "default-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'",
    });
    res.end(body);
  } catch {
    send(res, 404, { error: { code: 'not_found', message: 'Not found.' } });
  }
}

export function createHttpServer(app, { corsOrigin = '*', staticRoot = null, trustProxy = false, accountLimit = {} } = {}) {
  const allowAccount = rateLimiter(accountLimit);
  const opts = { corsOrigin, staticRoot, trustProxy, allowAccount };
  // Nothing a request does may reject unhandled: Node stops the whole process on that.
  return createServer((req, res) => handle(app, req, res, opts).catch((err) => {
    console.error(err);
    if (res.headersSent) res.end();
    else send(res, 500, { error: { code: 'server_error', message: 'Something went wrong.' } });
  }));
}

async function handle(app, req, res, { corsOrigin, staticRoot, trustProxy, allowAccount }) {
  res.setHeader('x-content-type-options', 'nosniff');
  const reqPath = new URL(req.url, 'http://x').pathname;
  if (staticRoot && req.method === 'GET' && !reqPath.startsWith('/api/')) return serveStatic(staticRoot, reqPath, res);

  res.setHeader('access-control-allow-origin', corsOrigin);
  res.setHeader('access-control-allow-headers', 'authorization, content-type, x-brand, x-timezone, x-demo, last-event-id');
  res.setHeader('access-control-allow-methods', 'GET, POST, PUT, DELETE, OPTIONS');
  if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }

  try {
    const path = new URL(req.url, 'http://x').pathname;
    const matches = ROUTES.map(([m, re, name, opts]) => ({ m, name, opts, args: path.match(re) })).filter((r) => r.args);
    if (!matches.length) throw new ApiError(404, 'not_found', 'No such endpoint.');
    const match = matches.find((r) => r.m === req.method);
    if (!match) throw new ApiError(405, 'invalid_input', `Use ${matches.map((r) => r.m).join(' or ')}.`);
    const param = match.args[1];

    if (match.name === 'createUser') {
      const tz = req.headers['x-timezone'] || 'UTC';
      if (!isValidTimezone(tz)) throw new ApiError(400, 'invalid_input', 'X-Timezone is not a valid IANA time zone.');
      if (!allowAccount(clientAddress(req, trustProxy))) {
        res.setHeader('retry-after', '60');
        throw new ApiError(429, 'rate_limited', 'Too many new accounts from this address. Try again later.');
      }
      return send(res, 201, app.createUser(await readJson(req), { tz }));
    }

    if (match.name === 'billingWebhook') return send(res, 200, app.billingWebhook(await readJson(req), req.headers.authorization || ''));

    const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
    const user = app.userByToken(token);
    if (!user) throw new ApiError(401, 'unauthorized', 'Missing or unknown token.');

    if (match.name === 'stream') return stream(app, user, param, req, res);
    if (match.name === 'getReading') return send(res, 200, app.getReading(user, param));

    // The zone the person is in, as the server keeps it (it changes at most once a day).
    const sentTz = req.headers['x-timezone'];
    const zone = () => (sentTz && isValidTimezone(sentTz) ? app.zoneFor(user, sentTz) : user.tz || 'UTC');
    const ctx = ['pick', 'acceptDo', 'setMood', 'getMe', 'updateMe', 'deleteMe', 'followUp', 'answerPrompt', 'getNotifications',
      'updateNotifications', 'addDevice', 'notificationOpened', 'devPlus'].includes(match.name)
      ? { tz: zone() }
      : { ...context(req), tz: zone() };
    const body = req.method === 'GET' ? {} : await readJson(req);
    const result = {
      getMe: () => app.getMe(user, ctx),
      updateMe: () => app.updateMe(user, body, ctx),
      deleteMe: () => app.deleteMe(user),
      today: () => app.today(user, ctx),
      checkin: () => app.checkin(user, body, ctx),
      createDraw: () => app.createDraw(user, body, ctx),
      pick: () => app.pick(user, param, body, ctx),
      acceptDo: () => app.acceptDo(user, param),
      followUp: () => app.followUp(user, param, body, ctx),
      setMood: () => app.setMood(user, param, body),
      progress: () => app.progress(user, ctx),
      answerPrompt: () => app.answerPrompt(user, param, body),
      getNotifications: () => app.getNotifications(user),
      updateNotifications: () => app.updateNotifications(user, body),
      addDevice: () => app.addDevice(user, body),
      notificationOpened: () => app.notificationOpened(user, param),
      plusInfo: () => app.plusInfo(user, ctx),
      devPlus: () => app.devPlus(user, body),
      trackEvent: () => app.trackEvent(user, body, ctx),
      history: () => app.history(user, ctx),
      recap: () => app.recap(user, { ...ctx, month: new URL(req.url, 'http://x').searchParams.get('month') ?? undefined }),
    }[match.name]();
    return send(res, match.name === 'createDraw' || match.name === 'followUp' ? 201 : 200, result);
  } catch (err) {
    if (err instanceof ApiError && !res.headersSent) {
      return send(res, err.status, { error: { code: err.code, message: err.message, ...err.extra } });
    }
    console.error(err);
    if (res.headersSent) return res.end();
    return send(res, 500, { error: { code: 'server_error', message: 'Something went wrong.' } });
  }
}
