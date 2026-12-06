import Link from "next/link";
import AuthButton from "./AuthButton";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="group flex items-center gap-2 font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white"
        >
          <span aria-hidden className="text-2xl leading-none transition group-hover:scale-110">
            🏛️
          </span>
          손안의 박물관
        </Link>
        <div className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/photo"
            className="rounded-xl px-3 py-1.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 m:hidden dark:text-slate-200 dark:hover:bg-slate-800"
          >
            📷 사진 질문
          </Link>
          <AuthButton />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
