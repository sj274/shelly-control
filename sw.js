/* Shelly Control PWA 1 — live data only, no application caches. */
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.mode !== 'navigate') return;
  const url = new URL(request.url);
  const scope = new URL(self.registration.scope);
  if (url.origin !== scope.origin ||
      (url.pathname !== scope.pathname && url.pathname !== new URL('index.html', scope).pathname)) return;
  event.respondWith(fetch(request, {cache: 'no-store'}).catch(() => new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Shelly Control</title><style>body{font:16px system-ui;background:#192631;color:#edf5fc;max-width:480px;margin:12vh auto;padding:24px}button{font:inherit;background:#71b7ec;color:#162636;border:0;border-radius:8px;padding:12px 24px}</style></head><body><h1>Shelly Control</h1><p>No connection / Ei verkkoyhteyttä.</p><p>Current device status is unavailable. Reconnect and retry.</p><p>Releiden tilaa ei voida vahvistaa. Yhdistä verkkoon ja yritä uudelleen.</p><button onclick="location.reload()">Retry / Yritä uudelleen</button></body></html>`,
    {status:503, headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}}
  )));
});
