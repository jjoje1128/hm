"use client";

import { useState } from "react";

export default function HelicopterAnim() {
  const [rotor, setRotor] = useState(55);
  const lift = Math.round(Math.max(0, (rotor - 20) / 80) * 100);
  const duration = Math.max(0.2, 1.8 - rotor / 70);
  const hoverY = 20 - lift / 5;

  return (
    <div className="space-y-4">
      <svg
        viewBox="0 0 320 200"
        className="h-auto w-full rounded-2xl bg-sky-50 dark:bg-slate-900"
        role="img"
        aria-label="헬리콥터 로터 양력 애니메이션"
      >
        <g style={{ transform: `translateY(${hoverY}px)`, transition: "transform 0.25s" }}>
          <rect
            x="110"
            y="95"
            width="100"
            height="28"
            rx="10"
            className="fill-slate-400 dark:fill-slate-500"
          />
          <rect x="155" y="78" width="10" height="20" className="fill-slate-600" />
          <g
            style={{
              transformOrigin: "160px 78px",
              animation: `heli-spin ${duration}s linear infinite`,
            }}
          >
            <rect
              x="70"
              y="74"
              width="180"
              height="6"
              rx="3"
              className="fill-teal-600"
              opacity={0.5 + rotor / 200}
            />
          </g>
          <rect
            x="205"
            y="100"
            width="40"
            height="5"
            className="fill-slate-600"
          />
          <g
            style={{
              transformOrigin: "245px 102px",
              animation: `heli-spin ${duration * 0.7}s linear infinite`,
            }}
          >
            <rect
              x="245"
              y="90"
              width="4"
              height="24"
              rx="1"
              className="fill-amber-500"
            />
          </g>
        </g>
        <line
          x1="160"
          y1={110 + hoverY}
          x2="160"
          y2={110 + hoverY + 20 + lift * 0.35}
          className="stroke-sky-500"
          strokeWidth="3"
          strokeDasharray="4 3"
        />
        <text
          x="175"
          y={130 + hoverY + lift * 0.2}
          className="fill-sky-700 text-[10px] font-semibold dark:fill-sky-300"
        >
          공기 ↓ · 양력 {lift}
        </text>
        <text
          x="160"
          y="22"
          textAnchor="middle"
          className="fill-slate-600 text-[11px] dark:fill-slate-300"
        >
          로터 {rotor}%
        </text>
      </svg>
      <label className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-300">
        <span className="font-medium">로터 회전</span>
        <input
          type="range"
          min={0}
          max={100}
          value={rotor}
          onChange={(e) => setRotor(Number(e.target.value))}
          className="accent-teal-600"
        />
      </label>
      <style>{`@keyframes heli-spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
