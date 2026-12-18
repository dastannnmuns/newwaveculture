// newwave app: network-first, offline fallback to cache
const C = 'nw-app-v2';
const SHELL = ['/app', '/favicon.svg?v=3', '/apple-touch-icon.png?v=3', '/img/works/neon.jpg', '/img/works/billionco.jpg', '/img/works/batyr.jpg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(SHELL)).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin || r.url.includes('/api/') || r.headers.has('range') || /\.mp4(\?|$)/.test(r.url)) return;
  e.respondWith(fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); } return res; }).catch(() => caches.match(r).then(m => m || caches.match('/app'))));
});
