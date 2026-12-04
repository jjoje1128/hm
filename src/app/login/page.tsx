import Link from "next/link";

export const metadata = { title: "로그인" };

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-md space-y-4 rounded-2xl border border-slate-200/80 bg-white/80 p-6 dark:border-slate-700 dark:bg-slate-900/70">
      <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
        로그인
      </h1>
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        Supabase 이메일 로그인은 2단계에서 연결됩니다. 지금은 홈과 사물
        상세·퀴즈를 먼저 둘러볼 수 있어요.
      </p>
      <Link
        href="/"
        className="inline-flex rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-500"
      >
        홈으로 돌아가기
      </Link>
    </div>
  );
}
