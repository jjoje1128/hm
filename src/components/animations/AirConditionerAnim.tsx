"use client";

import { useState } from "react";

export default function AirConditionerAnim() {
  const [power, setPower] = useState(55);
  const flow = 0.6 + power / 80;

  return (
    <div className="space-y-4">
      <svg
        viewBox="0 0 320 200"
        className="h-auto w-full rounded-2xl bg-sky-50 dark:bg-slate-900"
        role="img"
        aria-label="에어컨 열 이동 애니메이션"
      >
        <rect
          x="30"
          y="50"
          width="110"
          height="90"
          rx="10"
          className="fill-sky-100 stroke-sky-400 dark:fill-sky-950 dark:stroke-sky-500"
          strokeWidth="2"
        />
        <text
          x="85"
          y="100"
          textAnchor="middle"
          className="fill-sky-700 text-[11px] font-semibold dark:fill-sky-200"
        >
          실내
        </text>
        <rect
          x="180"
          y="50"
          width="110"
          height="90"
          rx="10"
          className="fill-orange-100 stroke-orange-400 dark:fill-orange-950 dark:stroke-orange-500"
          strokeWidth="2"
        />
        <text
          x="235"
          y="100"
          textAnchor="middle"
          className="fill-orange-700 text-[11px] font-semibold dark:fill-orange-200"
        >
          실외
        </text>
        <path
          d="M 140 80 H 180"
          className="stroke-orange-500"
          strokeWidth="3"
          strokeDasharray="8 5"
          markerEnd="url(#ac-hot)"
          style={{ animation: `ac-flow ${1.4 / flow}s linear infinite` }}
        />
        <path
          d="M 180 110 H 140"
          className="stroke-sky-500"
          strokeWidth="3"
          strokeDasharray="8 5"
          markerEnd="url(#ac-cold)"
          style={{ animation: `ac-flow ${1.4 / flow}s linear infinite` }}
        />
        <defs>
          <marker id="ac-hot" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" className="fill-orange-500" />
          </marker>
          <marker id="ac-cold" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" className="fill-sky-500" />
          </marker>
        </defs>
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            d={`M 45 ${70 + i * 18} Q 70 ${60 + i * 18 - power / 20}, 120 ${70 + i * 18}`}
            fill="none"
            className="stroke-sky-400/70"
            strokeWidth="1.5"
            strokeDasharray="5 4"
            style={{ animation: `ac-flow ${1.1 / flow}s linear infinite` }}
          />
        ))}
        <text
          x="160"
          y="22"
          textAnchor="middle"
          className="fill-slate-600 text-[11px] dark:fill-slate-300"
        >
          출력 {power}% · 열을 밖으로 이동
        </text>
        <text
          x="160"
          y="175"
          textAnchor="middle"
          className="fill-slate-500 text-[10px] dark:fill-slate-400"
        >
          주황: 열 방출 · 파랑: 차가운 냉매 복귀
        </text>
      </svg>
      <label className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-300">
        <span className="font-medium">냉방 출력</span>
        <input
          type="range"
          min={20}
          max={100}
          value={power}
          onChange={(e) => setPower(Number(e.target.value))}
          className="accent-teal-600"
        />
      </label>
      <style>{`@keyframes ac-flow { to { stroke-dashoffset: -26; } }`}</style>
    </div>
  );
}
