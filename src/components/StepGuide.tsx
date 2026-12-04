const LABELS = ["쉬운 설명", "원리 이해하기", "더 깊이 보기"] as const;
const HINTS = [
  "한 번에 하나만 읽어도 괜찮아요.",
  "왜 그렇게 되는지 핵심만 잡아 보세요.",
  "다른 주제와 연결하면 기억이 오래가요.",
] as const;

export default function StepGuide({
  steps,
}: {
  steps: [string, string, string];
}) {
  return (
    <ol className="space-y-4">
      {steps.map((text, i) => (
        <li
          key={i}
          className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 dark:border-slate-700 dark:bg-slate-900/60 sm:p-5"
        >
          <div className="mb-2 flex flex-wrap items-baseline gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-600 text-sm font-bold text-white">
              {i + 1}
            </span>
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {LABELS[i]}
            </h3>
            <span className="text-xs text-slate-400 dark:text-slate-500">
              {HINTS[i]}
            </span>
          </div>
          <p className="text-[15px] leading-7 text-slate-700 dark:text-slate-300">
            {text}
          </p>
        </li>
      ))}
    </ol>
  );
}
