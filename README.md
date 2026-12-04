# 원리탐험

일상 속 사물과 자연 현상의 원리를, 수식 없이 사진·도해·쉬운 설명으로 알아보는 학습 웹앱입니다.  
가전·전자부터 생물·화학·지구과학까지 주제별 슬라이드쇼로 탐험할 수 있습니다.

## 실행 방법

```bash
npm install
npm run dev
```

브라우저에서 [http://localhost:3456](http://localhost:3456) 을 엽니다.

프로덕션 빌드:

```bash
npm run build
npm start
```

## 사용 방법

1. 홈에서 주제를 검색·필터하거나 카드를 고릅니다.
2. 각 주제는 소개 → 3단계 설명 → 일상 연결 → 도해 → 퀴즈 → 추천 주제 슬라이드입니다.
3. 슬라이드마다 다른 Wikimedia 사진을 보여 줍니다. 좌우 화살표·스와이프로 넘길 수 있습니다.

## 기술 스택

- Next.js (App Router) · TypeScript · Tailwind CSS
- 이미지는 Wikimedia Commons / Wikipedia 자료를 사용합니다.
