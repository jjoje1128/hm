-- Supabase SQL Editor에 그대로 붙여 넣고 Run 하세요.

-- 읽은 주제 (사용자당 주제 하나에 한 줄)
create table if not exists public.topic_views (
  user_id uuid not null references auth.users (id) on delete cascade default auth.uid(),
  slug text not null,
  level text not null,
  viewed_at timestamptz not null default now(),
  primary key (user_id, slug)
);

-- AI 선생님 질문 기록
create table if not exists public.ai_questions (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade default auth.uid(),
  slug text not null,
  question text not null check (char_length(question) <= 300),
  answer text not null,
  created_at timestamptz not null default now()
);
create index if not exists ai_questions_user_created on public.ai_questions (user_id, created_at desc);

-- RLS: 로그인한 본인 데이터만 읽고 쓸 수 있어요.
alter table public.topic_views enable row level security;
alter table public.ai_questions enable row level security;

create policy "own views select" on public.topic_views for select to authenticated using ((select auth.uid()) = user_id);
create policy "own views insert" on public.topic_views for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "own views update" on public.topic_views for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

create policy "own questions select" on public.ai_questions for select to authenticated using ((select auth.uid()) = user_id);
create policy "own questions insert" on public.ai_questions for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "own questions delete" on public.ai_questions for delete to authenticated using ((select auth.uid()) = user_id);

-- 로그인한 사용자 역할에 테이블 권한을 줍니다(어떤 행을 볼지는 위 RLS 정책이 정해요).
grant select, insert, update on public.topic_views to authenticated;
grant select, insert, delete on public.ai_questions to authenticated;
