import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { openDb } from '../src/db.js';
import { createApp } from '../src/app.js';
import { createHttpServer } from '../src/server.js';
import { fakeClaude, TZ } from './helpers.js';

let server;
let base;

before(async () => {
  const app = createApp({ db: openDb(), claude: fakeClaude({ text: 'TITLE: Hush\nCARD_1: a\nREADING: one\ntwo\nthree\nASK: What now?' }) });
  server = createHttpServer(app);
  await new Promise((r) => server.listen(0, r));
  base = `http://127.0.0.1:${server.address().port}/api`;
});
after(() => server.close());

const call = async (method, path, { token, body, headers = {} } = {}) => {
  const res = await fetch(base + path, {
    method,
    headers: {
      'content-type': 'application/json', 'x-brand': 'lull', 'x-timezone': TZ,
      ...(token && { authorization: `Bearer ${token}` }), ...headers,
    },
    body: body && JSON.stringify(body),
  });
  return { status: res.status, body: res.headers.get('content-type').includes('json') ? await res.json() : await res.text() };
};

test('the full flow over HTTP, with SSE', async () => {
  const u = await call('POST', '/users', { body: { name: 'Ana' } });
  assert.equal(u.status, 201);
  const { token } = u.body;
  assert.equal((await call('PUT', '/me', { token, body: { ai_consent: true } })).status, 200); // the yes onboarding asks for

  assert.equal((await call('GET', '/today')).status, 401);
  assert.equal((await call('GET', '/today', { token })).body.readings_left, 1);

  const d = await call('POST', '/draws', { token, body: { situation: 'Can I rest?' } });
  assert.equal(d.status, 201);
  const p = await call('POST', `/draws/${d.body.draw_id}/pick`, { token, body: { slots: [2] } });
  assert.equal(p.status, 200);

  const s = await call('GET', `/readings/${p.body.reading_id}/stream`, { token });
  assert.equal(s.status, 200);
  assert.match(s.body, /^id: 1\nevent: field_start\ndata: \{"label":"TITLE"\}/);
  assert.match(s.body, /event: done\ndata: \{"status":"complete"/);

  const again = await call('POST', '/draws', { token, body: { situation: 'again' } });
  assert.equal(again.status, 409);
  assert.equal(again.body.error.code, 'already_read_today');
  assert.equal(again.body.error.reading_id, p.body.reading_id);

  assert.equal((await call('PUT', `/readings/${p.body.reading_id}/mood`, { token, body: { mood: 'clear' } })).body.mood, 'clear');
  assert.equal((await call('GET', '/progress', { token })).body.journey[0].mood, 'clear');
});

test('bad headers and bodies give the error shape', async () => {
  const { body: { token } } = await call('POST', '/users', { body: { name: 'Bo' } });
  const brand = await call('GET', '/today', { token, headers: { 'x-brand': 'tarotify' } });
  assert.equal(brand.status, 400);
  assert.equal(brand.body.error.code, 'invalid_input');
  const tz = await call('GET', '/today', { token, headers: { 'x-timezone': 'Mars/Olympus' } });
  assert.equal(tz.status, 400);
  const res = await fetch(`${base}/draws`, { method: 'POST', headers: { authorization: `Bearer ${token}`, 'x-brand': 'lull' }, body: '{nope' });
  assert.equal(res.status, 400);
  assert.equal((await call('GET', '/nowhere', { token })).body.error.code, 'not_found');
});

test('the client files are served at / and nothing outside them', async () => {
  const { mkdtemp, writeFile } = await import('node:fs/promises');
  const { tmpdir } = await import('node:os');
  const { join } = await import('node:path');
  const root = await mkdtemp(join(tmpdir(), 'tarot-client-'));
  await writeFile(join(root, 'index.html'), '<h1>nine</h1>');
  await writeFile(join(root, 'app.js'), 'ok()');
  const s = createHttpServer(createApp({ db: openDb(), claude: fakeClaude() }), { staticRoot: root });
  await new Promise((r) => s.listen(0, r));
  const at = `http://127.0.0.1:${s.address().port}`;
  try {
    const index = await fetch(`${at}/`);
    assert.equal(index.headers.get('content-type'), 'text/html; charset=utf-8');
    assert.equal(await index.text(), '<h1>nine</h1>');
    assert.equal((await fetch(`${at}/app.js`)).headers.get('content-type'), 'text/javascript; charset=utf-8');
    assert.equal((await fetch(`${at}/%2e%2e/%2e%2e/etc/passwd`)).status, 404);
    assert.equal((await fetch(`${at}/missing.css`)).status, 404);
    assert.equal((await fetch(`${at}/api/today`)).status, 401); // the API still answers
  } finally {
    s.close();
  }
});

// Both used to reject unhandled, which stops the whole Node process (audit of 17 Nov 2026).
test('a bad URL or an unknown reading stream gets an error, and the server stays up', async () => {
  const { mkdtemp, writeFile } = await import('node:fs/promises');
  const { tmpdir } = await import('node:os');
  const { join } = await import('node:path');
  const root = await mkdtemp(join(tmpdir(), 'tarot-client-'));
  await writeFile(join(root, 'index.html'), '<h1>nine</h1>');
  const rejections = [];
  const onRejection = (err) => rejections.push(err);
  process.on('unhandledRejection', onRejection);
  const s = createHttpServer(createApp({ db: openDb(), claude: fakeClaude() }), { staticRoot: root });
  await new Promise((r) => s.listen(0, r));
  const at = `http://127.0.0.1:${s.address().port}`;
  try {
    const bad = await fetch(`${at}/%E0%A4%A`, { signal: AbortSignal.timeout(2000) });
    assert.equal(bad.status, 400);
    assert.equal((await bad.json()).error.code, 'invalid_input');

    const { token } = await (await fetch(`${at}/api/users`, {
      method: 'POST', headers: { 'content-type': 'application/json', 'x-timezone': TZ }, body: JSON.stringify({ name: 'Ana' }),
    })).json();
    const missing = await fetch(`${at}/api/readings/r_nope/stream`, { headers: { authorization: `Bearer ${token}` }, signal: AbortSignal.timeout(2000) });
    assert.equal(missing.status, 404);
    assert.equal((await missing.json()).error.code, 'not_found');

    await new Promise((r) => setTimeout(r, 20));
    assert.deepEqual(rejections, []);
    assert.equal((await fetch(`${at}/`)).status, 200); // still serving
  } finally {
    process.off('unhandledRejection', onRejection);
    s.close();
  }
});

test('behind a proxy, a made-up X-Forwarded-For does not get around the account limit (audit 25 Nov, item 7)', async () => {
  const s = createHttpServer(createApp({ db: openDb(), claude: fakeClaude() }), { trustProxy: true, accountLimit: { perMinute: 2, perHour: 2 } });
  await new Promise((r) => s.listen(0, r));
  const make = (spoofed) => fetch(`http://127.0.0.1:${s.address().port}/api/users`, {
    method: 'POST',
    // The client wrote the first address; the proxy added the real one at the end.
    headers: { 'x-timezone': TZ, 'x-forwarded-for': `${spoofed}, 203.0.113.7` },
    body: '{"name":""}',
  });
  try {
    assert.equal((await make('10.0.0.1')).status, 201);
    assert.equal((await make('10.0.0.2')).status, 201);
    assert.equal((await make('10.0.0.3')).status, 429);
  } finally {
    s.close();
  }
});
