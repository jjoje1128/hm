"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import MuseumDirectory from "@/components/MuseumDirectory";
import TechTree from "@/components/TechTree";
import { useReadSlugs } from "@/lib/useReadSlugs";
import { LEVELS, type Level } from "@/data/levels";
import { museums } from "@/data/museums";
import { TECH_TREES } from "@/data/tech-trees";
import { getThingImage } from "@/data/thing-images";
import { CATEGORIES, type Thing } from "@/data/things";

type SidebarTab = Level | "museums" | "tree";

export default function ThingExplorer({ things }: { things: Thing[] }) {
  const [tab, setTab] = useState<SidebarTab>("elementary");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("전체");
  const { read } = useReadSlugs();

  const level = tab === "museums" || tab === "tree" ? null : tab;

  const categoryOptions = useMemo(() => {
    if (!level) return [] as string[];
    if (level === "university") {
      return [
        ...new Set(
          things.filter((t) => t.level === "university").map((t) => t.category),
        ),
      ].sort((a, b) => a.localeCompare(b, "ko"));
    }
    return CATEGORIES.filter((c) =>
      things.some((t) => t.level === level && t.category === c),
    );
  }, [things, level]);

  const filtered = useMemo(() => {
    if (!level) return [];
    const q = query.trim().toLowerCase();
    return things.filter((t) => {
      const matchLevel = t.level === level;
      const matchCat = category === "전체" || t.category === category;
      const matchQuery =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q);
      return matchLevel && matchCat && matchQuery;
    });
  }, [things, level, query, category]);

  const counts = useMemo(() => {
    const map = Object.fromEntries(LEVELS.map((l) => [l.id, 0])) as Record<
      Level,
      number
    >;
    for (const t of things) map[t.level] += 1;
    return map;
  }, [things]);

  const active = level ? LEVELS.find((l) => l.id === level)! : null;

  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-start m:flex-row-reverse m:items-start m:gap-2">
      <aside className="lg:sticky lg:top-20 lg:w-52 lg:shrink-0 m:sticky m:top-16 m:z-10 m:w-14 m:shrink-0">
        <p className="mb-2 text-xs font-semibold tracking-wide text-slate-500 m:hidden dark:text-slate-400">
          탐험 메뉴
        </p>
        <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0 m:flex-col m:gap-1.5 m:overflow-visible m:pb-0">
          {LEVELS.map((l) => {
            const selected = tab === l.id;
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => {
                  setTab(l.id);
                  setCategory("전체");
                  setQuery("");
                }}
                className={`min-w-[7.5rem] rounded-2xl border px-3 py-3 text-left transition lg:min-w-0 m:min-w-0 m:px-1 m:py-2.5 m:text-center ${
                  selected
                    ? "border-teal-500 bg-teal-50 shadow-sm dark:border-teal-400 dark:bg-teal-950/50"
                    : "border-slate-200 bg-white/80 hover:border-teal-300 dark:border-slate-700 dark:bg-slate-900/70"
                }`}
              >
                <span
                  className={`block font-display text-base font-bold m:text-xs ${
                    selected
                      ? "text-teal-800 dark:text-teal-200"
                      : "text-slate-800 dark:text-slate-100"
                  }`}
                >
                  <span className="m:hidden">{l.label}</span>
                  <span className="hidden m:inline">{l.short}</span>
                </span>
                <span className="mt-1 block text-xs m:hidden text-slate-500 dark:text-slate-400">
                  {counts[l.id]}개 주제
                </span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setTab("tree");
              setQuery("");
            }}
            className={`min-w-[7.5rem] rounded-2xl border px-3 py-3 text-left transition lg:min-w-0 m:min-w-0 m:px-1 m:py-2.5 m:text-center ${
              tab === "tree"
                ? "border-violet-500 bg-violet-50 shadow-sm dark:border-violet-400 dark:bg-violet-950/40"
                : "border-slate-200 bg-white/80 hover:border-violet-300 dark:border-slate-700 dark:bg-slate-900/70"
            }`}
          >
            <span
              className={`block font-display text-base font-bold m:text-xs ${
                tab === "tree"
                  ? "text-violet-900 dark:text-violet-200"
                  : "text-slate-800 dark:text-slate-100"
              }`}
            >
              <span className="m:hidden">원리 지도</span>
              <span className="hidden m:inline">지도</span>
            </span>
            <span className="mt-1 block text-xs text-slate-500 m:hidden dark:text-slate-400">
              학습 경로 {TECH_TREES.length}개
            </span>
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("museums");
              setQuery("");
            }}
            className={`min-w-[7.5rem] rounded-2xl border px-3 py-3 text-left transition lg:min-w-0 m:min-w-0 m:px-1 m:py-2.5 m:text-center ${
              tab === "museums"
                ? "border-amber-500 bg-amber-50 shadow-sm dark:border-amber-400 dark:bg-amber-950/40"
                : "border-slate-200 bg-white/80 hover:border-amber-300 dark:border-slate-700 dark:bg-slate-900/70"
            }`}
          >
            <span
              className={`block font-display text-base font-bold m:text-xs ${
                tab === "museums"
                  ? "text-amber-900 dark:text-amber-200"
                  : "text-slate-800 dark:text-slate-100"
              }`}
            >
              <span className="m:hidden">전국 박물관</span>
              <span className="hidden m:inline">박물관</span>
            </span>
            <span className="mt-1 block text-xs m:hidden text-slate-500 dark:text-slate-400">
              {museums.length}곳 위치
            </span>
          </button>
        </div>
      </aside>

      <div className="min-w-0 flex-1 space-y-5">
        {tab === "museums" ? (
          <MuseumDirectory />
        ) : tab === "tree" ? (
          <TechTree things={things} />
        ) : (
          <>
            <div className="rounded-2xl border border-slate-200/80 bg-white/70 p-4 dark:border-slate-700 dark:bg-slate-900/50">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {active!.label}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 m:text-xs dark:text-slate-300">
                {active!.description}
              </p>
            </div>

            <div className="flex flex-wrap items-end justify-between gap-3">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                주제 {filtered.length}개
                {category !== "전체" ? ` · ${category}` : ""}
              </p>
            </div>

            <div className="relative">
              <label htmlFor="thing-search" className="sr-only">
                주제 검색
              </label>
              <input
                id="thing-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`${active!.short} 과정에서 궁금한 주제를 검색해 보세요`}
                className="w-full rounded-2xl border border-slate-200 bg-white/90 py-3 pl-4 pr-4 text-sm shadow-sm outline-none ring-teal-500/30 transition placeholder:text-slate-400 focus:ring-2 dark:border-slate-700 dark:bg-slate-900/80 dark:placeholder:text-slate-500"
              />
            </div>

            <div className="flex flex-wrap gap-2 m:gap-1.5">
              <button
                type="button"
                onClick={() => setCategory("전체")}
                className={`rounded-full px-3 py-1.5 text-sm font-medium transition m:px-2.5 m:py-1 m:text-xs ${
                  category === "전체"
                    ? "bg-slate-800 text-white dark:bg-white dark:text-slate-900"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                }`}
              >
                전체
              </button>
              {categoryOptions.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  className={`rounded-full px-3 py-1.5 text-sm font-medium transition m:px-2.5 m:py-1 m:text-xs ${
                    category === c
                      ? "bg-teal-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            {filtered.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-slate-300 bg-white/50 px-4 py-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-400">
                검색 결과가 없어요. 다른 난이도·이름·학과를 시도해 보세요.
              </p>
            ) : (
              <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 m:grid-cols-3 m:gap-2">
                {filtered.map((t) => {
                  const image = getThingImage(t.slug);
                  const isSvg = image?.src.toLowerCase().endsWith(".svg");
                  const done = read.has(t.slug);
                  return (
                    <li key={t.slug} className="relative">
                      {done && (
                        <span className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
                          <span className="rounded-full bg-teal-600 px-3 py-1 text-sm font-bold text-white shadow-md m:px-2 m:text-[10px]">
                            학습완료
                          </span>
                        </span>
                      )}
                      <Link
                        href={`/things/${t.slug}`}
                        className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white/80 shadow-sm transition m:rounded-xl hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md dark:border-slate-700 dark:bg-slate-900/70 dark:hover:border-teal-600 ${done ? "opacity-40" : ""}`}
                      >
                        <div className="relative aspect-[16/10] w-full m:aspect-square bg-slate-100 dark:bg-slate-800">
                          {image ? (
                            <Image
                              src={image.src}
                              alt={image.alt}
                              fill
                              unoptimized={isSvg}
                              className="object-cover transition duration-300 group-hover:scale-[1.02]"
                              sizes="(max-width: 640px) 50vw, (max-width: 1280px) 50vw, 33vw"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center text-sm text-slate-400">
                              {t.name}
                            </div>
                          )}
                        </div>
                        <div className="flex flex-1 flex-col p-5 m:p-1.5">
                          <div className="mb-2 flex flex-wrap gap-1.5 m:hidden">
                            <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-medium text-sky-800 dark:bg-sky-950 dark:text-sky-200">
                              {t.category}
                            </span>
                            <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-medium text-teal-800 dark:bg-teal-950 dark:text-teal-200">
                              {LEVELS.find((l) => l.id === t.level)?.short}
                            </span>
                          </div>
                          <h3 className="font-display text-lg font-bold m:text-center m:text-[11px] m:leading-tight text-slate-900 group-hover:text-teal-700 dark:text-white dark:group-hover:text-teal-300">
                            {t.name}
                          </h3>
                          <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 m:hidden dark:text-slate-300">
                            {t.summary}
                          </p>
                          <span className="mt-4 text-sm font-semibold text-teal-600 m:hidden dark:text-teal-400">
                            원리 살펴보기 →
                          </span>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </>
        )}
      </div>
    </div>
  );
}
