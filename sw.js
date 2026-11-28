/* LINKERS 비서실 — 최소 서비스 워커 (설치 가능 조건 + 오프라인 시 마지막 응답)
   v9: 앱을 열 때마다(새로고침·포그라운드 복귀) Worker GET /live 로 4개 파트 실제 Slack 현황을
       불러와 오피스 맵·회의실·작업실·비서현황·바텀시트를 덮어쓴다.
       11/28 낮 고정 문구(D1 토큰·Cloudflare 토큰 설정 열기 등)는 제거.
       — 설치된 앱도 새 버전을 받도록 캐시 이름을 올림 */
var CACHE = 'linkers-office-v9';

self.addEventListener('install', function (event) {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (k) { return k !== CACHE; })
            .map(function (k) { return caches.delete(k); })
      );
    }).then(function () { return self.clients.claim(); })
  );
});

/* 네트워크 우선, 실패하면 캐시 → 그래도 없으면 그대로 오류 */
self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  event.respondWith(
    fetch(req).then(function (res) {
      if (res && res.ok && new URL(req.url).origin === self.location.origin) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(req).then(function (hit) {
        return hit || caches.match('./');
      });
    })
  );
});
