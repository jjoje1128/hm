"use client";

import { useState } from "react";

const LABELS = ["쉬운 설명", "원리", "더 깊이"] as const;

export default function StepAccordion({ steps }: { steps: [string, string, string] }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="space-y-2">
      {steps.map((text, i) => {
        const isOpen = open === i;
        return (
          <div
            key={i}
            className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white/70 dark:border-slate-700 dark:bg-slate-900/60"
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
              aria-expanded={isOpen}
            >
              <span className="flex items-center gap-2 font-semibold text-slate-800 dark:text-slate-100">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-teal-100 text-sm text-teal-800 dark:bg-teal-950 dark:text-teal-200">
                  {i + 1}
                </span>
                {LABELS[i]}
              </span>
              <span
                className={`text-slate-400 transition ${isOpen ? "rotate-180" : ""}`}
                aria-hidden
              >
                ▾
              </span>
            </button>
            {isOpen && (
              <p className="border-t border-slate-100 px-4 py-3 text-sm leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-300">
                {text}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
