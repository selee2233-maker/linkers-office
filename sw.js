/* LINKERS 비서실 — 최소 서비스 워커 (설치 가능 조건 + 오프라인 시 마지막 응답)
   v12: 앱 아이콘을 흰 종이를 찢고 나온 인물 포트레이트로 교체(스쿼클 회색 테두리 제거·풀블리드
        흰 종이 + 개구부·인물 80.5% 안전영역). 오피스 맵을 2048px HD(assets/office-hd.webp)로
        교체(확대해도 선명), 대표실에 5만원권 현금 다발 추가, 지도 핀치/더블탭 확대 +
        캐릭터 표시/숨김 토글 지원. 캐시 이름을 v12 로 올림.
   v11: 아이콘 이중 테두리 제거 — 매트 블랙 풀블리드 + 크림 창·스타버스트 60% 중앙 배치. */
var CACHE = 'linkers-office-v12';
var PRECACHE = ['assets/office-hd.webp?v=12', 'icon-192.png?v=12', 'icon-512.png?v=12'];

self.addEventListener('install', function (event) {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE).then(function (c) {
      return Promise.all(PRECACHE.map(function (u) {
        return c.add(u).catch(function () { /* 개별 실패는 무시 */ });
      }));
    })
  );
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
