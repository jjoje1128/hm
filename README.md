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
2. 대학교 탭은 자연과학·공과 이공계 **학문(전공·핵심 과목) 단위**를 소개합니다.
3. 주제 카드를 열어 슬라이드를 넘깁니다. 사진은 위쪽 칸, 설명은 아래 칸에 있습니다.
4. 전국 박물관 탭에서 지역별 과학·자연사 박물관 주소와 지도 링크를 확인할 수 있습니다.

## 주제 데이터

- `scripts/generate-things.mjs` — 주제 생성
- `scripts/curriculum-topics.mjs` — 2022 개정 과학과 교육과정 보충 주제
- `scripts/level-map.mjs` — 난이도 배치
- `scripts/fetch-galleries.mjs` — 슬라이드용 Wikimedia 사진 수집

## 기술 스택

Next.js (App Router) · TypeScript · Tailwind CSS
