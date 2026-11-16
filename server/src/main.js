import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { openDb } from './db.js';
import { createApp } from './app.js';
import { createClaude } from './claude.js';
import { createHttpServer } from './server.js';

const port = Number(process.env.PORT) || 8880;
// Data lives in server/data/ (git-ignored), wherever the server is started from.
const db = openDb(process.env.TAROT_DB || fileURLToPath(new URL('../data/tarot.db', import.meta.url)));
const app = createApp({ db, claude: createClaude(), demo: process.env.DEMO === '1' });

// The client, served at /. TAROT_CLIENT=off serves the API only.
const client = process.env.TAROT_CLIENT ?? fileURLToPath(new URL('../../client', import.meta.url));
const staticRoot = client === 'off' ? null : resolve(client);

createHttpServer(app, { corsOrigin: process.env.CORS_ORIGIN || '*', staticRoot }).listen(port, () => {
  console.log(`tarot api on http://localhost:${port}/api (demo ${process.env.DEMO === '1' ? 'on' : 'off'})`);
  if (staticRoot) console.log(`app on http://localhost:${port}/ (from ${staticRoot})`);
});
