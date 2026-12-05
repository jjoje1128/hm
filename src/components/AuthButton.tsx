"use client";

import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { useUser } from "@/lib/useUser";

export default function AuthButton() {
  const user = useUser();
  if (!supabase || user === undefined) return null;
  const btn =
    "rounded-xl px-3 py-1.5 text-sm font-semibold transition hover:bg-slate-100 dark:hover:bg-slate-800";
  if (!user) {
    return (
      <Link href="/login" className={`${btn} text-teal-700 dark:text-teal-300`}>
        로그인
      </Link>
    );
  }
  return (
    <>
      <Link href="/me" className={`${btn} text-teal-700 dark:text-teal-300`}>
        내 학습
      </Link>
      <button
        type="button"
        onClick={() => supabase?.auth.signOut()}
        className={`${btn} text-slate-500 dark:text-slate-400`}
      >
        로그아웃
      </button>
    </>
  );
}
