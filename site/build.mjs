import { DECK } from '/Users/dumitrubabara/Projects/nine-of-cups/client/core/deck.js';
import fs from 'node:fs';
const g = JSON.parse(fs.readFileSync('/Users/dumitrubabara/Projects/nine-of-cups/client/texts/gentle.json','utf8')).cards;
const pick = (t) => ({ t: t.title, g: t.gist, d: t.do, p: t.plan_1, a: t.avoid_1, i: t.if_then_1 });
const out = DECK.map(c => ({ id: c.id, n: c.name, up: pick(g[c.id].up.general), rev: pick(g[c.id].reversed?.general ?? g[c.id].rev.general) }));
fs.writeFileSync(process.argv[2], '[\n' + out.map(o => JSON.stringify(o)).join(',\n') + '\n]\n');
console.log(out.length, fs.statSync(process.argv[2]).size);
