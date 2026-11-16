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
