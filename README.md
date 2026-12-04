# 손안의 박물관

초·중·고·대학 난이도로 나누어, 일상과 교육과정의 과학 원리를 사진·도해·쉬운 설명으로 탐험하는 학습 웹앱입니다.

## 실행 방법

```bash
npm install
npm run dev
```

브라우저에서 [http://localhost:3456](http://localhost:3456) 을 엽니다.

```bash
npm run build
npm start
```

## 사용 방법

1. 왼쪽(모바일에서는 상단)에서 **초등학교 / 중학교 / 고등학교 / 대학교** 난이도, 또는 **전국 박물관**을 고릅니다.
2. 대학교 탭은 이공계 **학과**(예: 전기전자공학과)를 고르면 그 학과에서 배우는 대표 학문(예: 전자기학·회로이론·신호및시스템·디지털공학)을 소개하며, 퀴즈는 없습니다.
3. 주제 카드를 열어 슬라이드를 넘깁니다. 사진은 위쪽 칸, 설명은 아래 칸에 있습니다.
4. 전국 박물관 탭에서 **시·도별**로 운영일·시간, 진행·예정 프로그램, 주소·지도 링크를 확인할 수 있습니다.

## 주제 데이터

- `scripts/generate-things.mjs` — 주제 생성
- `scripts/curriculum-topics.mjs` — 2022 개정 과학과 교육과정 보충 주제
- `scripts/level-map.mjs` — 난이도 배치
- `scripts/fetch-galleries.mjs` — 슬라이드용 Wikimedia 사진 수집

## 기술 스택

Next.js (App Router) · TypeScript · Tailwind CSS
