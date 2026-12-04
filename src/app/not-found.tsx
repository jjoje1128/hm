import Link from "next/link";

export default function NotFound() {
  return (
    <div className="space-y-4 text-center">
      <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
        페이지를 찾을 수 없어요
      </h1>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        주소가 올바른지 확인하거나 홈에서 사물을 다시 골라 보세요.
      </p>
      <Link
        href="/"
        className="inline-flex rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-500"
      >
        홈으로
      </Link>
    </div>
  );
}
