"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Quiz from "@/components/Quiz";
import { LEVELS } from "@/data/levels";
import { getAllThings, getThingBySlug, type QuizQuestion } from "@/data/things";
import { nextTopics } from "@/lib/nextTopics";
import { supabase } from "@/lib/supabase";
import { useUser } from "@/lib/useUser";

type View = { slug: string; level: string; viewed_at: string };
type Question = { id: number; slug: string; question: string; answer: string; created_at: string };

const totals = getAllThings().reduce<Record<string, number>>((acc, t) => {
  acc[t.level] = (acc[t.level] ?? 0) + 1;
  return acc;
}, {});

export default function MyLearningPage() {
  const user = useUser();
  const [views, setViews] = useState<View[] | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [error, setError] = useState("");
  const [quiz, setQuiz] = useState<QuizQuestion[] | null>(null);
  const [quizBusy, setQuizBusy] = useState(false);
  const [quizError, setQuizError] = useState("");

  async function makeQuiz() {
    setQuizBusy(true);
    setQuizError("");
    setQuiz(null);
    try {
      const res = await fetch("/api/review-quiz", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          slugs: (views ?? []).slice(0, 8).map((v) => v.slug),
          questions: questions.slice(0, 5).map((q) => q.question),
        }),
      });
      const data = await res.json();
      if (!res.ok) setQuizError(data.error ?? "다시 시도해 주세요.");
      else setQuiz(data.questions);
    } catch {
      setQuizError("인터넷 연결을 확인해 주세요.");
    } finally {
      setQuizBusy(false);
    }
  }

  useEffect(() => {
    if (!supabase || !user) return;
    Promise.all([
      supabase.from("topic_views").select("slug, level, viewed_at").order("viewed_at", { ascending: false }),
      supabase
        .from("ai_questions")
        .select("id, slug, question, answer, created_at")
        .order("created_at", { ascending: false })
        .limit(20),
    ]).then(([v, q]) => {
      if (v.error || q.error) setError((v.error ?? q.error)!.message);
      setViews(v.data ?? []);
      setQuestions(q.data ?? []);
    });
  }, [user]);

  if (user === undefined) return null;
  if (!user) {
    return (
      <p className="text-slate-600 dark:text-slate-300">
        <Link href="/login" className="font-semibold text-teal-700 underline dark:text-teal-300">로그인</Link>
        하면 내 학습 기록을 볼 수 있어요.
      </p>
    );
  }

  const card = "rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-950";
  const date = (s: string) => new Date(s).toLocaleString("ko-KR", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">내 학습</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{user.email}</p>
      </div>
      {error && <p className="text-sm text-red-600">기록을 불러오지 못했어요: {error}</p>}

      <section className={card}>
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          탐험한 주제 {views?.length ?? "…"}개 · AI 질문 {questions.length}개
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {LEVELS.map((l) => {
            const done = views?.filter((v) => v.level === l.id).length ?? 0;
            const total = totals[l.id] ?? 0;
            const pct = total ? Math.round((done / total) * 100) : 0;
            return (
              <li key={l.id}>
                <div className="flex justify-between text-sm text-slate-700 dark:text-slate-200">
                  <span>{l.label}</span>
                  <span>{done} / {total}</span>
                </div>
                <div className="mt-1 h-2.5 rounded-full bg-slate-100 dark:bg-slate-800" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`${l.label} 진도`}>
                  <div className="h-full rounded-full bg-teal-500" style={{ width: `${pct}%` }} />
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className={card}>
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">🧭 다음에 열어 볼 주제</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">원리 지도에서 앞 단계를 다 읽은 주제예요. 지금 열면 이해가 쉬워요.</p>
        {(() => {
          const next = nextTopics(new Set((views ?? []).map((v) => v.slug))).slice(0, 8);
          return next.length ? (
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {next.map((n) => (
                <li key={n.slug}>
                  <Link href={`/things/${n.slug}`} className="block rounded-xl bg-amber-50 px-3 py-2 hover:bg-amber-100 dark:bg-amber-950/40 dark:hover:bg-amber-900/40">
                    <span className="font-semibold text-amber-900 dark:text-amber-200">{getThingBySlug(n.slug)?.name ?? n.slug} →</span>
                    <span className="block text-xs text-slate-500 dark:text-slate-400">
                      {n.tree}
                      {n.after.length ? ` · ${n.after.map((a) => getThingBySlug(a)?.name ?? a).join(", ")} 다음` : " · 첫 단계"}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-slate-500">
              <Link href="/" className="text-teal-700 underline dark:text-teal-300">원리 지도</Link>의 1단계 주제를 하나 읽으면 다음 주제를 추천해 드려요.
            </p>
          );
        })()}
      </section>

      <section className={card}>
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">🧠 AI 맞춤 복습 퀴즈</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          최근 읽은 주제 {Math.min(views?.length ?? 0, 8)}개와 AI에게 한 질문 {Math.min(questions.length, 5)}개로 나만의 문제 3개를 만들어요.
        </p>
        <button
          type="button"
          onClick={makeQuiz}
          disabled={quizBusy || !views?.length}
          className="mt-3 rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-500 disabled:opacity-40"
        >
          {quizBusy ? "문제를 만드는 중… (최대 30초)" : quiz ? "새 문제 만들기" : "내 기록으로 퀴즈 만들기"}
        </button>
        {quizError && <p className="mt-2 text-sm text-red-600">{quizError}</p>}
        {quiz && (
          <div className="mt-5">
            <Quiz key={quiz[0].question} questions={quiz} thingSlug="review" title="나만의 복습 퀴즈" />
          </div>
        )}
      </section>

      <section className={card}>
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">최근 탐험한 주제</h2>
        {views?.length ? (
          <ul className="mt-3 flex flex-wrap gap-2">
            {views.slice(0, 12).map((v) => (
              <li key={v.slug}>
                <Link href={`/things/${v.slug}`} className="inline-block rounded-full bg-teal-50 px-3 py-1 text-sm text-teal-800 hover:bg-teal-100 dark:bg-teal-950 dark:text-teal-200">
                  {getThingBySlug(v.slug)?.name ?? v.slug}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-slate-500">아직 없어요. 첫 주제를 골라 보세요!</p>
        )}
      </section>

      <section className={card}>
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">AI 선생님에게 한 질문</h2>
        {questions.length ? (
          <ul className="mt-3 space-y-2">
            {questions.map((q) => (
              <li key={q.id}>
                <details className="rounded-xl bg-slate-50 p-3 dark:bg-slate-900">
                  <summary className="cursor-pointer text-sm text-slate-800 dark:text-slate-100">
                    <span className="mr-2 text-xs text-slate-400">{date(q.created_at)} · {getThingBySlug(q.slug)?.name ?? q.slug}</span>
                    {q.question}
                  </summary>
                  <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-600 dark:text-slate-300">{q.answer}</p>
                </details>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-slate-500">주제 페이지 아래에서 AI 선생님에게 질문해 보세요.</p>
        )}
      </section>
    </div>
  );
}
