"use client";

import { useState } from "react";

export default function MicrowaveAnim() {
  const [power, setPower] = useState(50);

  const speed = 0.4 + (power / 100) * 2.2;
  const shake = 1 + (power / 100) * 4;
  const molecules = [
    { x: 90, y: 95, phase: 0 },
    { x: 140, y: 80, phase: 0.7 },
    { x: 190, y: 100, phase: 1.4 },
    { x: 115, y: 125, phase: 2.1 },
    { x: 165, y: 130, phase: 2.8 },
    { x: 210, y: 120, phase: 0.3 },
  ];

  return (
    <div className="space-y-4">
      <svg
        viewBox="0 0 320 200"
        className="h-auto w-full rounded-2xl bg-sky-50 dark:bg-slate-900"
        role="img"
        aria-label="전자레인지 물 분자 진동 애니메이션"
      >
        <rect
          x="40"
          y="30"
          width="240"
          height="140"
          rx="12"
          className="fill-slate-200 stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-600"
          strokeWidth="3"
        />
        <rect
          x="55"
          y="45"
          width="170"
          height="110"
          rx="6"
          className="fill-slate-800 dark:fill-slate-950"
        />
        <rect
          x="235"
          y="50"
          width="30"
          height="100"
          rx="4"
          className="fill-slate-300 dark:fill-slate-700"
        />
        {[0, 1, 2, 3].map((i) => (
          <circle
            key={i}
            cx="250"
            cy={65 + i * 20}
            r="4"
            className="fill-amber-400"
            opacity={0.4 + (power / 100) * 0.6}
          />
        ))}

        {molecules.map((m, i) => {
          const animStyle = {
            transformOrigin: `${m.x}px ${m.y}px`,
            animation: `mw-shake ${1 / speed}s ease-in-out infinite`,
            animationDelay: `${m.phase * 0.1}s`,
            ["--shake" as string]: `${shake}px`,
          };
          return (
            <g key={i}>
              <ellipse
                cx={m.x}
                cy={m.y}
                rx={10}
                ry={6}
                className="fill-sky-400/80"
                style={animStyle}
              />
              <circle
                cx={m.x - 6}
                cy={m.y - 3}
                r="3.5"
                className="fill-rose-400"
                style={animStyle}
              />
              <circle
                cx={m.x + 6}
                cy={m.y - 3}
                r="3.5"
                className="fill-rose-400"
                style={{
                  ...animStyle,
                  animationDelay: `${m.phase * 0.1 + 0.05}s`,
                }}
              />
            </g>
          );
        })}

        {[0, 1, 2].map((i) => (
          <path
            key={`w-${i}`}
            d={`M 60 ${70 + i * 25} Q 100 ${60 + i * 25 - power / 8}, 140 ${70 + i * 25} T 220 ${70 + i * 25}`}
            fill="none"
            className="stroke-amber-300"
            strokeWidth="1.5"
            strokeDasharray="8 6"
            opacity={0.3 + power / 200}
            style={{
              animation: `mw-wave ${1.2 / speed}s linear infinite`,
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
          출력 {power}% · 물 분자 진동
        </text>
      </svg>

      <label className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-300">
        <span className="font-medium">출력 조절</span>
        <input
          type="range"
          min={10}
          max={100}
          value={power}
          onChange={(e) => setPower(Number(e.target.value))}
          className="accent-teal-600"
        />
      </label>
    </div>
  );
}
