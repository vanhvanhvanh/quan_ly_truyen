self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const fresh = e.request.mode === 'navigate' ? { cache: 'no-store' } : {};
  e.respondWith(
    fetch(e.request, fresh).catch(() => new Response('Bạn đang ngoại tuyến', {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' }
    }))
  );
});
