/* Autism Hero service worker. Generated into public/sw.js by scripts/make-sw.mjs on every build.
   VERSION changes with each build, so old caches are removed on activate. */
const VERSION = '__VERSION__';
const CACHE = 'ah-' + VERSION;
const ASSETS = __ASSETS__;
const PAGES = __PAGES__;

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const failed = [];
    await Promise.all(ASSETS.map(async (u) => {
      try { const r = await fetch(u, { cache: 'reload' }); if (!r.ok) throw new Error(r.status); await cache.put(u, r); }
      catch (e) { failed.push(u); }
    }));
    // Pages: best effort, a failed page is fetched when first visited.
    await Promise.all(PAGES.map(async (u) => {
      try { const r = await fetch(u, { cache: 'reload' }); if (r.ok && !r.redirected) await cache.put(u, r); } catch (e) {}
    }));
    if (failed.length) { await caches.delete(CACHE); throw new Error('Precache failed: ' + failed.slice(0, 3).join(', ')); }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('ah-') && k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

const STATIC = ['/_next/static/', '/audio/', '/icons/', '/brand/'];

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || url.pathname === '/sw.js') return;
  if (req.headers.has('range')) { event.respondWith(ranged(req)); return; }
  if (req.mode === 'navigate') { event.respondWith(page(req, url)); return; }
  if (url.searchParams.has('_rsc') || req.headers.get('RSC')) return; // Next client navigation: on failure Next does a full page load, which page() serves
  if (STATIC.some((p) => url.pathname.startsWith(p)) || url.pathname.endsWith('.webmanifest')) { event.respondWith(cacheFirst(req)); return; }
  event.respondWith(networkFirst(req));
});

async function cacheFirst(req) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(req.url);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) cache.put(req.url, res.clone());
  return res;
}

async function networkFirst(req) {
  const cache = await caches.open(CACHE);
  try {
    const res = await fetch(req);
    if (res.ok) cache.put(req.url, res.clone());
    return res;
  } catch (e) {
    const hit = await cache.match(req.url);
    return hit || Response.error();
  }
}

function withTimeout(p, ms) {
  return new Promise((resolve, reject) => { const t = setTimeout(() => reject(new Error('timeout')), ms); p.then((v) => { clearTimeout(t); resolve(v); }, (e) => { clearTimeout(t); reject(e); }); });
}

async function page(req, url) {
  const cache = await caches.open(CACHE);
  try {
    const res = await withTimeout(fetch(req), 4000);
    if (res.ok && !res.redirected) cache.put(url.pathname, res.clone());
    return res;
  } catch (e) {
    const hit = await cache.match(url.pathname);
    if (hit) return hit;
    const offlineUrl = url.pathname === '/en' || url.pathname.startsWith('/en/') ? '/en/offline' : '/offline';
    return (await cache.match(offlineUrl)) || Response.error();
  }
}

// Audio elements ask for byte ranges. Serve them from the cached full file as 206 responses.
async function ranged(req) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(req.url);
  if (!hit) return fetch(req);
  const buf = await hit.arrayBuffer();
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.get('range') || '');
  const size = buf.byteLength;
  let start = m && m[1] ? parseInt(m[1], 10) : 0;
  let end = m && m[2] ? parseInt(m[2], 10) : size - 1;
  if (m && !m[1] && m[2]) { start = size - parseInt(m[2], 10); end = size - 1; }
  end = Math.min(end, size - 1);
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    headers: { 'Content-Type': hit.headers.get('Content-Type') || 'audio/mpeg', 'Content-Range': 'bytes ' + start + '-' + end + '/' + size, 'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes' }
  });
}
