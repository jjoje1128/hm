"use client";

import { useMemo, useState } from "react";
import {
  MUSEUM_REGIONS,
  mapSearchUrl,
  museums,
  type MuseumRegion,
} from "@/data/museums";

export default function MuseumDirectory() {
  const [region, setRegion] = useState<MuseumRegion | "전체">("전체");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return museums.filter((m) => {
      const matchRegion = region === "전체" || m.region === region;
      const matchQuery =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.city.toLowerCase().includes(q) ||
        m.address.toLowerCase().includes(q) ||
        m.focus.toLowerCase().includes(q);
      return matchRegion && matchQuery;
    });
  }, [region, query]);

  const byRegion = useMemo(() => {
    const groups: Partial<Record<MuseumRegion, typeof filtered>> = {};
    for (const m of filtered) {
      if (!groups[m.region]) groups[m.region] = [];
      groups[m.region]!.push(m);
    }
    return MUSEUM_REGIONS.filter((r) => (groups[r]?.length ?? 0) > 0).map(
      (r) => ({ region: r, items: groups[r]! }),
    );
  }, [filtered]);

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-slate-200/80 bg-white/70 p-4 dark:border-slate-700 dark:bg-slate-900/50">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          전국 과학·자연사 박물관
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          지역을 고르거나 이름으로 찾아 보세요. 주소로 지도 앱을 열 수 있습니다.
          관람 시간과 휴관일은 각 기관 홈페이지에서 확인해 주세요.
        </p>
      </div>

      <p className="text-sm text-slate-500 dark:text-slate-400">
        {filtered.length}곳
        {region !== "전체" ? ` · ${region}` : ""}
      </p>

      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="박물관 이름·도시·키워드 검색"
        className="w-full rounded-2xl border border-slate-200 bg-white/90 py-3 pl-4 pr-4 text-sm shadow-sm outline-none ring-teal-500/30 transition placeholder:text-slate-400 focus:ring-2 dark:border-slate-700 dark:bg-slate-900/80"
      />

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setRegion("전체")}
          className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
            region === "전체"
              ? "bg-slate-800 text-white dark:bg-white dark:text-slate-900"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
          }`}
        >
          전체
        </button>
        {MUSEUM_REGIONS.map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRegion(r)}
            className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
              region === r
                ? "bg-teal-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      {byRegion.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-slate-300 px-4 py-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
          검색 결과가 없어요. 다른 지역이나 이름을 시도해 보세요.
        </p>
      ) : (
        <div className="space-y-8">
          {byRegion.map(({ region: r, items }) => (
            <section key={r} className="space-y-3">
              <h3 className="font-display text-base font-bold text-slate-800 dark:text-slate-100">
                {r}
              </h3>
              <ul className="grid gap-3 sm:grid-cols-2">
                {items.map((m) => (
                  <li
                    key={m.id}
                    className="rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900/70"
                  >
                    <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {m.name}
                    </p>
                    <p className="mt-1 text-xs font-medium text-teal-700 dark:text-teal-300">
                      {m.city} · {m.focus}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {m.address}
                    </p>
                    {m.phone && (
                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                        {m.phone}
                      </p>
                    )}
                    <div className="mt-4 flex flex-wrap gap-2">
                      <a
                        href={mapSearchUrl(m)}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-xl bg-teal-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-500"
                      >
                        지도에서 보기
                      </a>
                      {m.website && (
                        <a
                          href={m.website}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200"
                        >
                          홈페이지
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
