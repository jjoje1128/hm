"use client";

import { useState } from "react";

export default function WashingMachineAnim() {
  const [rpm, setRpm] = useState(40);
  const duration = Math.max(0.4, 3.2 - rpm / 40);

  return (
    <div className="space-y-4">
      <svg
        viewBox="0 0 320 200"
        className="h-auto w-full rounded-2xl bg-sky-50 dark:bg-slate-900"
        role="img"
        aria-label="세탁기 드럼 회전 애니메이션"
      >
        <rect
          x="70"
          y="25"
          width="180"
          height="155"
          rx="16"
          className="fill-slate-200 stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-600"
          strokeWidth="3"
        />
        <circle
          cx="160"
          cy="105"
          r="62"
          className="fill-sky-100 stroke-slate-400 dark:fill-slate-950 dark:stroke-slate-500"
          strokeWidth="4"
        />
        <g
          style={{
            transformOrigin: "160px 105px",
            animation: `wm-spin ${duration}s linear infinite`,
          }}
        >
          <circle
            cx="160"
            cy="105"
            r="48"
            className="fill-sky-300/40 stroke-teal-500"
            strokeWidth="2"
            strokeDasharray="16 10"
          />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <circle
              key={deg}
              cx={160 + Math.cos((deg * Math.PI) / 180) * 28}
              cy={105 + Math.sin((deg * Math.PI) / 180) * 28}
              r="7"
              className="fill-amber-300 stroke-amber-500"
              strokeWidth="1"
            />
          ))}
        </g>
        <text
          x="160"
          y="22"
          textAnchor="middle"
          className="fill-slate-600 text-[11px] dark:fill-slate-300"
        >
          회전 {rpm}% · 옷감이 비벼짐
        </text>
      </svg>
      <label className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-300">
        <span className="font-medium">드럼 속도</span>
        <input
          type="range"
          min={10}
          max={100}
          value={rpm}
          onChange={(e) => setRpm(Number(e.target.value))}
          className="accent-teal-600"
        />
      </label>
      <style>{`@keyframes wm-spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
