"use client";

import { useState } from "react";

export default function SolarAnim() {
  const [light, setLight] = useState(65);
  const current = Math.round(light * 0.9);

  return (
    <div className="space-y-4">
      <svg
        viewBox="0 0 320 200"
        className="h-auto w-full rounded-2xl bg-sky-50 dark:bg-slate-900"
        role="img"
        aria-label="태양광 패널 발전 애니메이션"
      >
        <circle
          cx="60"
          cy="45"
          r={16 + light / 12}
          className="fill-amber-300"
          opacity={0.4 + light / 200}
        />
        {[0, 1, 2, 3, 4].map((i) => (
          <line
            key={i}
            x1="60"
            y1="45"
            x2={60 + Math.cos((i * 40 * Math.PI) / 180) * (30 + light / 5)}
            y2={45 + Math.sin((i * 40 * Math.PI) / 180) * (30 + light / 5)}
            className="stroke-amber-400"
            strokeWidth="2"
            opacity={light / 120}
          />
        ))}
        <g transform="translate(100,55)">
          {[0, 1, 2].map((row) =>
            [0, 1, 2, 3].map((col) => (
              <rect
                key={`${row}-${col}`}
                x={col * 36}
                y={row * 28}
                width="32"
                height="24"
                rx="2"
                className="stroke-sky-700"
                strokeWidth="1"
                fill={`rgba(30, 64, 175, ${0.25 + light / 180})`}
              />
            )),
          )}
        </g>
        {[0, 1, 2].map((i) => (
          <circle
            key={i}
            r="3.5"
            className="fill-yellow-300"
            opacity={light / 100}
            style={{
              offsetPath: 'path("M 120 160 H 260")',
              animation: `solar-e ${1.5 - light / 150}s linear infinite`,
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
        <text
          x="160"
          y="22"
          textAnchor="middle"
          className="fill-slate-600 text-[11px] dark:fill-slate-300"
        >
          일사량 {light}% · 전류 약 {current}%
        </text>
        <text
          x="190"
          y="185"
          textAnchor="middle"
          className="fill-slate-500 text-[10px] dark:fill-slate-400"
        >
          전자 흐름 →
        </text>
      </svg>
      <label className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-300">
        <span className="font-medium">햇빛 세기</span>
        <input
          type="range"
          min={5}
          max={100}
          value={light}
          onChange={(e) => setLight(Number(e.target.value))}
          className="accent-teal-600"
        />
      </label>
      <style>{`@keyframes solar-e { from { offset-distance: 0%; } to { offset-distance: 100%; } }`}</style>
    </div>
  );
}
