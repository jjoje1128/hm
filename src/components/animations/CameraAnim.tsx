"use client";

import { useState } from "react";

export default function CameraAnim() {
  const [light, setLight] = useState(55);
  const cols = 8;
  const rows = 5;

  return (
    <div className="space-y-4">
      <svg
        viewBox="0 0 320 200"
        className="h-auto w-full rounded-2xl bg-sky-50 dark:bg-slate-900"
        role="img"
        aria-label="디지털 카메라 센서 애니메이션"
      >
        <circle
          cx="55"
          cy="50"
          r={12 + light / 15}
          className="fill-amber-300"
          opacity={0.35 + light / 200}
        />
        {[0, 1, 2].map((i) => (
          <line
            key={i}
            x1="55"
            y1="50"
            x2={100 + i * 8}
            y2={70 + i * 10}
            className="stroke-amber-400"
            strokeWidth="1.5"
            opacity={light / 120}
            strokeDasharray="4 3"
            style={{ animation: `cam-ray ${1.2}s linear infinite` }}
          />
        ))}
        <rect
          x="100"
          y="55"
          width="40"
          height="24"
          rx="4"
          className="fill-slate-400"
        />
        <text
          x="120"
          y="48"
          textAnchor="middle"
          className="fill-slate-500 text-[9px] dark:fill-slate-400"
        >
          렌즈
        </text>
        <rect
          x="160"
          y="40"
          width="130"
          height="100"
          rx="8"
          className="fill-slate-800 stroke-slate-500"
          strokeWidth="2"
        />
        {Array.from({ length: rows }).map((_, r) =>
          Array.from({ length: cols }).map((_, c) => {
            const base = (Math.sin(r * 1.3 + c * 0.8) + 1) / 2;
            const val = Math.min(1, base * (light / 70));
            const colors = ["#f87171", "#4ade80", "#60a5fa"];
            const color = colors[(r + c) % 3];
            return (
              <rect
                key={`${r}-${c}`}
                x={168 + c * 14}
                y={48 + r * 16}
                width="12"
                height="14"
                rx="1"
                fill={color}
                opacity={0.15 + val * 0.75}
              />
            );
          }),
        )}
        <text
          x="160"
          y="22"
          textAnchor="middle"
          className="fill-slate-600 text-[11px] dark:fill-slate-300"
        >
          광량 {light}% · 화소가 빛을 전기로
        </text>
        <text
          x="225"
          y="160"
          textAnchor="middle"
          className="fill-slate-500 text-[10px] dark:fill-slate-400"
        >
          RGB 필터 센서
        </text>
      </svg>
      <label className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-300">
        <span className="font-medium">들어오는 빛</span>
        <input
          type="range"
          min={5}
          max={100}
          value={light}
          onChange={(e) => setLight(Number(e.target.value))}
          className="accent-teal-600"
        />
      </label>
      <style>{`@keyframes cam-ray { to { stroke-dashoffset: -14; } }`}</style>
    </div>
  );
}
