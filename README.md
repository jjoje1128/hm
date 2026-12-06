# 손안의 박물관 — AI 선생님과 떠나는 원리탐험

전자레인지, 리튬이온 배터리, 트랜지스터, 비행기 날개처럼 매일 쓰지만 원리는 잘 모르는 사물과 교과서 속 과학 개념 274개를 실제 사진과 쉬운 설명으로 알려주는 학습 웹서비스입니다. 설명을 읽고도 막히면 AI 선생님에게 물어, 내 학년에 맞는 말로 다시 들을 수 있습니다.

- **접속 URL**: https://hm1-two.vercel.app
- **개발 기록**: [DEVLOG.md](DEVLOG.md)

## 왜 만들었나

기존 과학 설명 사이트와 교과서는 모든 사람에게 같은 설명 한 가지를 보여줍니다. 그 설명이 어렵게 느껴지면 더 쉬운 말로 다시 들을 곳이 마땅하지 않습니다. 손안의 박물관은 같은 원리를 초·중·고·대학 수준으로 나눠 보여주고, 막힌 지점을 그 자리에서 AI에게 물을 수 있게 했습니다.

## 주요 기능

| 기능 | 내용 |
| --- | --- |
| 학년 탭 | 초등학교 25개(집과 생활 속 물건), 중학교 81개, 고등학교 51개, 대학교 117개 주제 (모두 274개) |
| 사진·설명 슬라이드 | 주제마다 Wikimedia Commons 실제 사진(인물 사진 제외)과 3단계 설명. 대학 항목은 학문 소개 형식 |
| 퀴즈 | 초·중·고 157개 주제에 객관식 3문제씩 |
| 원리 지도 | 원리가 이어지는 학습 경로 8개(예: 전기 회로 → 반도체 물리 → 트랜지스터 → 반도체공정 → 스마트폰 터치스크린). 로그인하면 읽은 주제는 '학습완료', 앞 단계를 다 읽은 주제는 '다음 추천'으로 표시 |
| 대학 학과 필터 | 이공계 24개 학과를 고르면 그 학과의 대표 학문(예: 전기전자공학과 → 전자기학·회로이론·디지털공학) |
| AI 선생님 | 지금 보는 주제의 설명과 내 학년을 함께 AI에 전달해, 학년에 맞는 말과 일상 비유로 3~5문장 답변 |
| 사진으로 물어보기 | 주변 물건 사진을 올리면 AI가 이름과 작동 원리를 학년에 맞게 설명하고 관련 주제를 이어 줌 (사진은 저장하지 않음) |
| 전국 박물관 | 시·도별 과학관·박물관 23곳의 운영 시간과 프로그램 |
| 로그인·내 학습 | 이메일로 로그인하면 읽은 주제와 AI에게 한 질문이 저장되고, '내 학습'에서 학년별 진도, 질문 기록, 다음에 열어 볼 주제를 보고 내 기록으로 만든 AI 맞춤 복습 퀴즈(3문제)를 풀 수 있음 |
| PC·모바일 버전 | 화면 폭으로 자동 선택, 하단 버튼으로 전환. 모바일은 오른쪽 세로 탭과 3열 바둑판 목록 |
| 다크 모드 | 시스템 설정을 따르고, 버튼으로 바꿀 수 있음 |

설명·퀴즈·박물관 정보는 로그인 없이 바로 볼 수 있습니다.

## 기술 스택

- Next.js 16 (App Router), TypeScript, Tailwind CSS
- Google Gemini API (서버 route `/api/ask`, `/api/photo`, `/api/review-quiz`에서만 호출, `src/lib/gemini.ts`)
- Supabase (이메일 인증, Postgres, RLS)
- Vercel 배포

274개 주제 페이지는 빌드 때 미리 만들어 두어 빠르게 열리고, AI 선생님만 서버에서 그때그때 실행됩니다.

## 로컬에서 실행하기

```bash
npm install
cp .env.example .env.local   # 값을 채웁니다
npm run dev
```

브라우저에서 http://localhost:3456 을 엽니다.

| 환경 변수 | 용도 | 어디서 쓰나 |
| --- | --- | --- |
| `GEMINI_API_KEY` | AI 선생님 | 서버 전용 |
| `GEMINI_MODEL` | 모델 이름(선택, 기본 gemini-3.8-flash) | 서버 전용 |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase 프로젝트 주소 | 브라우저 |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase 공개 키 | 브라우저 |

로그인 기능을 쓰려면 Supabase SQL Editor에서 [`supabase/schema.sql`](supabase/schema.sql)을 한 번 실행합니다. Supabase 키가 없으면 로그인만 꺼지고 나머지 기능은 그대로 동작합니다.

## 보안

- Gemini 키는 서버 환경 변수에만 있고, 브라우저 코드에는 들어가지 않습니다. 질문은 300자로 제한합니다.
- 브라우저에는 Supabase 공개(publishable) 키만 씁니다. secret/service role 키는 쓰지 않습니다.
- `topic_views`, `ai_questions` 테이블은 RLS로 `auth.uid() = user_id`인 행만 읽고 쓸 수 있습니다. 다른 사용자의 기록은 보이지 않습니다.
- `.env*` 파일은 `.gitignore`로 저장소에서 제외했고, `.env.example`만 올립니다.

## 데이터와 사진 출처

- 주제 데이터: `src/data/things.ts` (스크립트 `scripts/generate-things.mjs`, `scripts/curriculum-topics.mjs`로 생성). 손으로 보강한 설명은 `src/data/enrichments*.ts`에 있습니다.
- 초·중·고 주제는 2022 개정 과학과 교육과정을 참고했습니다.
- 사진: 각 주제의 위키백과 문서에 실린 [Wikimedia Commons](https://commons.wikimedia.org) 사진입니다. 슬라이드마다 저작자와 라이선스를 표시하고 원본 페이지로 연결합니다. 사진 목록은 `scripts/rebuild-galleries.mjs`로 다시 만들 수 있습니다.
