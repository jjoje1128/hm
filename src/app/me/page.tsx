import Link from "next/link";

export const metadata = { title: "내 페이지" };

export default function MePage() {
  return (
    <div className="mx-auto max-w-md space-y-4 rounded-2xl border border-slate-200/80 bg-white/80 p-6 dark:border-slate-700 dark:bg-slate-900/70">
      <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
        내 페이지
      </h1>
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        즐겨찾기, 퀴즈 최고점, 최근 AI 질문은 2단계에서 로그인 후 확인할 수
        있습니다.
      </p>
      <Link
        href="/login"
        className="inline-flex rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-500"
      >
        로그인하러 가기
      </Link>
    </div>
  );
}
