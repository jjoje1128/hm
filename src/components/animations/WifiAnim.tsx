"use client";

import { useState } from "react";

export default function WifiAnim() {
  const [strength, setStrength] = useState(70);
  const rings = Math.max(1, Math.round(strength / 25));

  return (
    <div className="space-y-4">
      <svg
        viewBox="0 0 320 200"
        className="h-auto w-full rounded-2xl bg-sky-50 dark:bg-slate-900"
        role="img"
        aria-label="와이파이 전파 애니메이션"
      >
        <rect
          x="130"
          y="110"
          width="60"
          height="40"
          rx="8"
          className="fill-slate-400 dark:fill-slate-600"
        />
        <rect
          x="148"
          y="95"
          width="24"
          height="16"
          rx="3"
          className="fill-teal-500"
        />
        {[1, 2, 3, 4].map((i) =>
          i <= rings ? (
            <path
              key={i}
              d={`M ${160 - 25 * i} ${95 - 8 * i} A ${30 * i} ${22 * i} 0 0 1 ${160 + 25 * i} ${95 - 8 * i}`}
              fill="none"
              className="stroke-teal-500"
              strokeWidth="3"
              opacity={0.25 + i * 0.15}
              style={{
                animation: `wifi-pulse ${1.8 - strength / 120}s ease-out infinite`,
                animationDelay: `${i * 0.15}s`,
              }}
            />
          ) : null,
        )}
        <rect
          x="40"
          y="140"
          width="36"
          height="28"
          rx="6"
          className="fill-slate-700"
          opacity={strength > 30 ? 1 : 0.3}
        />
        <rect
          x="244"
          y="140"
          width="36"
          height="28"
          rx="6"
          className="fill-slate-700"
          opacity={strength > 55 ? 1 : 0.3}
        />
        <text
          x="160"
          y="22"
          textAnchor="middle"
          className="fill-slate-600 text-[11px] dark:fill-slate-300"
        >
          신호 세기 {strength}% · 전파로 데이터 전송
        </text>
      </svg>
      <label className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-300">
        <span className="font-medium">신호 세기</span>
        <input
          type="range"
          min={10}
          max={100}
          value={strength}
          onChange={(e) => setStrength(Number(e.target.value))}
          className="accent-teal-600"
        />
      </label>
      <style>{`
        @keyframes wifi-pulse {
          0% { opacity: 0.15; }
          50% { opacity: 0.85; }
          100% { opacity: 0.15; }
        }
      `}</style>
    </div>
  );
}
