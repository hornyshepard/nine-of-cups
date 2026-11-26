import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { openDb } from './db.js';
import { createApp } from './app.js';
import { createClaude } from './claude.js';
import { createHttpServer, demoProblem } from './server.js';
import { createNotifier } from './notify.js';
import { BRAND_IDS } from './brands.js';

const demoRefused = demoProblem(process.env);
if (demoRefused) {
  console.error(demoRefused);
  process.exit(1);
}

const port = Number(process.env.PORT) || 8880;
// Data lives in server/data/ (git-ignored), wherever the server is started from.
const dbPath = process.env.TAROT_DB || fileURLToPath(new URL('../data/tarot.db', import.meta.url));
mkdirSync(dirname(dbPath), { recursive: true }); // a fresh checkout or a new host has no data/ yet
const db = openDb(dbPath);
// A cut-off for the whole server: past this many output tokens in 24 hours, readings use the card meanings.
const dailyOutputTokens = Number(process.env.DAILY_OUTPUT_TOKENS ?? 300_000) || null;
const app = createApp({ db, claude: createClaude(), demo: process.env.DEMO === '1', dailyOutputTokens });

// The client, served at /. TAROT_CLIENT=off serves the API only.
const client = process.env.TAROT_CLIENT ?? fileURLToPath(new URL('../../client', import.meta.url));
const staticRoot = client === 'off' ? null : resolve(client);

// The notification scheduler: once a minute. NOTIFY=off turns it off.
if (process.env.NOTIFY !== 'off') {
  const notifier = createNotifier({ db, brands: BRAND_IDS, getOffer: app.offerFor });
  setInterval(() => notifier.tick().catch((err) => console.error('notifier failed', err)), 60_000).unref();
}

createHttpServer(app, { corsOrigin: process.env.CORS_ORIGIN || '*', staticRoot, trustProxy: process.env.TRUST_PROXY === '1' }).listen(port, () => {
  console.log(`tarot api on http://localhost:${port}/api (demo ${process.env.DEMO === '1' ? 'on' : 'off'})`);
  if (staticRoot) console.log(`app on http://localhost:${port}/ (from ${staticRoot})`);
});
