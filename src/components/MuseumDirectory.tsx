"use client";

import { useMemo, useState } from "react";
import {
  MUSEUM_PROVINCES,
  mapSearchUrl,
  museums,
  type MuseumProvince,
} from "@/data/museums";

export default function MuseumDirectory() {
  const [province, setProvince] = useState<MuseumProvince | "전체">("전체");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return museums.filter((m) => {
      const matchProvince = province === "전체" || m.province === province;
      const matchQuery =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.city.toLowerCase().includes(q) ||
        m.address.toLowerCase().includes(q) ||
        m.focus.toLowerCase().includes(q) ||
        m.programs.some(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.summary.toLowerCase().includes(q),
        );
      return matchProvince && matchQuery;
    });
  }, [province, query]);

  const byProvince = useMemo(() => {
    const groups: Partial<Record<MuseumProvince, typeof filtered>> = {};
    for (const m of filtered) {
      if (!groups[m.province]) groups[m.province] = [];
      groups[m.province]!.push(m);
    }
    return MUSEUM_PROVINCES.filter((p) => (groups[p]?.length ?? 0) > 0).map(
      (p) => ({ province: p, items: groups[p]! }),
    );
  }, [filtered]);

  const availableProvinces = useMemo(() => {
    const set = new Set(museums.map((m) => m.province));
    return MUSEUM_PROVINCES.filter((p) => set.has(p));
  }, []);

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-slate-200/80 bg-white/70 p-4 dark:border-slate-700 dark:bg-slate-900/50">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          전국 과학·자연사 박물관
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          시·도별로 나눠 보여 줍니다. 운영일·시간과 진행·예정 프로그램을 확인하고
          지도로 길을 찾아 보세요. 일정은 바뀔 수 있으니 방문 전 기관 안내를
          한 번 더 확인해 주세요.
        </p>
      </div>

      <p className="text-sm text-slate-500 dark:text-slate-400">
        {filtered.length}곳
        {province !== "전체" ? ` · ${province}` : ""}
      </p>

      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="박물관·도시·프로그램 검색"
        className="w-full rounded-2xl border border-slate-200 bg-white/90 py-3 pl-4 pr-4 text-sm shadow-sm outline-none ring-teal-500/30 transition placeholder:text-slate-400 focus:ring-2 dark:border-slate-700 dark:bg-slate-900/80"
      />

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setProvince("전체")}
          className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
            province === "전체"
              ? "bg-slate-800 text-white dark:bg-white dark:text-slate-900"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
          }`}
        >
          전체
        </button>
        {availableProvinces.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setProvince(p)}
            className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
              province === p
                ? "bg-teal-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      {byProvince.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-slate-300 px-4 py-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
          검색 결과가 없어요. 다른 시·도나 이름을 시도해 보세요.
        </p>
      ) : (
        <div className="space-y-8">
          {byProvince.map(({ province: p, items }) => (
            <section key={p} className="space-y-3">
              <h3 className="font-display text-base font-bold text-slate-800 dark:text-slate-100">
                {p}
                <span className="ml-2 text-sm font-medium text-slate-500 dark:text-slate-400">
                  {items.length}곳
                </span>
              </h3>
              <ul className="grid gap-4 sm:grid-cols-2">
                {items.map((m) => (
                  <li
                    key={m.id}
                    className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white/90 shadow-sm dark:border-slate-700 dark:bg-slate-900/70"
                  >
                    <div className="space-y-2 border-b border-amber-200/70 bg-gradient-to-r from-amber-50 to-orange-50 px-4 py-3 dark:border-amber-900/50 dark:from-amber-950/40 dark:to-orange-950/30">
                      {m.programs.map((prog) => (
                        <div
                          key={`${m.id}-${prog.title}`}
                          className="flex items-start gap-2"
                        >
                          <span
                            className={`mt-0.5 shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-bold tracking-wide ${
                              prog.status === "ongoing"
                                ? "bg-teal-600 text-white"
                                : "bg-amber-500 text-white"
                            }`}
                          >
                            {prog.status === "ongoing" ? "진행중" : "예정"}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-slate-900 dark:text-amber-50">
                              {prog.title}
                            </p>
                            <p className="text-[11px] text-slate-600 dark:text-slate-300">
                              {prog.period} · {prog.summary}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-1 flex-col p-4">
                      <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
                        {m.name}
                      </p>
                      <p className="mt-1 text-xs font-medium text-teal-700 dark:text-teal-300">
                        {m.city} · {m.focus}
                      </p>
                      <div className="mt-3 space-y-1.5 rounded-xl bg-slate-50 px-3 py-2.5 text-sm dark:bg-slate-800/70">
                        <p className="text-slate-700 dark:text-slate-200">
                          <span className="font-semibold text-slate-500 dark:text-slate-400">
                            운영일
                          </span>{" "}
                          {m.openDays}
                        </p>
                        <p className="text-slate-700 dark:text-slate-200">
                          <span className="font-semibold text-slate-500 dark:text-slate-400">
                            시간
                          </span>{" "}
                          {m.hours}
                        </p>
                      </div>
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
