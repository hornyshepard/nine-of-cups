// Prepares the iOS app for an App Store build: copies client/ into the app, then puts
// ios/config.release.js in place of the test config.js. Archive in Xcode (Product → Archive)
// right after. `npm run ios:sync` puts the test config back.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = fileURLToPath(new URL('..', import.meta.url));
const source = readFileSync(`${root}ios/config.release.js`, 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(source, sandbox);
const cfg = sandbox.window.NINE_CONFIG ?? {};

const problems = [];
// local: true runs the server's code inside the app (client/localapi.js), so no server address is needed.
if (cfg.local !== true && !/^https:\/\/[^/]+/.test(cfg.nativeApi ?? '')) problems.push('nativeApi must be the production server, starting with https://, or local must be true');
if (cfg.nativeDemo !== false) problems.push('nativeDemo must be false');
for (const key of ['privacyUrl', 'termsUrl']) if (!/^https:\/\//.test(cfg[key] ?? '')) problems.push(`${key} must be a public https:// page`);
if (!/^[^@\s]+@[^@\s]+$/.test(cfg.supportEmail ?? '')) problems.push('supportEmail must be an email address');
// Plus and reminders stay off until purchases (RevenueCat) and push (APNs) are wired in the app.
if (cfg.plus !== false) problems.push('plus must be false: purchases are not wired yet');
if (cfg.reminders !== false) problems.push('reminders must be false: push is not wired yet');
// The drafts in client/ carry [OWNER NAME]-style blanks until someone fills them in.
for (const page of ['privacy.html', 'terms.html']) {
  const blanks = readFileSync(`${root}client/${page}`, 'utf8').match(/\[[A-Z][A-Z ]+\]/g);
  if (blanks) problems.push(`client/${page} still has blanks: ${[...new Set(blanks)].join(', ')}`);
}
if (problems.length) {
  console.error(`ios/config.release.js is not ready:\n${problems.map((p) => `  - ${p}`).join('\n')}`);
  process.exit(1);
}

execFileSync('node', [`${root}scripts/build-local.mjs`], { cwd: root, stdio: 'inherit' });
execFileSync('npx', ['cap', 'copy', 'ios'], { cwd: root, stdio: 'inherit' });
writeFileSync(`${root}ios/App/App/public/config.js`, source);
// Files for us, not for the app (audit 25 Nov 2026): the effects lab and the client's notes.
for (const extra of ['lab.html', 'README.md']) rmSync(`${root}ios/App/App/public/${extra}`, { force: true });
console.log('Release config in place. In Xcode: choose "Any iOS Device", then Product → Archive.');
