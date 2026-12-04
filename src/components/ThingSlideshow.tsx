"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import PrincipleFigure from "@/components/PrincipleFigure";
import Quiz from "@/components/Quiz";
import type { ThingGallery, ThingImage } from "@/data/thing-images";
import type { Thing } from "@/data/things";
import { getRelated } from "@/data/relations";
import { getThingImage } from "@/data/thing-images";
import { getThingBySlug } from "@/data/things";

type Slide =
  | {
      kind: "caption";
      label: string;
      title: string;
      body: string;
      badge?: string;
      photoIndex: number;
    }
  | { kind: "figure"; photoIndex: number }
  | { kind: "quiz"; photoIndex: number }
  | { kind: "related"; photoIndex: number };

const STEP_LABELS = ["쉬운 설명", "원리 이해하기", "더 깊이 보기"] as const;

function pickPhoto(
  gallery: ThingGallery | undefined,
  fallback: ThingImage | undefined,
  photoIndex: number,
): ThingImage | undefined {
  const list = gallery?.slides?.length
    ? gallery.slides
    : fallback
      ? [fallback]
      : gallery?.cover
        ? [gallery.cover]
        : [];
  if (list.length === 0) return undefined;
  return list[photoIndex % list.length];
}

export default function ThingSlideshow({
  thing,
  gallery,
}: {
  thing: Thing;
  gallery?: ThingGallery;
}) {
  const related = useMemo(() => {
    return getRelated(thing.slug, 4)
      .map((r) => {
        const t = getThingBySlug(r.slug);
        if (!t) return null;
        return { ...r, thing: t, image: getThingImage(r.slug) };
      })
      .filter(Boolean) as Array<{
      slug: string;
      reason: string;
      thing: Thing;
      image?: ThingImage;
    }>;
  }, [thing.slug]);

  const slides: Slide[] = useMemo(() => {
    const list: Slide[] = [
      {
        kind: "caption",
        label: "소개",
        title: thing.name,
        body: thing.summary,
        badge: thing.category,
        photoIndex: 0,
      },
      ...thing.steps.map((body, i) => ({
        kind: "caption" as const,
        label: `${i + 1}단계`,
        title: STEP_LABELS[i],
        body,
        badge: thing.captions[i],
        photoIndex: i + 1,
      })),
      {
        kind: "caption",
        label: "일상",
        title: "일상 속 연결고리",
        body: thing.everydayLink,
        photoIndex: 4,
      },
      { kind: "figure", photoIndex: 5 },
      { kind: "quiz", photoIndex: 6 },
    ];
    if (related.length > 0) list.push({ kind: "related", photoIndex: 7 });
    return list;
  }, [thing, related.length]);

  const [index, setIndex] = useState(0);
  const total = slides.length;
  const slide = slides[index];
  const cover = gallery?.cover;
  const photo = pickPhoto(gallery, cover, slide.photoIndex);

  const go = useCallback(
    (next: number) => {
      setIndex(((next % total) + total) % total);
    },
    [total],
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        go(index + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(index - 1);
      } else if (e.key === "Home") {
        go(0);
      } else if (e.key === "End") {
        go(total - 1);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, index, total]);

  const [touchX, setTouchX] = useState<number | null>(null);
  const isSvg = photo?.src.toLowerCase().endsWith(".svg") ?? false;
  const isContentHeavy =
    slide.kind === "figure" || slide.kind === "quiz" || slide.kind === "related";

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <Link
          href="/"
          className="text-sm font-medium text-teal-700 hover:underline dark:text-teal-300"
        >
          ← 목록으로
        </Link>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          슬라이드 {index + 1} / {total}
          {gallery?.slides && gallery.slides.length > 1
            ? ` · 사진 ${gallery.slides.length}장`
            : ""}
        </p>
      </div>

      <div
        className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-slate-900 shadow-lg dark:border-slate-700"
        onTouchStart={(e) => setTouchX(e.changedTouches[0]?.clientX ?? null)}
        onTouchEnd={(e) => {
          if (touchX == null) return;
          const dx = (e.changedTouches[0]?.clientX ?? touchX) - touchX;
          if (Math.abs(dx) > 48) go(index + (dx < 0 ? 1 : -1));
          setTouchX(null);
        }}
      >
        <div
          className={`relative w-full ${isContentHeavy ? "min-h-[70vh]" : "aspect-[4/5] sm:aspect-[16/10] sm:min-h-[420px]"}`}
        >
          {photo ? (
            <Image
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              fill
              priority={index === 0}
              unoptimized={isSvg}
              className={`object-cover transition duration-500 ${isContentHeavy ? "opacity-35 blur-[1px]" : "opacity-100"}`}
              sizes="(max-width: 768px) 100vw, 960px"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-slate-700 to-teal-900" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />

          <div className="absolute left-4 right-4 top-4 z-10 flex items-start justify-between gap-3">
            <span className="rounded-full bg-black/45 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
              {slide.kind === "caption"
                ? slide.label
                : slide.kind === "figure"
                  ? "원리 도해"
                  : slide.kind === "quiz"
                    ? "퀴즈"
                    : "추천 주제"}
            </span>
            {photo && (
              <span className="max-w-[50%] truncate rounded-full bg-black/35 px-3 py-1 text-[10px] text-white/80 backdrop-blur">
                {photo.credit}
              </span>
            )}
          </div>

          {slide.kind === "caption" && (
            <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-6">
              <div className="rounded-2xl bg-black/55 p-4 text-white shadow-xl backdrop-blur-md sm:p-5">
                {slide.badge && (
                  <p className="mb-2 text-xs font-medium text-teal-200">
                    {slide.badge}
                  </p>
                )}
                <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  {slide.title}
                </h2>
                <p className="mt-3 max-h-[40vh] overflow-y-auto text-[15px] leading-7 text-white/95 sm:text-base">
                  {slide.body}
                </p>
              </div>
            </div>
          )}

          {slide.kind === "figure" && (
            <div className="absolute inset-0 z-10 overflow-y-auto p-4 pt-14 sm:p-6 sm:pt-16">
              <div className="mx-auto max-w-3xl rounded-2xl bg-white/95 p-4 shadow-xl dark:bg-slate-950/95 sm:p-5">
                <h2 className="mb-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                  원리 도해
                </h2>
                <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">
                  번호는 앞 슬라이드의 1·2·3단계와 같아요.
                </p>
                <PrincipleFigure thing={thing} />
              </div>
            </div>
          )}

          {slide.kind === "quiz" && (
            <div className="absolute inset-0 z-10 overflow-y-auto p-4 pt-14 sm:p-6 sm:pt-16">
              <div className="mx-auto max-w-3xl rounded-2xl bg-white/95 p-4 shadow-xl dark:bg-slate-950/95 sm:p-5">
                <Quiz questions={thing.quiz} thingSlug={thing.slug} />
              </div>
            </div>
          )}

          {slide.kind === "related" && (
            <div className="absolute inset-0 z-10 overflow-y-auto p-4 pt-14 sm:p-6 sm:pt-16">
              <div className="mx-auto max-w-3xl space-y-4 rounded-2xl bg-white/95 p-4 shadow-xl dark:bg-slate-950/95 sm:p-5">
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    추천 주제
                  </h2>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    이 원리와 이어지는 주제로 계속 탐험해 보세요.
                  </p>
                </div>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {related.map((r) => {
                    const img = r.image;
                    const svg = img?.src.toLowerCase().endsWith(".svg");
                    return (
                      <li key={r.slug}>
                        <Link
                          href={`/things/${r.slug}`}
                          className="flex gap-3 overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-teal-400 dark:border-slate-700 dark:bg-slate-900"
                        >
                          <div className="relative h-20 w-24 shrink-0 bg-slate-100 dark:bg-slate-800">
                            {img && (
                              <Image
                                src={img.src}
                                alt={img.alt}
                                fill
                                unoptimized={svg}
                                className="object-cover"
                                sizes="96px"
                              />
                            )}
                          </div>
                          <div className="min-w-0 py-2 pr-2">
                            <p className="font-display font-bold text-slate-900 dark:text-white">
                              {r.thing.name}
                            </p>
                            <p className="mt-1 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">
                              {r.reason}
                            </p>
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-slate-950/95 px-3 py-3 sm:px-4">
          <button
            type="button"
            onClick={() => go(index - 1)}
            className="rounded-xl bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20 disabled:opacity-30"
            disabled={index === 0}
          >
            이전
          </button>

          <div className="flex max-w-[50%] flex-wrap items-center justify-center gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`${i + 1}번째 슬라이드`}
                onClick={() => setIndex(i)}
                className={`h-2.5 rounded-full transition ${
                  i === index
                    ? "w-6 bg-teal-400"
                    : "w-2.5 bg-white/30 hover:bg-white/50"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => go(index + 1)}
            className="rounded-xl bg-teal-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-400 disabled:opacity-30"
            disabled={index === total - 1}
          >
            {index === total - 1 ? "끝" : "다음"}
          </button>
        </div>
      </div>

      <p className="text-center text-xs text-slate-500 dark:text-slate-400">
        좌우 화살표 키 · 스와이프로도 넘길 수 있어요. 슬라이드마다 다른 사진을
        보여 줍니다.
      </p>
    </div>
  );
}
