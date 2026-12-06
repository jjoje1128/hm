"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { LEVELS } from "@/data/levels";
import { TECH_TREES } from "@/data/tech-trees";
import { getThingImage } from "@/data/thing-images";
import type { Thing } from "@/data/things";
import { useReadSlugs } from "@/lib/useReadSlugs";
import { nextTopics } from "@/lib/nextTopics";

type Line = { d: string; done: boolean };

export default function TechTree({ things }: { things: Thing[] }) {
  const [treeId, setTreeId] = useState(TECH_TREES[0].id);
  const tree = TECH_TREES.find((t) => t.id === treeId)!;
  const byslug = new Map(things.map((t) => [t.slug, t]));
  // 로그인했으면 읽은 주제를 완료로 표시합니다.
  const { user, read } = useReadSlugs();

  const nodes = tree.tiers.flat();
  const next = new Set(nextTopics(read, tree.id).map((n) => n.slug));
  const doneCount = nodes.filter(([s]) => read.has(s)).length;

  // 노드 위치를 재서 선수 → 다음 주제 연결선을 그립니다. PC는 왼쪽→오른쪽, 모바일은 위→아래.
  const box = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState<Line[]>([]);
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const draw = () => {
      const base = el.getBoundingClientRect();
      const pos = (s: string) =>
        el.querySelector(`[data-node="${s}"]`)?.getBoundingClientRect();
      const across = getComputedStyle(el).flexDirection === "row";
      const out: Line[] = [];
      for (const [slug, ...parents] of nodes) {
        const c = pos(slug);
        for (const p of parents) {
          const a = pos(p);
          if (!a || !c) continue;
          const x1 = (across ? a.right : a.left + a.width / 2) - base.left + el.scrollLeft;
          const y1 = (across ? a.top + a.height / 2 : a.bottom) - base.top;
          const x2 = (across ? c.left : c.left + c.width / 2) - base.left + el.scrollLeft;
          const y2 = (across ? c.top + c.height / 2 : c.top) - base.top;
          const d = across
            ? `M${x1} ${y1} C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}`
            : `M${x1} ${y1} C${x1} ${(y1 + y2) / 2} ${x2} ${(y1 + y2) / 2} ${x2} ${y2}`;
          out.push({ d, done: read.has(p) && read.has(slug) });
        }
      }
      setLines(out);
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(el);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [treeId, read]);

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200/80 bg-white/70 p-4 dark:border-slate-700 dark:bg-slate-900/50">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          테크트리 학습 경로
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-slate-600 m:text-xs dark:text-slate-300">
          원리는 서로 이어져 있어요. 앞 단계 주제를 알면 다음 주제가 쉬워집니다. 노드를 눌러 공부하고
          {user ? " 읽은 주제에는 학습완료가 표시돼요." : " 로그인하면 읽은 주제에 학습완료가 표시돼요."}
        </p>
      </div>

      <div className="flex flex-wrap gap-2 m:gap-1.5">
        {TECH_TREES.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTreeId(t.id)}
            className={`rounded-full px-3 py-1.5 text-sm font-medium transition m:px-2.5 m:py-1 m:text-xs ${
              t.id === treeId
                ? "bg-teal-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            }`}
          >
            {t.emoji} {t.title}
          </button>
        ))}
      </div>

      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm text-slate-600 m:text-xs dark:text-slate-300">{tree.description}</p>
        {user && (
          <p className="shrink-0 text-sm font-semibold text-teal-700 m:text-xs dark:text-teal-300">
            완료 {doneCount}/{nodes.length}
          </p>
        )}
      </div>

      <div
        ref={box}
        className="relative flex flex-col gap-8 overflow-x-auto rounded-2xl border border-slate-200/80 bg-white/60 p-5 lg:flex-row lg:gap-14 m:flex-col m:gap-7 m:p-3 dark:border-slate-700 dark:bg-slate-900/40"
      >
        <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden>
          {lines.map((l, i) => (
            <path
              key={i}
              d={l.d}
              fill="none"
              strokeWidth={l.done ? 3 : 2}
              className={l.done ? "stroke-teal-500" : "stroke-slate-300 dark:stroke-slate-600"}
              strokeDasharray={l.done ? undefined : "5 5"}
            />
          ))}
        </svg>
        {tree.tiers.map((tier, i) => (
          <div
            key={i}
            className="relative flex flex-wrap justify-center gap-3 lg:w-36 lg:shrink-0 lg:flex-col lg:flex-nowrap m:w-auto m:flex-row m:flex-wrap m:gap-2"
          >
            <span className="absolute -top-4 left-0 text-[10px] font-semibold text-slate-400 lg:-top-5 m:-top-4">
              {i + 1}단계
            </span>
            {tier.map(([slug]) => {
              const t = byslug.get(slug);
              if (!t) return null;
              const img = getThingImage(slug);
              const done = read.has(slug);
              const isNext = next.has(slug);
              return (
                <Link
                  key={slug}
                  href={`/things/${slug}`}
                  data-node={slug}
                  className={`group relative flex w-36 items-center gap-2 rounded-xl border bg-white p-1.5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md m:w-[4.6rem] m:flex-col m:gap-1 m:p-1 dark:bg-slate-900 ${
                    done
                      ? "border-teal-400 [&>span:not(:last-child)]:opacity-40"
                      : isNext
                        ? "border-amber-400 ring-2 ring-amber-400/50"
                        : "border-slate-200 hover:border-teal-300 dark:border-slate-700"
                  }`}
                >
                  <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-slate-100 m:h-12 m:w-full dark:bg-slate-800">
                    {img && <Image src={img.src} alt="" fill className="object-cover" sizes="80px" />}
                  </span>
                  <span className="min-w-0 m:text-center">
                    <span className="block truncate text-xs font-bold text-slate-800 m:whitespace-normal m:text-[10px] m:leading-tight dark:text-slate-100">
                      {t.name}
                    </span>
                    <span className="block text-[10px] text-slate-400 m:hidden">
                      {LEVELS.find((l) => l.id === t.level)?.short}
                    </span>
                  </span>
                  {isNext && (
                    <span className="absolute -top-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-amber-400 px-1.5 text-[9px] font-bold text-amber-950">
                      다음 추천
                    </span>
                  )}
                  {done && (
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="rounded-full bg-teal-600 px-2 py-0.5 text-[10px] font-bold text-white shadow">
                        학습완료
                      </span>
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
