"use client";

import { useEffect, useState } from "react";

type Mode = "idle" | "charge" | "discharge";

export default function BatteryAnim() {
  const [mode, setMode] = useState<Mode>("idle");
  const [ions, setIons] = useState([0.2, 0.35, 0.5, 0.65, 0.8]);

  useEffect(() => {
    if (mode === "idle") return;
    const id = setInterval(() => {
      setIons((prev) =>
        prev.map((p) => {
          if (mode === "charge") return Math.min(0.85, p + 0.03);
          return Math.max(0.15, p - 0.03);
        }),
      );
    }, 80);
    return () => clearInterval(id);
  }, [mode]);

  const avg = ions.reduce((a, b) => a + b, 0) / ions.length;
  const chargePct = Math.round(((avg - 0.15) / 0.7) * 100);

  return (
    <div className="space-y-4">
      <svg
        viewBox="0 0 320 200"
        className="h-auto w-full rounded-2xl bg-sky-50 dark:bg-slate-900"
        role="img"
        aria-label="리튬이온 배터리 충전 방전 애니메이션"
      >
        <defs>
          <marker
            id="arrow"
            markerWidth="6"
            markerHeight="6"
            refX="5"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L6,3 L0,6 Z" className="fill-amber-400" />
          </marker>
        </defs>

        <rect
          x="50"
          y="40"
          width="220"
          height="120"
          rx="10"
          className="fill-slate-200 stroke-slate-500 dark:fill-slate-800 dark:stroke-slate-500"
          strokeWidth="3"
        />
        <rect
          x="270"
          y="75"
          width="14"
          height="50"
          rx="3"
          className="fill-slate-400 dark:fill-slate-500"
        />

        <rect
          x="58"
          y="50"
          width="70"
          height="100"
          rx="4"
          className="fill-slate-600 dark:fill-slate-700"
        />
        <text
          x="93"
          y="175"
          textAnchor="middle"
          className="fill-slate-600 text-[10px] dark:fill-slate-300"
        >
          음극
        </text>

        <rect
          x="192"
          y="50"
          width="70"
          height="100"
          rx="4"
          className="fill-teal-600/80"
        />
        <text
          x="227"
          y="175"
          textAnchor="middle"
          className="fill-slate-600 text-[10px] dark:fill-slate-300"
        >
          양극
        </text>

        <rect
          x="155"
          y="55"
          width="10"
          height="90"
          rx="2"
          className="fill-amber-200 dark:fill-amber-700"
        />

        {ions.map((pos, i) => {
          const x = 70 + pos * 150;
          const y = 65 + i * 18;
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="7"
              className="fill-lime-400 stroke-lime-600"
              strokeWidth="1.5"
              style={{ transition: "cx 0.08s linear" }}
            >
              <title>Li+</title>
            </circle>
          );
        })}

        {mode !== "idle" && (
          <path
            d={mode === "discharge" ? "M 90 30 H 230" : "M 230 30 H 90"}
            fill="none"
            className="stroke-amber-400"
            strokeWidth="2"
            strokeDasharray="6 4"
            markerEnd="url(#arrow)"
            style={{ animation: "batt-dash 0.6s linear infinite" }}
          />
        )}

        <text
          x="160"
          y="22"
          textAnchor="middle"
          className="fill-slate-600 text-[11px] dark:fill-slate-300"
        >
          충전량 약 {chargePct}% · Li⁺ 이동
        </text>
      </svg>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setMode("charge")}
          className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
            mode === "charge"
              ? "bg-teal-600 text-white"
              : "bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-200"
          }`}
        >
          충전
        </button>
        <button
          type="button"
          onClick={() => setMode("discharge")}
          className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
            mode === "discharge"
              ? "bg-orange-500 text-white"
              : "bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-200"
          }`}
        >
          방전
        </button>
        <button
          type="button"
          onClick={() => setMode("idle")}
          className="rounded-xl bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          정지
        </button>
      </div>
    </div>
  );
}
