"use client";

import { useState } from "react";

export default function LedAnim() {
  const [current, setCurrent] = useState(45);
  const brightness = current / 100;

  return (
    <div className="space-y-4">
      <svg
        viewBox="0 0 320 200"
        className="h-auto w-full rounded-2xl bg-sky-50 dark:bg-slate-900"
        role="img"
        aria-label="LED 밝기 애니메이션"
      >
        <ellipse
          cx="160"
          cy="70"
          rx={40 + brightness * 35}
          ry={28 + brightness * 25}
          className="fill-amber-300"
          opacity={0.15 + brightness * 0.55}
          style={{ transition: "all 0.2s" }}
        />
        <path
          d="M 130 90 L 145 50 H 175 L 190 90 Z"
          className="fill-amber-200 stroke-amber-500 dark:fill-amber-300"
          strokeWidth="2"
          opacity={0.5 + brightness * 0.5}
        />
        <rect
          x="145"
          y="90"
          width="30"
          height="18"
          className="fill-slate-500"
        />
        <line
          x1="152"
          y1="108"
          x2="145"
          y2="150"
          className="stroke-slate-500"
          strokeWidth="3"
        />
        <line
          x1="168"
          y1="108"
          x2="175"
          y2="150"
          className="stroke-slate-500"
          strokeWidth="3"
        />
        {[0, 1, 2].map((i) => (
          <circle
            key={i}
            r="3"
            className="fill-yellow-300"
            opacity={brightness}
            style={{
              offsetPath: 'path("M 120 120 H 200")',
              animation: `led-e ${1.4 - brightness}s linear infinite`,
              animationDelay: `${i * 0.25}s`,
            }}
          />
        ))}
        <text
          x="160"
          y="22"
          textAnchor="middle"
          className="fill-slate-600 text-[11px] dark:fill-slate-300"
        >
          전류 {current}% · 전자 전이 → 빛
        </text>
      </svg>
      <label className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-300">
        <span className="font-medium">전류</span>
        <input
          type="range"
          min={5}
          max={100}
          value={current}
          onChange={(e) => setCurrent(Number(e.target.value))}
          className="accent-teal-600"
        />
      </label>
      <style>{`@keyframes led-e { from { offset-distance: 0%; } to { offset-distance: 100%; } }`}</style>
    </div>
  );
}
