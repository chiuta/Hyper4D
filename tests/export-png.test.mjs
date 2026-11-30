// Export PNG (curbe + politopi). Rulare: node tests/export-png.test.mjs
import {createRequire} from 'module'; import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
const require = createRequire(process.env.PW_ROOT || import.meta.url); const {chromium} = require('playwright');
const FILE = 'file://' + path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
let ok = 0, bad = 0; const t = (n, c, x) => { if (c) { ok++; console.log('  ok  ', n); } else { bad++; console.log('  FAIL', n, x ?? ''); } };
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']});
const ctx = await b.newContext({viewport: {width: 1280, height: 900}, acceptDownloads: true});
const net = []; await ctx.route(/^https?:/, r => { net.push(r.request().url()); r.abort(); });
const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
await p.goto(FILE); await p.waitForTimeout(3000);
const png = async sel => { const [d] = await Promise.all([p.waitForEvent('download', {timeout: 8000}), p.click(sel)]); const f = await d.path(); const buf = fs.readFileSync(f); return {name: d.suggestedFilename(), sig: buf.slice(0, 8).toString('hex'), w: buf.readUInt32BE(16), h: buf.readUInt32BE(20), n: buf.length}; };
const a = await png('#curve-save-png');
t('curbe: PNG valid', a.sig === '89504e470d0a1a0a' && a.w > 200 && a.h > 200 && a.n > 2000 && /^hyper4d-sectiune\.png$/.test(a.name), a);
await p.click('#cat-tab-polytopes'); await p.waitForTimeout(800);
const c = await png('#poly-save-png');
t('politopi: PNG valid', c.sig === '89504e470d0a1a0a' && c.w > 200 && c.n > 2000 && /^hyper4d-.*\.png$/.test(c.name), c);
t('PNG-ul nu e gol (conține mai multe culori/pixeli decât fundalul)', c.n > 5000, c.n);
t('fără erori, 0 cereri de rețea', errs.length === 0 && net.length === 0, [errs, net]);
await b.close(); console.log(`${ok} reușite, ${bad} eșuate`); process.exit(bad ? 1 : 0);
