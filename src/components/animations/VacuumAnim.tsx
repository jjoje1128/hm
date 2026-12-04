"use client";

import { useState } from "react";

export default function VacuumAnim() {
  const [suction, setSuction] = useState(60);
  const speed = 0.5 + suction / 70;

  return (
    <div className="space-y-4">
      <svg
        viewBox="0 0 320 200"
        className="h-auto w-full rounded-2xl bg-sky-50 dark:bg-slate-900"
        role="img"
        aria-label="청소기 흡입 애니메이션"
      >
        <rect
          x="150"
          y="40"
          width="120"
          height="90"
          rx="14"
          className="fill-slate-300 stroke-slate-500 dark:fill-slate-700 dark:stroke-slate-400"
          strokeWidth="2"
        />
        <circle
          cx="210"
          cy="85"
          r="28"
          className="fill-slate-500/30 stroke-teal-500"
          strokeWidth="3"
          strokeDasharray="10 6"
          style={{
            transformOrigin: "210px 85px",
            animation: `vac-fan ${1.2 / speed}s linear infinite`,
          }}
        />
        <path
          d="M 150 100 H 70 L 50 130 H 90 Z"
          className="fill-slate-400 dark:fill-slate-600"
        />
        {[0, 1, 2, 3, 4].map((i) => (
          <circle
            key={i}
            r="3.5"
            className="fill-amber-700/80"
            style={{
              offsetPath: 'path("M 40 145 C 60 130, 100 110, 160 95")',
              animation: `vac-dust ${1.8 / speed}s linear infinite`,
              animationDelay: `${i * 0.25}s`,
              opacity: 0.4 + suction / 200,
            }}
          />
        ))}
        <text
          x="160"
          y="22"
          textAnchor="middle"
          className="fill-slate-600 text-[11px] dark:fill-slate-300"
        >
          흡입력 {suction}% · 기압 차로 먼지 유입
        </text>
        <text
          x="210"
          y="155"
          textAnchor="middle"
          className="fill-slate-500 text-[10px] dark:fill-slate-400"
        >
          팬 회전
        </text>
      </svg>
      <label className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-300">
        <span className="font-medium">흡입력</span>
        <input
          type="range"
          min={15}
          max={100}
          value={suction}
          onChange={(e) => setSuction(Number(e.target.value))}
          className="accent-teal-600"
        />
      </label>
      <style>{`
        @keyframes vac-fan { to { transform: rotate(360deg); } }
        @keyframes vac-dust { from { offset-distance: 0%; } to { offset-distance: 100%; } }
      `}</style>
    </div>
  );
}
