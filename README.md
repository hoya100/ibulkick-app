# 이불킥 법정 – 웹판 (1단계 완료)

## 실행
- `dist/index.html` 더블클릭 → 바로 실행 (서버·설치 불필요). GitHub Pages에 올려도 그대로 동작.
- 수정 후 재빌드: `python build.py` (css/js를 합쳐 dist/index.html 생성)

## 구조
- css/ tokens·base·ui / js/core.js / js/data/ (캐스트·배경·설정·스토리·콤보)
- js/engine/ (sprites, background, fx, stage=카메라, idle, audio, dialog, director)
- js/game/ (script=AI응답 정규화+폴백, state=저장·티켓·평판·랭크)
- js/scenes/ (title, lobby, trial, verdict, flash, story) / js/app.js

## 1단계에 포함된 것
- 캐릭터 파츠+데이터, 카메라/샷, 연출(콤보·템포), 스토리·플래시백
- 로비, 소장 접수, 1·2차 변론, 최후의 변론, 판결 카드
- 티켓(3개/600초 충전)·평판·랭크·저장(localStorage)·세로/가로 대응
- AI는 폴백 대본으로 끝까지 플레이 가능

## 2단계 연결
`js/data/config.js`의 `AI_URL`에 Cloudflare Workers 프록시 주소만 넣으면 됨 (응답 JSON 형식은 폴백과 동일).
3단계: Capacitor로 안드로이드 앱 포장.
