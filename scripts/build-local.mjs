// The phone runs the server's own code (server/src), so the app needs no server (decision of
// 26 Nov 2026: with no live AI there is nothing a server must keep secret). This copies that code
// into client/local/ with each `node:` import pointed at a small stand-in in client/shims/,
// together with the written texts and sql.js (SQLite as WebAssembly). client/localapi.js runs it.
// Run before every `cap copy` / `cap sync`; client/local/ is not committed.
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync, copyFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const out = `${root}client/local`;
// The HTTP server, its entry point and the push scheduler have no place on the phone.
const SKIP = new Set(['main.js', 'server.js', 'notify.js']);
const SHIMS = new Set(['crypto', 'events', 'fs', 'url', 'path', 'sqlite']);

rmSync(out, { recursive: true, force: true });
mkdirSync(`${out}/src`, { recursive: true });
mkdirSync(`${out}/texts`, { recursive: true });

for (const file of readdirSync(`${root}server/src`).filter((f) => f.endsWith('.js') && !SKIP.has(f))) {
  const code = readFileSync(`${root}server/src/${file}`, 'utf8').replace(/from '(node:[\w/]+)'/g, (_, mod) => {
    const name = mod.slice(5);
    if (!SHIMS.has(name)) throw new Error(`server/src/${file} imports ${mod}, which has no stand-in in client/shims/`);
    return `from '../../shims/${name}.js'`;
  });
  writeFileSync(`${out}/src/${file}`, code);
}
for (const tone of ['gentle', 'direct']) copyFileSync(`${root}server/texts/${tone}.json`, `${out}/texts/${tone}.json`);
for (const f of ['sql-wasm.js', 'sql-wasm.wasm']) copyFileSync(`${root}node_modules/sql.js/dist/${f}`, `${out}/${f}`);
console.log('client/local/ ready: the server code, the texts and sql.js.');
