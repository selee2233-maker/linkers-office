/* LINKERS 비서실 — 최소 서비스 워커 (설치 가능 조건 + 오프라인 시 마지막 응답)
   v17: 오피스 맵을 위에서 내려다보는(탑다운 2.5D) 직사각형 풀블리드 평면도로 새로 제작(assets/office-v17.webp, 2048²).
        아이소메트릭 각도에서 생기던 모서리 여백을 없애 사무실이 프레임 끝까지 차고, 대표실·대회의실·4파트·라운지
        배치를 평면도에 맞춰 다시 잡음. 배지·캐릭터 좌표도 새 도면 기준으로 재조정. 캐시 이름을 v17 으로 올림.
   v16: 앱 아이콘을 새 디자인(크림 타일 + 캐릭터 + '비서실' 배지)으로 교체. 타일 바깥 검정 모서리를
        크림·배지 톤으로 채워 풀블리드 정사각형으로 만들고 테두리 선·림을 제거해 삼성 스쿼클 마스크와
        겹쳐도 이중 테두리가 생기지 않게 함. 아이콘 요청 ?v=16, 캐시 이름을 v16 으로 올림.
   v15: 바닥 카페트만 다크 차콜/딥 웜 그레이 직조 카페트로 교체 — 밝은 화이트·오크 책상,
        대회의실 테이블, 주광·코브 조명, 대표실 5만원권 다발 등은 v14 그대로 유지.
        캐릭터 레이어에 👑 대표이사(왕관 쓴 사장님)를 대표실 책상 자리에 추가. 캐시 이름을 v15 로 올림.
   v14: 오피스를 전체적으로 밝게 재조명 — 사무실 전체(대표실·대회의실·홀·라운지) 바닥을
        밝은 크림/웜 베이지 직조 카페트로, 홀 4개 곡선 워크스테이션은 매트 화이트 상판 +
        라이트 내추럴 오크 수납, 대회의실 테이블은 라이트 오크 + 크림 의자로 교체.
        대표실은 블랙·골드·월넛 럭셔리 포인트와 5만원권 다발을 유지하되 밝은 러그·코브 조명으로
        톤을 올리고, 건물 외곽 프레임만 다크로 남겨 #0B0F19 배경과 이어지게 함. 캐시 이름을 v14 로 올림.
   v13: 오피스 맵을 전면 인테리어 리모델링 — 사무실 전체(대표실·대회의실·홀·라운지)에
        웜 토프/차콜 직조 카페트, 가운데 4개 파트를 곡선형 Y 모듈러 워크스테이션
        (오크 상판·패브릭 파티션·듀얼 모니터 암·데스크 램프·화분·메쉬 의자)으로 교체,
        대표실은 매트 블랙·월넛 패널링 + 대리석 포인트 + 터프티드 가죽 소파 + 5만원권 다발.
        배경에서는 로봇·글자·배지를 모두 제거(HTML 오버레이로만 표시). 캐시 이름을 v13 으로 올림.
   v12: 앱 아이콘을 흰 종이를 찢고 나온 인물 포트레이트로 교체(스쿼클 회색 테두리 제거·풀블리드
        흰 종이 + 개구부·인물 80.5% 안전영역). 오피스 맵을 2048px HD(assets/office-hd.webp)로
        교체(확대해도 선명), 대표실에 5만원권 현금 다발 추가, 지도 핀치/더블탭 확대 +
        캐릭터 표시/숨김 토글 지원. 캐시 이름을 v12 로 올림.
   v11: 아이콘 이중 테두리 제거 — 매트 블랙 풀블리드 + 크림 창·스타버스트 60% 중앙 배치. */
var CACHE = 'linkers-office-v17';
var PRECACHE = ['assets/office-v17.webp?v=17',
  'assets/crew/secretary.png?v=17', 'assets/crew/ceo.png?v=17', 'assets/crew/hq.png?v=17',
  'assets/crew/sports.png?v=17', 'assets/crew/coffee.png?v=17', 'assets/crew/viral.png?v=17',
  'assets/crew/yt.png?v=17', 'icon-192.png?v=16', 'icon-512.png?v=16'];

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
