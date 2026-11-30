// Antetul „Ce este / Ce nu este / Ce spun dovezile” în „Despre”, în cele 8 limbi. Rulare: node tests/antet.test.mjs
import {createRequire} from 'module';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const require = createRequire(process.env.PW_ROOT || import.meta.url);
const {chromium} = require('playwright');
const FILE = 'file://' + path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
let pass = 0, fail = 0;
const ok = (c, n, i) => { if (c) { pass++; console.log('  ok   ' + n); } else { fail++; console.log('  FAIL ' + n + (i === undefined ? '' : ' ' + JSON.stringify(i).slice(0, 300))); } };
const LABELS = {ro: ['Ce este', 'Ce nu este', 'Ce spun dovezile'], en: ['What it is', 'What it is not', 'What the evidence says'], fr: ['Ce que c’est', 'Ce que ce n’est pas', 'Ce que disent les preuves'], it: ['Che cos’è', 'Che cosa non è', 'Cosa dicono le prove'], es: ['Qué es', 'Qué no es', 'Qué dicen las pruebas'], pt: ['O que é', 'O que não é', 'O que dizem as provas'], de: ['Was es ist', 'Was es nicht ist', 'Was die Belege sagen'], hu: ['Mi ez', 'Mi nem ez', 'Mit mondanak a bizonyítékok']};
const browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']});
const ctx = await browser.newContext({viewport: {width: 1280, height: 800}, locale: 'ro-RO'});
const reqs = []; await ctx.route(/^https?:/, r => { reqs.push(r.request().url()); r.abort(); });
const page = await ctx.newPage(); const errs = []; page.on('pageerror', e => errs.push(e.message));
await page.goto(FILE); await page.waitForTimeout(800);
for (const [lang, labels] of Object.entries(LABELS)) {
  await page.evaluate(l => setSet('ui', l), lang); await page.waitForTimeout(1800);
  await page.evaluate(() => { show('about'); renderAbout(); }); await page.waitForTimeout(1200);
  const heads = await page.$$eval('#evidBox h3', n => n.map(x => x.textContent.trim()));
  const paras = await page.$$eval('#evidBox p', n => n.map(x => x.textContent.trim()));
  ok(JSON.stringify(heads) === JSON.stringify(labels), `${lang}: titluri ${labels.join(' / ')}`, heads);
  ok(paras.length === 4 && paras.every(x => x.length > 20), `${lang}: 4 paragrafe`, paras.map(x => x.length));
  ok(/\(0–4\)/.test(paras[3] || '') && /Barnum/.test(paras[2] || ''), `${lang}: nivel 0 și Barnum`, paras[3]);
  if (lang !== 'ro') ok(!/Reiki, inițierile/.test(paras[2] || ''), `${lang}: textul e tradus`, paras[2]);
}
ok(errs.length === 0, '0 erori JS', errs); ok(reqs.length === 0, '0 cereri de rețea', reqs);
console.log(`\n${pass} reușite, ${fail} eșuate`); await browser.close(); process.exit(fail ? 1 : 0);
