// Runs after `next build`: writes public/sw.js with the list of files to precache and a version stamp.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const walk = (dir, base) => fs.existsSync(dir)
  ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => d.isDirectory() ? walk(path.join(dir, d.name), base + '/' + d.name) : [base + '/' + d.name])
  : [];

const buildId = fs.readFileSync(path.join(root, '.next/BUILD_ID'), 'utf8').trim();
const assets = [
  ...walk(path.join(root, '.next/static'), '/_next/static').filter((f) => !f.endsWith('.map') && !f.endsWith('.woff')),
  ...walk(path.join(root, 'public/audio'), '/audio'),
  ...walk(path.join(root, 'public/icons'), '/icons'),
  ...walk(path.join(root, 'public/brand'), '/brand'),
  '/ar/manifest.webmanifest', '/en/manifest.webmanifest'
];
const map = JSON.parse(fs.readFileSync(path.join(root, 'src/lib/pagemap.json'), 'utf8'));
const routes = new Set(['/', '/install', '/offline', '/app/communication', '/app/schedules/play']);
for (const p of map) routes.add(p.route.replace(/:[A-Za-z]+/g, 'sample'));
const pages = [...routes].flatMap((r) => ['ar', 'en'].map((l) => '/' + l + (r === '/' ? '' : r)));

const tpl = fs.readFileSync(path.join(root, 'scripts/sw.template.js'), 'utf8');
const out = tpl.replace('__VERSION__', buildId).replace('__ASSETS__', JSON.stringify(assets, null, 1)).replace('__PAGES__', JSON.stringify(pages, null, 1));
fs.writeFileSync(path.join(root, 'public/sw.js'), out);
const mb = assets.reduce((n, a) => { const f = a.startsWith('/_next/static') ? path.join(root, '.next/static', a.slice('/_next/static'.length)) : path.join(root, 'public', a); return n + (fs.existsSync(f) ? fs.statSync(f).size : 0); }, 0) / 1e6;
console.log(`sw.js: version ${buildId}, ${assets.length} assets (${mb.toFixed(1)} MB), ${pages.length} pages`);
