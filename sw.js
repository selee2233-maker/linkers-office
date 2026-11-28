/* LINKERS 비서실 — 최소 서비스 워커 (설치 가능 조건 + 오프라인 시 마지막 응답)
   v11: 아이콘 이중 테두리 제거 — 캔버스를 매트 블랙(#1A1918)으로 꽉 채우고 크림 창+스타버스트만
        가운데 60%로 축소(바깥 스쿼클 윤곽/모서리 음영 삭제). manifest·link 아이콘 ?v=11.
   v10: 앱 아이콘을 매트 블랙 스쿼클 + 웜 크림 + 8각 스타버스트 아이콘으로 교체(v9의 금색 왕관 → 새 이미지).
        상단 헤더 아이콘·manifest·apple-touch-icon 를 icon-192/512(+maskable) 로 통일하고 ?v=10 으로 캐시 무효화.
        — 설치된 앱도 새 버전을 받도록 캐시 이름을 올림 */
var CACHE = 'linkers-office-v11';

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
