"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { getThingImage } from "@/data/thing-images";
import { CATEGORIES, type Category, type Thing } from "@/data/things";

export default function ThingExplorer({ things }: { things: Thing[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "전체">("전체");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return things.filter((t) => {
      const matchCat = category === "전체" || t.category === category;
      const matchQuery =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [things, query, category]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          주제 {filtered.length}개
          {category !== "전체" ? ` · ${category}` : ""}
        </p>
      </div>

      <div className="relative">
        <label htmlFor="thing-search" className="sr-only">
          사물 검색
        </label>
        <input
          id="thing-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="궁금한 주제 이름을 검색해 보세요"
          className="w-full rounded-2xl border border-slate-200 bg-white/90 py-3 pl-4 pr-4 text-sm shadow-sm outline-none ring-teal-500/30 transition placeholder:text-slate-400 focus:ring-2 dark:border-slate-700 dark:bg-slate-900/80 dark:placeholder:text-slate-500"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setCategory("전체")}
          className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
            category === "전체"
              ? "bg-slate-800 text-white dark:bg-white dark:text-slate-900"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
          }`}
        >
          전체
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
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
          검색 결과가 없어요. 다른 이름이나 카테고리를 시도해 보세요.
        </p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((t) => {
            const image = getThingImage(t.slug);
            const isSvg = image?.src.toLowerCase().endsWith(".svg");
            return (
              <li key={t.slug}>
                <Link
                  href={`/things/${t.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white/80 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md dark:border-slate-700 dark:bg-slate-900/70 dark:hover:border-teal-600"
                >
                  <div className="relative aspect-[16/10] w-full bg-slate-100 dark:bg-slate-800">
                    {image ? (
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        unoptimized={isSvg}
                        className="object-cover transition duration-300 group-hover:scale-[1.02]"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-slate-400">
                        {t.name}
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <span className="mb-2 w-fit rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-medium text-sky-800 dark:bg-sky-950 dark:text-sky-200">
                      {t.category}
                    </span>
                    <h2 className="font-display text-lg font-bold text-slate-900 group-hover:text-teal-700 dark:text-white dark:group-hover:text-teal-300">
                      {t.name}
                    </h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {t.summary}
                    </p>
                    <span className="mt-4 text-sm font-semibold text-teal-600 dark:text-teal-400">
                      원리 살펴보기 →
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
