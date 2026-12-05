/**
 * 최소 Service Worker — v1.6.48
 *
 * 목적은 **안드로이드 크롬·삼성 인터넷에서 「앱 설치(standalone)」 조건을 채우는 것** 하나다.
 * 캐시는 쓰지 않는다:
 *  · 모든 GET 요청은 네트워크로 그대로 통과(pass-through)시키고, 응답을 저장하지 않는다.
 *  · 화면 이동(`navigate`) 요청은 `cache: 'no-store'`로 보내 예전 HTML이 붙잡히지 않게 한다.
 * 그래서 v1.6.36의 웹 자동 새로고침(`WebAutoUpdater`·`version.json`)과 충돌하지 않는다 —
 * 새 배포를 알아채면 그대로 새로고침되고, 예전 사본이 대신 그려지지 않는다.
 *
 * 앱을 닫아도 남는 오프라인 사용은 이 버전의 목표가 아니다(학습 기록은 기기 저장소에 있다).
 * 새 SW를 배포하면 `skipWaiting`·`clients.claim`으로 바로 이어받는다.
 */
const SW_VERSION = '1.6.48';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  // 캐시에 아무것도 저장하지 않는다 — 네트워크가 답하면 그대로, 끊겼을 때만 브라우저 기본 처리.
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request, { cache: 'no-store' }));
    return;
  }
  event.respondWith(fetch(request));
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'GET_VERSION') {
    event.source?.postMessage?.({ type: 'VERSION', version: SW_VERSION });
  }
});
