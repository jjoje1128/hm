"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

// 하단의 PC/모바일 버전 전환 버튼. 선택은 localStorage에 기억하고, 화면 폭 설정이 바뀌므로 새로고침합니다.
export default function ViewSwitch() {
  const view = useSyncExternalStore(
    noop,
    () => document.documentElement.dataset.view ?? "desktop",
    () => null,
  );
  if (!view) return <span className="inline-block h-8" />;
  const next = view === "mobile" ? "desktop" : "mobile";
  return (
    <button
      type="button"
      onClick={() => {
        localStorage.setItem("wonri-view", next);
        location.reload();
      }}
      className="rounded-full border border-slate-300 px-4 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-teal-500 hover:text-teal-700 dark:border-slate-600 dark:text-slate-300 dark:hover:text-teal-300"
    >
      {next === "mobile" ? "📱 모바일 버전으로 보기" : "🖥️ PC 버전으로 보기"}
    </button>
  );
}
