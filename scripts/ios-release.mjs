// Prepares the iOS app for an App Store build: copies client/ into the app, then puts
// ios/config.release.js in place of the test config.js. Archive in Xcode (Product → Archive)
// right after. `npm run ios:sync` puts the test config back.
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = fileURLToPath(new URL('..', import.meta.url));
const source = readFileSync(`${root}ios/config.release.js`, 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(source, sandbox);
const cfg = sandbox.window.NINE_CONFIG ?? {};

const problems = [];
if (!/^https:\/\/[^/]+/.test(cfg.nativeApi ?? '')) problems.push('nativeApi must be the production server, starting with https://');
if (cfg.nativeDemo !== false) problems.push('nativeDemo must be false');
for (const key of ['privacyUrl', 'termsUrl']) if (!/^https:\/\//.test(cfg[key] ?? '')) problems.push(`${key} must be a public https:// page`);
if (!/^[^@\s]+@[^@\s]+$/.test(cfg.supportEmail ?? '')) problems.push('supportEmail must be an email address');
if (problems.length) {
  console.error(`ios/config.release.js is not ready:\n${problems.map((p) => `  - ${p}`).join('\n')}`);
  process.exit(1);
}

execFileSync('npx', ['cap', 'copy', 'ios'], { cwd: root, stdio: 'inherit' });
writeFileSync(`${root}ios/App/App/public/config.js`, source);
console.log('Release config in place. In Xcode: choose "Any iOS Device", then Product → Archive.');
