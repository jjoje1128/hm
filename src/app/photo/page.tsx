"use client";

import Link from "next/link";
import { useState } from "react";
import { LEVELS } from "@/data/levels";
import { getThingBySlug } from "@/data/things";

type Result = { name: string; principle: string; related: string[] };

// 휴대폰 사진은 커서, 긴 변 1024px JPEG로 줄여서 보냅니다.
async function shrink(file: File): Promise<string> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, 1024 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * scale);
  c.height = Math.round(bmp.height * scale);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", 0.85);
}

export default function PhotoAskPage() {
  const [image, setImage] = useState("");
  const [level, setLevel] = useState("middle");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");

  async function ask() {
    setBusy(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("/api/photo", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ image, level }),
      });
      const data = await res.json();
      if (!res.ok) setError(data.error ?? "다시 시도해 주세요.");
      else setResult(data);
    } catch {
      setError("인터넷 연결을 확인해 주세요.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div>
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">📷 사진으로 물어보기</h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          주변 물건을 찍어 올리면 AI 선생님이 무엇인지, 어떤 원리로 작동하는지 알려 주고 관련 주제를 이어 줘요.
        </p>
      </div>

      <div className="space-y-4 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-950">
        <label className="block cursor-pointer rounded-2xl border-2 border-dashed border-slate-300 p-4 text-center text-sm text-slate-500 hover:border-teal-400 dark:border-slate-600">
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={image} alt="올린 사진" className="mx-auto max-h-72 rounded-xl" />
          ) : (
            <span>여기를 눌러 사진을 찍거나 골라 주세요</span>
          )}
          <input
            type="file"
            accept="image/*"
            capture="environment"
            className="sr-only"
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              setResult(null);
              setError("");
              try {
                setImage(await shrink(f));
              } catch {
                setError("이 사진은 열 수 없어요. JPG나 PNG로 다시 골라 주세요.");
              }
            }}
          />
        </label>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-slate-600 dark:text-slate-300">설명 수준</span>
          {LEVELS.filter((l) => l.id !== "university").map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => setLevel(l.id)}
              className={`rounded-full px-3 py-1 text-sm font-medium ${
                level === l.id ? "bg-teal-600 text-white" : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              {l.short}
            </button>
          ))}
        </div>

        <button
          type="button"
          disabled={!image || busy}
          onClick={ask}
          className="w-full rounded-xl bg-teal-600 py-2.5 font-semibold text-white transition hover:bg-teal-500 disabled:opacity-40"
        >
          {busy ? "AI 선생님이 사진을 보는 중… (최대 30초)" : "원리 물어보기"}
        </button>
        {error && <p className="text-sm text-red-600">{error}</p>}
      </div>

      {result && (
        <div className="space-y-4 rounded-3xl border border-teal-200 bg-teal-50/70 p-5 dark:border-teal-800 dark:bg-teal-950/40">
          <h2 className="font-display text-xl font-bold text-teal-900 dark:text-teal-100">{result.name || "사진 속 물건"}</h2>
          <p className="whitespace-pre-wrap leading-7 text-slate-700 dark:text-slate-200">{result.principle}</p>
          {result.related.length > 0 && (
            <div>
              <p className="mb-2 text-sm font-semibold text-slate-600 dark:text-slate-300">이어서 탐험해 보세요</p>
              <div className="flex flex-wrap gap-2">
                {result.related.map((s) => (
                  <Link
                    key={s}
                    href={`/things/${s}`}
                    className="rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-teal-700 shadow-sm hover:bg-teal-100 dark:bg-slate-900 dark:text-teal-300"
                  >
                    {getThingBySlug(s)?.name ?? s} →
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
      <p className="text-xs text-slate-400">올린 사진은 답을 만드는 데만 쓰고 저장하지 않아요.</p>
    </div>
  );
}
