/* LINKERS 비서실 — 최소 서비스 워커 (설치 가능 조건 + 오프라인 시 마지막 응답)
   v41: 첫 화면을 다크 차콜·웜 골드 '보드판'(벤토 타일)으로 개편.
        · 빠른 지시 · 오늘의 자금 흐름(3D 원형 게이지 + ± 막대 차트) · 진행 중인 할 일 · 프로젝트/채널 현황 · 2.5D 오피스 타일
        · 타일을 누르면 화면 중앙 확대 팝업 + 골드 '상세 보기' 버튼 → 회계업무/경영지원/메모 탭, 2.5D 오피스 전체화면으로 이동
        · 카드·버튼·칩·게이지·막대에 다층 그림자·상단 하이라이트 림·눌림(inset)을 넣은 입체(3D) 표현
        · 기능·ID·localStorage 키(linkers_finance_v1, linkers-office-memos-v1, linkers_hidden_todo_ts 등)는 v40 그대로
        · 헤더의 원래 'Linkers' 로고와 홈 화면 앱 아이콘(2D 네이비 '비서')은 그대로 유지
        manifest·아이콘 요청 ?v=41 → ?v=41, 캐시 이름을 v41 로 올림.
   v40: 홈 화면 앱 아이콘 4종만 2D 네이비 '비서' 로고로 재제작(헤더 로고는 v39 그대로 유지).
        대표님 폰 실측 렌더 배율 1.14배(런처 마스크 캔버스의 약 88%) 기준으로 maskable·any 모두
        글자 폭 75%(캔버스 384px) — 실기기 마스크에서 잘림 0픽셀 검증. manifest 의 icons 배열은
        maskable 을 any 보다 먼저 둔다. ?v=39 → ?v=41, 캐시 이름을 v40 으로 올림.
   v39: 헤더 로고의 외부 테두리·카드 박스 제거 — 투명 배경 메탈릭 'Linkers' 워드마크 글씨만
        앱 배경 위에 바로 올림(배경·테두리·그림자·라운드·안쪽 여백 삭제). manifest·아이콘 요청
        ?v=38 → ?v=39, 캐시 이름을 v39 로 올림.
   v38: 로고 교체 — 대표님이 보내 준 메탈릭 3D 'Linkers' 워드마크로 헤더 로고(assets/linkers-logo-v38.webp)와
        앱 아이콘(192·512, maskable 동일)을 바꿈. 안드로이드 One UI 중앙 크롭에서 양끝 L·s 가 잘리지 않도록
        아이콘 글자 폭을 캔버스의 62% 안전 영역에 맞추고 배경은 이미지 외곽색 계열(#040D15~#0F2638) 그라데이션.
        manifest·아이콘 요청 ?v=37 → ?v=38, 캐시 이름을 v38 로 올림.
   v37: #비서실-할일 ✓ 완료 시 Slack 이 cant_delete_message(직접 올린 글이라 봇이 지울 수 없음)로
        거절해도 목록에서 사라지게 — 지운 메시지의 ts 를 이 기기 localStorage(linkers_hidden_todo_ts)에
        기억해 두고 목록·개수에서 걸러 낸다(새로고침 후에도 유지). 안내는
        '목록에서 숨겼어요 (직접 올리신 슬랙 글이라 슬랙에는 남아 있어요)'. 봇이 올린 글은 기존처럼 Slack 에서 삭제.
        manifest·아이콘 요청 ?v=36 → ?v=37, 캐시 이름을 v37 으로 올림.
   v36: 앱 아이콘 교체 — 2D 네이비 스쿼클 타이포 로고(biseo-typo-2d-navy)를 풀블리드 정사각형으로 가공.
        흰 모서리를 배경 네이비(#06122D)로 채우고, '비서' 글자·주황 웨지를 아이콘 중앙 63% 안전 영역에
        여유 있게 축소·중앙 배치(192·512, maskable 동일) — 안드로이드 One UI 중앙 66% 크롭 대응.
        manifest·아이콘 요청 ?v=35 → ?v=36, 캐시 이름을 v36 으로 올림.
   v35: 메모 탭 대표님 메모 목록에 ✏️ 수정 · 🗑 삭제 버튼(v34 회계업무와 같은 라벨 버튼) 추가.
        ✏️ 를 누르면 기존 메모 내용이 채워진 수정 시트(바텀시트)가 열리고, 저장하면 같은 메모의 내용만
        갱신(updatedAt 기록, 기존 localStorage linkers-office-memos-v1 구조 그대로), 취소하면 변경 없이 닫힘.
        🗑 는 기존처럼 그 메모만 삭제. manifest·아이콘 요청 ?v=34 → ?v=35, 캐시 이름을 v35 로 올림.
   v33: 회계업무 요약 카드 — 들어올 돈·나갈 돈 금액을 순차액과 같은 크기(clamp(21px,6.6vw,27px))로 통일.
        manifest·아이콘 요청 ?v=32 → ?v=33. 캐시 이름을 v33 으로 올림.
   v32: 회계업무 확대 — 수입·지출 총금액(요약 카드·목록 헤더)을 크게·굵게 키우고(요약 카드는 한 줄씩 넓게),
        지출 유형에 '루틴 지출' 추가(날짜별 지출 | 루틴 지출 | 돈 생기면 바로).
        루틴 수입·루틴 지출은 🗑️ 삭제 전까지 매월 같은 날 반복 — ✓ 를 누르면 사라지지 않고
        lastPaidMonth 에 '이번 달 처리'만 기록한 뒤 다음 달 같은 날 D-day 로 넘어간다(↩ 로 취소).
        요약 카드 아래 '📅 일자별 자금 흐름 (당장 필요한 돈)' — 당장·날짜순 타임라인에 수입(+)·지출(−)과
        그 시점 누적 잔액을 표시하고, 마이너스 구간은 코랄 배경으로, 배너에는 '12/10까지 800,000원 부족'처럼
        가장 모자란 시점을 계산해 보여줌. 기존 localStorage(linkers_finance_v1) 구조는 그대로 읽고,
        v31 에서 done 처리된 루틴은 lastPaidMonth 로 옮겨 살림. manifest·아이콘 ?v=31 → ?v=32, 캐시 v32.
   v31: 회계업무 수입 유형 버튼 순서 변경 — '예정 수입' | '루틴 수입' (왼쪽부터)로 바꾸고
        기본 선택값도 '예정 수입'으로 맞춰 탭을 열자마자 '입금 예정일' 입력이 바로 보이게 함.
        manifest·아이콘 요청 ?v=30 → ?v=31. 캐시 이름을 v31 로 올림.
   v30: 메뉴 개편 + 회계업무(자금관리) 탭 추가.
        탭 이름을 비서보고서 · 회계업무 · 경영지원 · 업무중 · 직원들 · 메모 6개로 바꾸고
        .tabs 를 6등분 그리드로 조정해 375px 폰 폭에서도 한 줄에 들어가게 함.
        회계업무 탭은 미완료 기준 '들어올 돈 vs 나갈 돈' 요약(전체/이번 달/7일 내),
        수입(루틴·예정) / 지출(날짜별·돈 생기면 바로) 간편 등록, 초록·코랄 컬러 목록,
        D-day·우선순위 배지, 완료 내역 접기까지 이 기기 localStorage(linkers_finance_v1)에 저장.
        manifest·아이콘 요청 ?v=29 → ?v=30. 캐시 이름을 v30 으로 올림.
   v29: 앱 아이콘을 매트 패브릭 질감 풀블리드 로고(downloads/linkers-textile-v29-fit.png)로 교체.
        여백·패딩 0%, 원본 정사각형(1254²)을 LANCZOS 리샘플링만 해서
        icon-192/512(any) 와 icon-maskable-192/512 네 장 모두 100% 엣지투엣지로 저장.
        크림 퀼팅 패브릭이 아이콘 끝까지 차고, 중앙 네이비 L 과 오렌지 밑줄이 중앙 66% 안에 들어와
        One UI 스쿼클 마스크에서도 잘리지 않음(66% 크롭 안 여백 좌 25.4%·우 21.9%·상 21.3%·하 13.3%).
        아이콘 요청 ?v=28 → ?v=29. 캐시 이름을 v29 로 올림.
   v28: 앱 아이콘을 안드로이드 적응형 아이콘 크롭(중앙 66% 안전영역)에 맞춰 제작한
        downloads/linkers-pillow-v28.png 로 교체. 여백 0% 풀블리드를 LANCZOS 리샘플링만 해서
        icon-192/512(any) 와 icon-maskable-192/512 네 장 모두 엣지투엣지로 저장.
        크림 쿠션 위 네이비 L 과 오렌지 밑줄이 중앙 66% 안에 들어와 One UI 스쿼클 마스크에서도 잘리지 않음
        (66% 크롭 안 여백 좌 21.7%·우 18.0%·상 16.6%·하 10.5%).
        아이콘 요청 ?v=27 → ?v=28. 캐시 이름을 v28 로 올림.
   v27: 앱 아이콘을 쿠션 로고 원본(downloads/linkers-pillow-fullbleed-L.png) 그대로 풀블리드로 교체.
        여백·패딩 0%, 원본 정사각형을 LANCZOS 로 리샘플링만 해서 icon-192/512(any) 와
        icon-maskable-192/512 네 장 모두 100% 엣지투엣지로 채움(v26 처럼 안쪽에 축소 배치하지 않음).
        크림 쿠션 질감이 아이콘 끝까지 차고, 중앙 네이비 L 과 오렌지 밑줄은 원형·스쿼클 마스크에서도 잘리지 않음.
        아이콘 요청 ?v=26 → ?v=27. 캐시 이름을 v27 로 올림.
   v26: 앱 아이콘을 화이트 쿠션 + 네이비 L + 오렌지 밑줄(downloads/linkers-pillow-white-L.png)로 교체.
        원본의 흰 배경(254)을 순백(#FFFFFF)으로 올려 아이콘 배경과 이음매 없이 맞추고, 원본 비율·구도는 그대로.
        icon-192/512(any)는 쿠션이 캔버스 높이의 84%, maskable 은 쿠션 최대 반경이 캔버스 반지름의 46%가 되게 배치.
        아이콘 요청 ?v=24 → ?v=26. 캐시 이름을 v26 으로 올림.
   v25: 캘린더 선택에 'N 할일' 세 번째 선택지를 추가 — 네이버 캘린더 '내 할 일'.
        G 갤럭시 / N 네이버 / N 할일 중 고르고, N 할일이면 날짜·시간이 없어도
        #비서실-리마인드 로 [N-할일] <내용> 이 가서 5분 감시가 네이버 캘린더 할 일에 등록함.
        고른 값은 localStorage 에 기억('G'|'N'|'NT'). 캐시 이름을 v25 로 올림.
   v24: 앱 아이콘을 화이트 카드 + 네이비 스크립트 L + 오렌지 밑줄 디자인(downloads/linkers-light-2.png)으로 교체.
        원본 시안의 둥근 카드 테두리·그림자를 잘라내고 카드 안쪽만 잘라 배경을 오프화이트(#F3F1F0) 한 색으로 평탄화 —
        홈 화면에서 아이콘 안에 이중 테두리가 보이지 않게 함. 4모서리는 배경색으로 채움.
        icon-192/512(any)는 풀블리드, icon-maskable-192/512은 마크를 0.79배로 줄여 중앙 80% 안전 영역에 배치.
        아이콘 요청 ?v=18 → ?v=24. 앱 상단 로고(assets/linkers-logo.webp?v=18)는 그대로. 캐시 이름을 v24 로 올림.
   v23: 첫 화면을 스케줄·리마인드 중심으로 리뉴얼.
        ① 오피스 맵을 아래로 내리고 '대표실 작업 지시(#orderCard)' 카드를 #panel-map 맨 위로 — 앱을 열면 스크롤 없이 바로 입력.
        ② 입력창 바로 위에 빠른 날짜·시간 칩(.quick-chips) — 오늘·내일·모레 / 오전 9시·10시·14시·17시·20시.
           누르면 textarea 맨 앞에 넣고, 같은 종류가 앞에 있으면 바꿔 끼움(중복 없음). 입력창·메모 탭·전담 비서 시트 3곳.
        ③ G 갤럭시 / N 네이버 선택 줄과 '지시 전송' + '🔔 1시간 리마인드' 두 버튼을 한 줄에 정돈(리마인드 버튼이 없으면 전송이 한 줄 전체).
        ④ 첫 화면 입력 카드 바로 아래에 '📋 진행 중인 할 일 · 리마인드' 카드(#officeTodoCard/#officeTodos) 추가 —
           메모 탭을 열지 않아도 목록·🔔 배지·✏️ 수정·✓ 완료·🔄 새로고침을 첫 화면에서 바로. 목록은 카드 안에서 스크롤.
        입력란 placeholder=""(v22)는 그대로 유지. 캐시 이름을 v23 으로 올림.
   v22: 입력란 샘플 문구(placeholder)를 모두 비움 — 대표실 지시창(#orderText), 메모장(#memoInput),
        메모 탭 할 일(#memoTodoInput), 전담 비서 시트 할 일(#sheetTodoInput), Slack 연동 설정(#cfgUrl·#cfgSecret).
        지시 대상(orderTarget)을 바꿀 때 placeholder 를 샘플 문구로 되돌리던 코드도 '' 로 바꿔 다시 생기지 않게 함.
        캐시 이름을 v22 로 올림.
   v21: ‘🔔 1시간 리마인드’ 버튼을 지시창·전담 비서 시트·메모 탭 3곳에 추가.
        누르면 할 일(#비서실-할일)에 먼저 등록해 목록에 보이고 ✓로 완료할 수 있게 한 뒤,
        #비서실-리마인드 에 [1시간 리마인드] (todo_ts:...) <내용> 을 보내 5분 감시가 완료할 때까지 매시간 리마인드를 걸게 함.
        입력창 아래 버튼 하나 줄 + 앰버·골드 테두리로 기존 추가/지시 전송과 구분, 폰 폭에서도 안 깨지게 배치. 캐시 이름을 v21 로 올림.
   v20: 할 일 목록 오른쪽 ✏️(수정)·✓(완료/삭제) 버튼 터치 영역을 38×38 로 키우고 테두리·눌림 반응을 넣어
        손가락으로 한 번에 눌리게 함. 두 버튼 사이 간격도 벌림. 캐시 이름을 v20 으로 올림.
   v19: 🎩 전담 비서에게 보낼 때 캘린더를 고를 수 있게 함 — [G] 갤럭시 / [N] 네이버(5개 폴더 중 선택).
        고른 값은 localStorage 에 기억하고, 날짜·시간이 있는 지시(#비서실-리마인드)에만 [G] / [N: 폴더] 표를 앞에 붙임.
        캐시 이름을 v19 로 올림.
   v18: 대표실 작업 지시·전담 비서 할 일 입력창을 여러 줄 <textarea> 로 바꿈(엔터=줄바꿈, 전송은 버튼).
        저장된 할 일을 ✏️ 로 다시 열어 수정(PATCH /todos → Slack chat.update)할 수 있게 하고,
        앱 아이콘과 상단 로고를 새 'Linkers' 워드마크(다크 네이비)로 교체(icon ?v=18, assets/linkers-logo.webp).
        캐시 이름을 v18 로 올림.
   v17: 오피스 맵을 위에서 내려다보는(탑다운 2.5D) 직사각형 풀블리드 평면도로 새로 제작(assets/office-v17.webp, 2048²).
        아이소메트릭 각도에서 생기던 모서리 여백을 없애 사무실이 프레임 끝까지 차고, 대표실·대회의실·4파트·라운지
        배치를 평면도에 맞춰 다시 잡음. 배지·캐릭터 좌표도 새 도면 기준으로 재조정. 캐시 이름을 v17 으로 올림.
   v16: 앱 아이콘을 크림 타일 + 캐릭터 디자인으로 교체하고 풀블리드 정사각형으로 정리. 아이콘 요청 ?v=16.
   v15: 바닥 카페트만 다크 차콜/딥 웜 그레이 직조 카페트로 교체. 캐릭터 레이어에 👑 대표이사 추가.
   v14: 오피스를 전체적으로 밝게 재조명(크림/웜 베이지 카페트·화이트 오크 워크스테이션).
   v13: 오피스 맵 전면 인테리어 리모델링(웜 토프 카페트·곡선형 Y 워크스테이션·럭셔리 대표실).
   v34: 회계업무 수정(✏️) — 아이콘만 있던 30px 버튼을 라벨 붙은 34px 버튼(✓ 완료 / ✏️ 수정 / 🗑 삭제)으로 바꿔 행 아래 한 줄에 놓음.
        완료 내역 행에도 ✏️ 수정 추가. ✏️ 를 누르면 화면 위 폼으로 스크롤하는 대신 수정 시트(바텀시트)가 바로 열려
        기존 값(항목명·금액·유형·날짜/매월 며칠·우선순위·메모)이 채워지고, 저장하면 같은 id 로 갱신(중복 없음), 취소하면 그대로.
        localStorage 키 linkers_finance_v1 구조 유지. manifest·아이콘 요청 ?v=33 → ?v=34, 캐시 이름을 v34 로 올림.
   v12: 앱 아이콘 교체 + 오피스 맵 2048 HD, 지도 핀치 확대·캐릭터 토글.
   v11: 아이콘 이중 테두리 제거 — 매트 블랙 풀블리드 + 크림 창·스타버스트 60% 중앙 배치. */
var CACHE = 'linkers-office-v41';
var PRECACHE = ['assets/office-v17.webp?v=17',
  'assets/crew/secretary.png?v=17', 'assets/crew/ceo.png?v=17', 'assets/crew/hq.png?v=17',
  'assets/crew/sports.png?v=17', 'assets/crew/coffee.png?v=17', 'assets/crew/viral.png?v=17',
  'assets/crew/yt.png?v=17', 'assets/linkers-logo-v38.webp?v=41',
  'icon-192.png?v=41', 'icon-512.png?v=41',
  'icon-maskable-192.png?v=41', 'icon-maskable-512.png?v=41'];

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
