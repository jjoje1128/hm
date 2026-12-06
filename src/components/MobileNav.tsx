"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useUser } from "@/lib/useUser";

// 모바일 버전에서만 보이는 하단 탭 바 (CSS .mobile-only).
export default function MobileNav() {
  const path = usePathname();
  const user = useUser();
  const item = (active: boolean) =>
    `flex flex-1 flex-col items-center gap-0.5 py-2 text-[11px] font-semibold ${
      active ? "text-teal-700 dark:text-teal-300" : "text-slate-500 dark:text-slate-400"
    }`;
  return (
    <nav className="mobile-only fixed inset-x-0 bottom-0 z-40 mx-auto max-w-[480px] border-t border-slate-200/70 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90">
      <Link href="/" className={item(path === "/")}>
        <span className="text-lg">🏛️</span>홈
      </Link>
      <Link href="/photo" className={item(path === "/photo")}>
        <span className="text-lg">📷</span>사진 질문
      </Link>
      <Link href={user ? "/me" : "/login"} className={item(path === "/me" || path === "/login")}>
        <span className="text-lg">📒</span>
        {user ? "내 학습" : "로그인"}
      </Link>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={item(false)}
      >
        <span className="text-lg">⬆️</span>맨 위로
      </button>
    </nav>
  );
}
