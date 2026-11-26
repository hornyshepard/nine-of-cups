// The server, running inside the app (decision of 26 Nov 2026: the readings are written ahead of
// time, so there is no key to keep secret and no server is needed). The code in local/src/ is
// server/src/ itself, copied by scripts/build-local.mjs. This file does what server/src/server.js
// does over HTTP: it routes a request to the app and turns errors into the same JSON bodies.
// The data is one SQLite file (sql.js), saved through the DbStore plugin in the iOS app
// (localStorage in a browser) a moment after each change.
import { setup } from './shims/sqlite.js';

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
  ['PUT', /^\/api\/readings\/([\w-]+)\/mood$/, 'setMood'],
  ['GET', /^\/api\/progress$/, 'progress'],
  ['POST', /^\/api\/prompts\/([\w-]+)$/, 'answerPrompt'],
  ['GET', /^\/api\/me\/notifications$/, 'getNotifications'],
  ['PUT', /^\/api\/me\/notifications$/, 'updateNotifications'],
  ['POST', /^\/api\/devices$/, 'addDevice'],
  ['POST', /^\/api\/notifications\/([\w-]+)\/opened$/, 'notificationOpened'],
  ['GET', /^\/api\/plus$/, 'plusInfo'],
  ['POST', /^\/api\/events$/, 'trackEvent'],
  ['GET', /^\/api\/history$/, 'history'],
  ['GET', /^\/api\/recap$/, 'recap'],
];
// Routes that take the zone only, as in server.js.
const ZONE_ONLY = ['pick', 'acceptDo', 'setMood', 'getMe', 'updateMe', 'deleteMe', 'answerPrompt', 'getNotifications',
  'updateNotifications', 'addDevice', 'notificationOpened'];

const DB_KEY = 'nine_of_cups.db';
const native = () => !!window.Capacitor?.isNativePlatform?.();

const store = {
  async read() {
    if (native()) return (await window.Capacitor.nativePromise('DbStore', 'read', {}))?.data || null;
    try { return localStorage.getItem(DB_KEY); } catch { return null; }
  },
  async write(b64) {
    if (native()) return window.Capacitor.nativePromise('DbStore', 'write', { data: b64 });
    localStorage.setItem(DB_KEY, b64);
  },
};

function toBase64(bytes) {
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
}
function fromBase64(b64) {
  const s = atob(b64);
  const out = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
  return out;
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const el = document.createElement('script');
    el.src = src;
    el.onload = resolve;
    el.onerror = () => reject(new Error(`could not load ${src}`));
    document.head.append(el);
  });
}

const here = (p) => new URL(p, import.meta.url).href;

let db = null;
let saveTimer = null;
let saving = Promise.resolve();

// Saves the whole file. Writes queue up, so an older copy never lands after a newer one.
function saveNow() {
  clearTimeout(saveTimer);
  saveTimer = null;
  if (!db) return saving;
  const bytes = db.export();
  saving = saving.then(() => store.write(toBase64(bytes))).catch((err) => console.error('could not save the data', err));
  return saving;
}
const saveSoon = () => { if (!saveTimer) saveTimer = setTimeout(saveNow, 250); };

async function boot() {
  // plus.js reads process.env for its price set; the phone has no environment.
  globalThis.process ??= { env: {} };
  if (!window.initSqlJs) await loadScript(here('local/sql-wasm.js'));
  const SQL = await window.initSqlJs({ locateFile: (f) => here(`local/${f}`) });
  const saved = await store.read();
  setup(SQL, saved ? fromBase64(saved) : null, saveSoon);
  const [{ openDb }, { createApp, ApiError }, gentle, direct] = await Promise.all([
    import('./local/src/db.js'),
    import('./local/src/app.js'),
    fetch(here('local/texts/gentle.json')).then((r) => r.json()),
    fetch(here('local/texts/direct.json')).then((r) => r.json()),
  ]);
  db = openDb();
  addEventListener('pagehide', saveNow);
  document.addEventListener('visibilitychange', () => { if (document.hidden) saveNow(); });
  return { app: createApp({ db, texts: { gentle, direct } }), ApiError };
}

let booted = null;
const ready = () => (booted ??= boot());

const fail = (err, ApiError) => {
  if (err instanceof ApiError) return { status: err.status, data: { error: { code: err.code, message: err.message, ...err.extra } } };
  console.error(err);
  return { status: 500, data: { error: { code: 'server_error', message: 'Something went wrong.' } } };
};

function lookup(method, url) {
  const matches = ROUTES.map(([m, re, name]) => ({ m, name, args: url.pathname.match(re) })).filter((r) => r.args);
  return { matches, match: matches.find((r) => r.m === method) };
}

// Same answers as server.js handle(): { status, data }.
export async function request(method, path, headers = {}, body = undefined) {
  const { app, ApiError } = await ready();
  try {
    const url = new URL(`/api${path}`, 'http://x');
    const { matches, match } = lookup(method, url);
    if (!matches.length) throw new ApiError(404, 'not_found', 'No such endpoint.');
    if (!match || match.name === 'stream') throw new ApiError(405, 'invalid_input', `Use ${matches.map((r) => r.m).join(' or ')}.`);
    const param = match.args[1];
    const sentTz = headers['x-timezone'];
    const { isValidTimezone } = await import('./local/src/days.js');
    const { BRAND_IDS } = await import('./local/src/brands.js');
    const input = body && typeof body === 'object' && !Array.isArray(body) ? body : {};

    if (match.name === 'createUser') {
      const tz = sentTz || 'UTC';
      if (!isValidTimezone(tz)) throw new ApiError(400, 'invalid_input', 'X-Timezone is not a valid IANA time zone.');
      return { status: 201, data: app.createUser(input, { tz }) };
    }

    const token = String(headers.authorization || '').replace(/^Bearer\s+/i, '');
    const user = app.userByToken(token);
    if (!user) throw new ApiError(401, 'unauthorized', 'Missing or unknown token.');
    if (match.name === 'getReading') return { status: 200, data: app.getReading(user, param) };

    const zone = () => (sentTz && isValidTimezone(sentTz) ? app.zoneFor(user, sentTz) : user.tz || 'UTC');
    let ctx = { tz: zone() };
    if (!ZONE_ONLY.includes(match.name)) {
      const brand = headers['x-brand'];
      if (!BRAND_IDS.includes(brand)) throw new ApiError(400, 'invalid_input', `X-Brand must be one of ${BRAND_IDS.join(', ')}.`);
      ctx = { brand, tz: ctx.tz, demo: headers['x-demo'] === '1' };
    }
    const data = {
      getMe: () => app.getMe(user, ctx),
      updateMe: () => app.updateMe(user, input, ctx),
      deleteMe: () => app.deleteMe(user),
      today: () => app.today(user, ctx),
      checkin: () => app.checkin(user, input, ctx),
      createDraw: () => app.createDraw(user, input, ctx),
      pick: () => app.pick(user, param, input, ctx),
      acceptDo: () => app.acceptDo(user, param),
      setMood: () => app.setMood(user, param, input),
      progress: () => app.progress(user, ctx),
      answerPrompt: () => app.answerPrompt(user, param, input),
      getNotifications: () => app.getNotifications(user),
      updateNotifications: () => app.updateNotifications(user, input),
      addDevice: () => app.addDevice(user, input),
      notificationOpened: () => app.notificationOpened(user, param),
      plusInfo: () => app.plusInfo(user, ctx),
      trackEvent: () => app.trackEvent(user, input, ctx),
      history: () => app.history(user, ctx),
      recap: () => app.recap(user, { ...ctx, month: url.searchParams.get('month') ?? undefined }),
    }[match.name]();
    // Deleting the account leaves an empty file: write it at once, not a moment later.
    if (match.name === 'deleteMe') await saveNow();
    return { status: match.name === 'createDraw' ? 201 : 200, data };
  } catch (err) {
    return fail(err, ApiError);
  }
}

// The reading's events, as the SSE stream sends them: replays after `after`, then live ones until
// `done` or `error`. Resolves when the reading is finished. A bad id rejects with { status, data }.
export async function stream(token, readingId, after, onEvent) {
  const { app, ApiError } = await ready();
  const user = app.userByToken(String(token || ''));
  if (!user) throw { status: 401, data: { error: { code: 'unauthorized', message: 'Missing or unknown token.' } } };
  return new Promise((resolve, reject) => {
    try {
      app.getReading(user, readingId);
      app.subscribe(user, readingId, after, (ev) => {
        onEvent(ev);
        if (ev.event === 'done' || ev.event === 'error') { saveSoon(); resolve(); }
      });
    } catch (err) {
      reject(fail(err, ApiError));
    }
  });
}
