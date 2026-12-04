"use client";

import { useState } from "react";

export default function WindTurbineAnim() {
  const [wind, setWind] = useState(50);
  const duration = Math.max(0.35, 2.8 - wind / 45);
  const power = wind < 15 ? 0 : Math.round(((wind - 15) / 85) * 100);

  return (
    <div className="space-y-4">
      <svg
        viewBox="0 0 320 200"
        className="h-auto w-full rounded-2xl bg-sky-50 dark:bg-slate-900"
        role="img"
        aria-label="풍력 발전기 애니메이션"
      >
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            d={`M 20 ${50 + i * 30} Q 80 ${40 + i * 30 - wind / 20}, 140 ${50 + i * 30}`}
            fill="none"
            className="stroke-sky-400/60"
            strokeWidth="1.5"
            strokeDasharray="6 5"
            style={{ animation: `wind-flow ${1.5 / (0.5 + wind / 100)}s linear infinite` }}
          />
        ))}
        <rect
          x="156"
          y="95"
          width="10"
          height="85"
          className="fill-slate-500"
        />
        <polygon
          points="140,180 182,180 170,195 152,195"
          className="fill-slate-400"
        />
        <g
          style={{
            transformOrigin: "161px 95px",
            animation:
              wind >= 15
                ? `wind-spin ${duration}s linear infinite`
                : undefined,
          }}
        >
          {[0, 120, 240].map((deg) => (
            <ellipse
              key={deg}
              cx="161"
              cy="55"
              rx="10"
              ry="38"
              className="fill-teal-500/80"
              style={{
                transform: `rotate(${deg}deg)`,
                transformOrigin: "161px 95px",
              }}
            />
          ))}
          <circle cx="161" cy="95" r="8" className="fill-slate-700" />
        </g>
        <text
          x="160"
          y="22"
          textAnchor="middle"
          className="fill-slate-600 text-[11px] dark:fill-slate-300"
        >
          바람 {wind}% · 출력 {power}%
        </text>
      </svg>
      <label className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-300">
        <span className="font-medium">바람 세기</span>
        <input
          type="range"
          min={0}
          max={100}
          value={wind}
          onChange={(e) => setWind(Number(e.target.value))}
          className="accent-teal-600"
        />
        <span className="text-xs text-slate-500">
          15% 미만이면 시동 풍속에 못 미쳐 멈춥니다.
        </span>
      </label>
      <style>{`
        @keyframes wind-spin { to { transform: rotate(360deg); } }
        @keyframes wind-flow { to { stroke-dashoffset: -22; } }
      `}</style>
    </div>
  );
}
