"use client";

import { useState } from "react";

export default function SpeakerAnim() {
  const [freq, setFreq] = useState(40);
  const [amp, setAmp] = useState(50);
  const period = Math.max(0.25, 1.6 - freq / 80);
  const shake = 2 + amp / 20;

  return (
    <div className="space-y-4">
      <svg
        viewBox="0 0 320 200"
        className="h-auto w-full rounded-2xl bg-sky-50 dark:bg-slate-900"
        role="img"
        aria-label="스피커 진동판 애니메이션"
      >
        <rect
          x="40"
          y="40"
          width="90"
          height="120"
          rx="10"
          className="fill-slate-300 dark:fill-slate-700"
        />
        <ellipse
          cx="85"
          cy="100"
          rx={28 + amp / 25}
          ry={40}
          className="fill-teal-400/50 stroke-teal-600"
          strokeWidth="3"
          style={{
            transformOrigin: "85px 100px",
            animation: `spk-vib ${period}s ease-in-out infinite`,
            ["--spk" as string]: `${shake}px`,
          }}
        />
        {[0, 1, 2, 3].map((i) => (
          <path
            key={i}
            d={`M 130 ${70 + i * 20} Q ${160 + amp / 5} ${60 + i * 20}, 200 ${70 + i * 20} T 280 ${70 + i * 20}`}
            fill="none"
            className="stroke-sky-500"
            strokeWidth="1.5"
            opacity={0.35 + amp / 200}
            style={{
              animation: `spk-wave ${period}s linear infinite`,
              animationDelay: `${i * 0.08}s`,
            }}
          />
        ))}
        <text
          x="160"
          y="22"
          textAnchor="middle"
          className="fill-slate-600 text-[11px] dark:fill-slate-300"
        >
          주파수 {freq}% · 진폭 {amp}%
        </text>
      </svg>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-300">
          <span className="font-medium">음높이(주파수)</span>
          <input
            type="range"
            min={10}
            max={100}
            value={freq}
            onChange={(e) => setFreq(Number(e.target.value))}
            className="accent-teal-600"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-300">
          <span className="font-medium">크기(진폭)</span>
          <input
            type="range"
            min={10}
            max={100}
            value={amp}
            onChange={(e) => setAmp(Number(e.target.value))}
            className="accent-teal-600"
          />
        </label>
      </div>
      <style>{`
        @keyframes spk-vib {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(var(--spk)); }
        }
        @keyframes spk-wave { to { stroke-dashoffset: -24; } }
      `}</style>
    </div>
  );
}
