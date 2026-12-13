// ACORDAJ — pachetele colegilor: un fișier peste 2 MB e respins (nu e citit întreg în memorie); unul valid mic e importat.
// Rulare: node tests/import-size.test.mjs   (PW_ROOT=<director cu node_modules/playwright> dacă playwright nu e instalat local)
import {createRequire} from 'module'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
const require = createRequire(process.env.PW_ROOT || import.meta.url);
const {chromium} = require('playwright');
const APP = 'file://' + path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'acordaj-')); let fail = 0;
const ok = (c, n, i) => { if (c) console.log('  ok   ' + n); else { fail++; console.log('  FAIL ' + n + ' ' + (i === undefined ? '' : JSON.stringify(i))); } };
const b = await chromium.launch({args: ['--no-sandbox']}); const p = await (await b.newContext({viewport: {width: 1200, height: 900}})).newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
await p.goto(APP); await p.waitForTimeout(3500); await p.keyboard.press('Escape');
await p.evaluate(() => { SUB.data = 'gp'; FEATV.data(); });
ok(await p.evaluate(() => !!document.getElementById('pkIm')), 'câmpul de import pachete există');
const big = path.join(tmp, 'mare.json'); fs.writeFileSync(big, JSON.stringify({t: 'acordaj-pack', name: 'Ana', done: [], pad: 'a'.repeat(2.2e6)}));
const small = path.join(tmp, 'mic.json'); fs.writeFileSync(small, JSON.stringify({t: 'acordaj-pack', name: 'Ana', done: [1, 2, 99999999], rate: {'1': 5}, notes: {}}));
await p.setInputFiles('#pkIm', big); await p.waitForTimeout(500);
const peers = () => p.evaluate(() => { const o = []; for (const k of Object.keys(localStorage)) { const v = localStorage.getItem(k); if (v && v.includes('"peers"')) o.push(v.includes('"Ana"') ? 'Ana' : 'peers'); } return o.join(); });
ok(!/Ana/.test(await peers()), 'pachet de 2,2 MB respins (nu apare în stocare)');
await p.setInputFiles('#pkIm', small); await p.waitForTimeout(500);
ok(/Ana/.test(await peers()), 'pachet mic valid importat', await peers());
ok(errs.length === 0, 'fără erori JS', errs);
await b.close(); process.exit(fail ? 1 : 0);
