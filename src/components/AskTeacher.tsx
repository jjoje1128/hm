"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AskTeacher({ slug, name }: { slug: string; name: string }) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  async function ask(e: React.FormEvent) {
    e.preventDefault();
    if (!question.trim() || loading) return;
    setLoading(true);
    setAnswer("");
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ slug, question }),
      });
      const data = await res.json();
      setAnswer(data.answer ?? data.error ?? "알 수 없는 오류가 났어요.");
      if (data.answer && supabase) {
        const { data: u } = await supabase.auth.getUser();
        if (u.user) {
          await supabase.from("ai_questions").insert({ slug, question: question.trim(), answer: data.answer });
        }
      }
    } catch {
      setAnswer("네트워크 오류가 났어요. 다시 시도해 주세요.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-950 sm:p-5">
      <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
        AI 선생님에게 질문하기
      </h2>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        {name}에 대해 궁금한 점을 물어보면 내 학년 수준에 맞춰 설명해 줘요.
      </p>
      <form onSubmit={ask} className="mt-3 flex gap-2">
        <label htmlFor="ask-input" className="sr-only">질문</label>
        <input
          id="ask-input"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => e.stopPropagation()}
          maxLength={300}
          placeholder="예: 왜 그렇게 작동해요? 집에서 실험해 볼 수 있어요?"
          className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-900 dark:text-white"
        />
        <button
          type="submit"
          disabled={loading || !question.trim()}
          className="rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-500 disabled:opacity-40"
        >
          {loading ? "생각 중…" : "질문"}
        </button>
      </form>
      {answer && (
        <p className="mt-3 whitespace-pre-wrap rounded-xl bg-teal-50 p-3 text-[15px] leading-7 text-slate-800 dark:bg-teal-950/60 dark:text-slate-100">
          {answer}
        </p>
      )}
    </section>
  );
}
