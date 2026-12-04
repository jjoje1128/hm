"use client";

import { useState } from "react";

export default function WingAnim() {
  const [angle, setAngle] = useState(8);
  const [speed, setSpeed] = useState(60);

  const stalled = angle > 16;
  const lift = stalled
    ? Math.max(10, 40 - (angle - 16) * 8) * (speed / 100)
    : (angle / 16) * 100 * (speed / 100);
  const flowBend = stalled ? 2 : angle * 0.8;

  return (
    <div className="space-y-4">
      <svg
        viewBox="0 0 320 200"
        className="h-auto w-full rounded-2xl bg-sky-50 dark:bg-slate-900"
        role="img"
        aria-label="비행기 날개 양력 애니메이션"
      >
        {[0, 1, 2, 3, 4].map((i) => {
          const y = 55 + i * 22;
          const midY = y - (i < 2.5 ? flowBend * 1.5 : -flowBend * 0.4);
          return (
            <path
              key={i}
              d={`M 20 ${y} C 100 ${y}, 140 ${midY}, 300 ${y + (stalled && i < 2 ? 15 : flowBend * 0.3)}`}
              fill="none"
              className="stroke-sky-400/70"
              strokeWidth="1.5"
              strokeDasharray="8 6"
              style={{
                animation: `wing-flow ${1.8 - speed / 100}s linear infinite`,
                animationDelay: `${i * 0.1}s`,
                opacity: stalled && i < 2 ? 0.35 : 0.8,
              }}
            />
          );
        })}

        <g
          style={{
            transformOrigin: "140px 100px",
            transform: `rotate(${-angle}deg)`,
            transition: "transform 0.2s",
          }}
        >
          <ellipse
            cx="150"
            cy="100"
            rx="70"
            ry="16"
            className="fill-slate-400 stroke-slate-600 dark:fill-slate-500 dark:stroke-slate-300"
            strokeWidth="2"
          />
          <ellipse
            cx="120"
            cy="96"
            rx="40"
            ry="12"
            className="fill-slate-300 dark:fill-slate-400"
          />
        </g>

        <g opacity={0.4 + lift / 150}>
          <line
            x1="150"
            y1="100"
            x2="150"
            y2={100 - lift * 0.7}
            className="stroke-teal-500"
            strokeWidth="4"
            strokeLinecap="round"
            style={{ transition: "all 0.2s" }}
          />
          <polygon
            points={`150,${100 - lift * 0.7 - 8} 142,${100 - lift * 0.7 + 6} 158,${100 - lift * 0.7 + 6}`}
            className="fill-teal-500"
          />
          <text
            x="170"
            y={100 - lift * 0.35}
            className="fill-teal-700 text-[11px] font-semibold dark:fill-teal-300"
          >
            양력 {Math.round(lift)}
          </text>
        </g>

        {stalled && (
          <text
            x="160"
            y="190"
            textAnchor="middle"
            className="fill-rose-500 text-[11px] font-semibold"
          >
            실속 위험! 흐름이 날개에서 떨어집니다
          </text>
        )}

        <text
          x="160"
          y="22"
          textAnchor="middle"
          className="fill-slate-600 text-[11px] dark:fill-slate-300"
        >
          받음각 {angle}° · 속도 {speed}%
        </text>
      </svg>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-300">
          <span className="font-medium">받음각</span>
          <input
            type="range"
            min={0}
            max={22}
            value={angle}
            onChange={(e) => setAngle(Number(e.target.value))}
            className="accent-teal-600"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-300">
          <span className="font-medium">속도</span>
          <input
            type="range"
            min={20}
            max={100}
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="accent-teal-600"
          />
        </label>
      </div>
    </div>
  );
}
