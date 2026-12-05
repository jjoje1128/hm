"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  if (!supabase) {
    return <p className="text-slate-600 dark:text-slate-300">로그인 기능이 아직 설정되지 않았어요.</p>;
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    setBusy(true);
    setMessage("");
    const { data, error } =
      mode === "login"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({
            email,
            password,
            options: { emailRedirectTo: `${window.location.origin}/me` },
          });
    setBusy(false);
    if (error) {
      setMessage(
        error.message.includes("Invalid login")
          ? "이메일이나 비밀번호가 맞지 않아요."
          : error.message.includes("not confirmed")
            ? "메일함에서 인증 링크를 먼저 눌러 주세요."
            : `오류: ${error.message}`,
      );
      return;
    }
    if (mode === "signup" && !data.session) {
      setMessage("가입 확인 메일을 보냈어요. 메일의 링크를 누르면 로그인돼요.");
      return;
    }
    router.push("/me");
  }

  const input =
    "w-full rounded-xl border border-slate-300 bg-white px-3 py-2 dark:border-slate-600 dark:bg-slate-900 dark:text-white";

  return (
    <div className="mx-auto max-w-sm space-y-5 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-950">
      <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
        {mode === "login" ? "로그인" : "회원가입"}
      </h1>
      <p className="text-sm text-slate-500 dark:text-slate-400">
        로그인하면 읽은 주제와 AI 선생님에게 한 질문이 기록돼 ‘내 학습’에서 볼 수 있어요.
      </p>
      <form onSubmit={submit} className="space-y-3">
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
          이메일
          <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={`mt-1 ${input}`} />
        </label>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
          비밀번호 (6자 이상)
          <input
            type="password"
            required
            minLength={6}
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`mt-1 ${input}`}
          />
        </label>
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-xl bg-teal-600 py-2 font-semibold text-white transition hover:bg-teal-500 disabled:opacity-40"
        >
          {busy ? "잠시만요…" : mode === "login" ? "로그인" : "가입하기"}
        </button>
      </form>
      {message && <p className="text-sm text-amber-700 dark:text-amber-300">{message}</p>}
      <button
        type="button"
        onClick={() => {
          setMode(mode === "login" ? "signup" : "login");
          setMessage("");
        }}
        className="text-sm text-teal-700 hover:underline dark:text-teal-300"
      >
        {mode === "login" ? "처음이세요? 회원가입" : "이미 계정이 있어요. 로그인"}
      </button>
    </div>
  );
}
