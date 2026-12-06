"use client";

import { useState } from "react";
import type { QuizQuestion } from "@/data/things";

type Props = {
  questions: QuizQuestion[];
  thingSlug: string;
  onSubmitScore?: (score: number, total: number) => void;
  title?: string;
};

export default function Quiz({ questions, thingSlug, onSubmitScore, title = "이해 확인 퀴즈" }: Props) {
  const [answers, setAnswers] = useState<(number | null)[]>(
    () => questions.map(() => null),
  );
  const [submitted, setSubmitted] = useState(false);

  const score = answers.reduce<number>((acc, a, i) => {
    if (a === questions[i].answerIndex) return acc + 1;
    return acc;
  }, 0);

  function select(qi: number, oi: number) {
    if (submitted) return;
    setAnswers((prev) => {
      const next = [...prev];
      next[qi] = oi;
      return next;
    });
  }

  function handleSubmit() {
    if (answers.some((a) => a === null)) return;
    setSubmitted(true);
    onSubmitScore?.(score, questions.length);
  }

  function handleReset() {
    setAnswers(questions.map(() => null));
    setSubmitted(false);
  }

  const allAnswered = answers.every((a) => a !== null);

  return (
    <section className="space-y-5" aria-labelledby={`quiz-${thingSlug}`}>
      <div className="flex items-end justify-between gap-3">
        <h2
          id={`quiz-${thingSlug}`}
          className="text-xl font-bold text-slate-800 dark:text-slate-100"
        >
          {title}
        </h2>
        {submitted && (
          <p className="text-sm font-semibold text-teal-700 dark:text-teal-300">
            {score} / {questions.length}점
          </p>
        )}
      </div>

      <ol className="space-y-6">
        {questions.map((q, qi) => {
          const chosen = answers[qi];
          return (
            <li
              key={qi}
              className="rounded-2xl border border-slate-200/80 bg-white/70 p-4 dark:border-slate-700 dark:bg-slate-900/60"
            >
              <p className="mb-3 font-medium text-slate-800 dark:text-slate-100">
                {qi + 1}. {q.question}
              </p>
              <div className="grid gap-2">
                {q.options.map((opt, oi) => {
                  let style =
                    "border-slate-200 hover:border-teal-400 dark:border-slate-600";
                  if (submitted) {
                    if (oi === q.answerIndex) {
                      style =
                        "border-teal-500 bg-teal-50 dark:border-teal-400 dark:bg-teal-950";
                    } else if (chosen === oi) {
                      style =
                        "border-rose-400 bg-rose-50 dark:border-rose-400 dark:bg-rose-950";
                    }
                  } else if (chosen === oi) {
                    style =
                      "border-teal-500 bg-teal-50 dark:border-teal-400 dark:bg-teal-950";
                  }
                  return (
                    <button
                      key={oi}
                      type="button"
                      disabled={submitted}
                      onClick={() => select(qi, oi)}
                      className={`rounded-xl border px-3 py-2 text-left text-sm transition ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {submitted && (
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  <span className="font-semibold text-teal-700 dark:text-teal-300">
                    해설:{" "}
                  </span>
                  {q.explanation}
                </p>
              )}
            </li>
          );
        })}
      </ol>

      <div className="flex flex-wrap gap-2">
        {!submitted ? (
          <button
            type="button"
            disabled={!allAnswered}
            onClick={handleSubmit}
            className="rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-500 disabled:cursor-not-allowed disabled:opacity-40"
          >
            제출하기
          </button>
        ) : (
          <button
            type="button"
            onClick={handleReset}
            className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            다시 풀기
          </button>
        )}
      </div>
    </section>
  );
}
