// 오프라인에서도 앱이 열리도록 파일을 보관해 두는 도우미 (서비스 워커)
// - 인터넷이 되면 항상 최신 파일을 받아 오고(그래서 업데이트가 바로 보임), 받은 파일을 보관해 둔다.
// - 인터넷이 안 되면 보관해 둔 파일로 앱을 연다.
// - 기록 데이터는 여기서 다루지 않는다 (기록은 storage.js가 따로 저장).

const CACHE = 'my-day-v1';

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(['./', './index.html'])),
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return res;
      })
      .catch(async () => {
        const cached = await caches.match(req);
        if (cached) return cached;
        if (req.mode === 'navigate') return caches.match('./index.html');
        return Response.error();
      }),
  );
});
