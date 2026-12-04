"use client";

import { useState } from "react";

export default function TransistorAnim() {
  const [gate, setGate] = useState(30);
  const open = gate >= 50;
  const current = open ? ((gate - 50) / 50) * 100 : 0;
  const channelWidth = open ? 4 + (gate - 50) / 10 : 0;

  return (
    <div className="space-y-4">
      <svg
        viewBox="0 0 320 200"
        className="h-auto w-full rounded-2xl bg-sky-50 dark:bg-slate-900"
        role="img"
        aria-label="트랜지스터 게이트 전압과 전류 애니메이션"
      >
        <rect
          x="40"
          y="110"
          width="240"
          height="50"
          rx="6"
          className="fill-slate-300 dark:fill-slate-700"
        />

        <rect
          x="60"
          y="90"
          width="50"
          height="40"
          rx="4"
          className="fill-sky-500"
        />
        <text
          x="85"
          y="175"
          textAnchor="middle"
          className="fill-slate-600 text-[10px] dark:fill-slate-300"
        >
          소스
        </text>

        <rect
          x="210"
          y="90"
          width="50"
          height="40"
          rx="4"
          className="fill-teal-500"
        />
        <text
          x="235"
          y="175"
          textAnchor="middle"
          className="fill-slate-600 text-[10px] dark:fill-slate-300"
        >
          드레인
        </text>

        <rect
          x="130"
          y={70 - gate / 10}
          width="60"
          height="14"
          rx="3"
          className="fill-amber-400 stroke-amber-600"
          strokeWidth="1.5"
          style={{ transition: "y 0.15s" }}
        />
        <text
          x="160"
          y="40"
          textAnchor="middle"
          className="fill-slate-600 text-[10px] dark:fill-slate-300"
        >
          게이트
        </text>
        <line
          x1="160"
          y1="40"
          x2="160"
          y2={70 - gate / 10}
          className="stroke-amber-500"
          strokeWidth="2"
          strokeDasharray="4 3"
        />

        {open && (
          <rect
            x="110"
            y="100"
            width="100"
            height={channelWidth}
            rx="2"
            className="fill-lime-400"
            opacity={0.5 + current / 200}
            style={{ transition: "height 0.15s, opacity 0.15s" }}
          />
        )}

        {open &&
          [0, 1, 2, 3, 4].map((i) => (
            <circle
              key={i}
              r="4"
              className="fill-yellow-300"
              style={{
                offsetPath: 'path("M 85 105 H 235")',
                animation: `tr-flow ${1.2 - current / 150}s linear infinite`,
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
          게이트 {gate}% · 채널 {open ? "열림" : "닫힘"} · 전류{" "}
          {Math.round(current)}%
        </text>
      </svg>

      <label className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-300">
        <span className="font-medium">게이트 전압</span>
        <input
          type="range"
          min={0}
          max={100}
          value={gate}
          onChange={(e) => setGate(Number(e.target.value))}
          className="accent-teal-600"
        />
        <span className="text-xs text-slate-500">
          50% 이상이면 채널이 열려 전류가 흐릅니다.
        </span>
      </label>
    </div>
  );
}
