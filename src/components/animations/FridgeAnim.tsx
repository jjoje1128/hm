"use client";

import { useEffect, useState } from "react";

const STAGES = [
  { id: "compressor", label: "압축기", x: 55, y: 150 },
  { id: "condenser", label: "응축기", x: 250, y: 150 },
  { id: "expansion", label: "팽창밸브", x: 250, y: 50 },
  { id: "evaporator", label: "증발기", x: 55, y: 50 },
] as const;

export default function FridgeAnim() {
  const [speed, setSpeed] = useState(1);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((a) => (a + 1) % 4);
    }, 1200 / speed);
    return () => clearInterval(id);
  }, [speed]);

  return (
    <div className="space-y-4">
      <svg
        viewBox="0 0 320 200"
        className="h-auto w-full rounded-2xl bg-sky-50 dark:bg-slate-900"
        role="img"
        aria-label="냉장고 냉매 순환 애니메이션"
      >
        <path
          d="M 70 150 H 235 M 250 135 V 65 M 235 50 H 70 M 55 65 V 135"
          fill="none"
          className="stroke-slate-300 dark:stroke-slate-600"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d="M 70 150 H 235 M 250 135 V 65 M 235 50 H 70 M 55 65 V 135"
          fill="none"
          className="stroke-teal-500"
          strokeWidth="3"
          strokeDasharray="12 10"
          style={{
            animation: `fridge-flow ${2 / speed}s linear infinite`,
          }}
        />

        {STAGES.map((s, i) => {
          const isHot = i === 0 || i === 1;
          const isActive = active === i;
          return (
            <g key={s.id}>
              <circle
                cx={s.x}
                cy={s.y}
                r={isActive ? 22 : 18}
                className={
                  isHot
                    ? "fill-orange-200 stroke-orange-500 dark:fill-orange-950 dark:stroke-orange-400"
                    : "fill-sky-200 stroke-sky-500 dark:fill-sky-950 dark:stroke-sky-400"
                }
                strokeWidth={isActive ? 3 : 2}
                style={{ transition: "r 0.2s" }}
              />
              <text
                x={s.x}
                y={s.y + 4}
                textAnchor="middle"
                className="fill-slate-700 text-[9px] font-semibold dark:fill-slate-200"
              >
                {s.label}
              </text>
            </g>
          );
        })}

        <circle
          r="7"
          className={
            active === 0 || active === 1 ? "fill-orange-500" : "fill-sky-400"
          }
        >
          <animateMotion
            dur={`${4 / speed}s`}
            repeatCount="indefinite"
            path="M 55 150 H 250 V 50 H 55 Z"
          />
        </circle>

        <text
          x="160"
          y="105"
          textAnchor="middle"
          className="fill-slate-500 text-[11px] dark:fill-slate-400"
        >
          열을 밖으로 퍼내는 순환
        </text>
        <text
          x="160"
          y="22"
          textAnchor="middle"
          className="fill-slate-600 text-[11px] dark:fill-slate-300"
        >
          현재: {STAGES[active].label}
        </text>
      </svg>

      <label className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-300">
        <span className="font-medium">순환 속도</span>
        <input
          type="range"
          min={0.5}
          max={2.5}
          step={0.1}
          value={speed}
          onChange={(e) => setSpeed(Number(e.target.value))}
          className="accent-teal-600"
        />
      </label>
    </div>
  );
}
