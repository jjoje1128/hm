"use client";

import { useCallback, useState } from "react";

type TouchPoint = { x: number; y: number } | null;

export default function TouchscreenAnim() {
  const [touch, setTouch] = useState<TouchPoint>(null);
  const [sensitivity, setSensitivity] = useState(70);

  const handlePointer = useCallback(
    (e: React.PointerEvent<SVGSVGElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 320;
      const y = ((e.clientY - rect.top) / rect.height) * 200;
      if (x < 50 || x > 270 || y < 30 || y > 170) {
        setTouch(null);
        return;
      }
      setTouch({ x, y });
    },
    [],
  );

  const cols = 8;
  const rows = 5;
  const threshold = 40 + ((100 - sensitivity) / 100) * 50;

  return (
    <div className="space-y-4">
      <svg
        viewBox="0 0 320 200"
        className="h-auto w-full cursor-crosshair rounded-2xl bg-sky-50 dark:bg-slate-900"
        role="img"
        aria-label="터치스크린 정전용량 변화 애니메이션"
        onPointerMove={handlePointer}
        onPointerDown={handlePointer}
        onPointerLeave={() => setTouch(null)}
      >
        <rect
          x="50"
          y="30"
          width="220"
          height="140"
          rx="12"
          className="fill-slate-800 stroke-slate-500"
          strokeWidth="3"
        />

        {/* Grid electrodes */}
        {Array.from({ length: cols + 1 }).map((_, i) => (
          <line
            key={`c-${i}`}
            x1={50 + (i * 220) / cols}
            y1={30}
            x2={50 + (i * 220) / cols}
            y2={170}
            className="stroke-teal-400/40"
            strokeWidth="1"
          />
        ))}
        {Array.from({ length: rows + 1 }).map((_, i) => (
          <line
            key={`r-${i}`}
            x1={50}
            y1={30 + (i * 140) / rows}
            x2={270}
            y2={30 + (i * 140) / rows}
            className="stroke-sky-400/40"
            strokeWidth="1"
          />
        ))}

        {/* Capacity cells */}
        {Array.from({ length: cols }).map((_, ci) =>
          Array.from({ length: rows }).map((_, ri) => {
            const cx = 50 + ((ci + 0.5) * 220) / cols;
            const cy = 30 + ((ri + 0.5) * 140) / rows;
            let glow = 0;
            if (touch) {
              const dist = Math.hypot(touch.x - cx, touch.y - cy);
              glow = Math.max(0, 1 - dist / threshold);
            }
            return (
              <rect
                key={`${ci}-${ri}`}
                x={cx - 8}
                y={cy - 8}
                width={16}
                height={16}
                rx={3}
                className="fill-teal-400"
                opacity={0.08 + glow * 0.7}
              />
            );
          }),
        )}

        {touch && (
          <>
            <circle
              cx={touch.x}
              cy={touch.y}
              r={18}
              className="fill-amber-300/30 stroke-amber-400"
              strokeWidth="2"
            />
            <circle
              cx={touch.x}
              cy={touch.y}
              r={6}
              className="fill-amber-400"
            />
            <text
              x={touch.x}
              y={Math.max(22, touch.y - 24)}
              textAnchor="middle"
              className="fill-amber-200 text-[10px] font-semibold"
            >
              ({Math.round(touch.x)}, {Math.round(touch.y)})
            </text>
          </>
        )}

        <text
          x="160"
          y="22"
          textAnchor="middle"
          className="fill-slate-600 text-[11px] dark:fill-slate-300"
        >
          {touch
            ? "정전용량 변화 감지!"
            : "화면을 드래그해 터치해 보세요"}
        </text>
      </svg>

      <label className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-300">
        <span className="font-medium">감지 민감도</span>
        <input
          type="range"
          min={20}
          max={100}
          value={sensitivity}
          onChange={(e) => setSensitivity(Number(e.target.value))}
          className="accent-teal-600"
        />
      </label>
    </div>
  );
}
