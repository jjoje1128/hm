"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import AskTeacher from "@/components/AskTeacher";
import Quiz from "@/components/Quiz";
import { supabase } from "@/lib/supabase";
import type { ThingGallery, ThingImage } from "@/data/thing-images";
import type { Thing } from "@/data/things";
import { getLevelMeta } from "@/data/levels";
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
      photoHint: string;
    }
  | {
      kind: "quiz";
      photoIndex: number;
      photoHint: string;
    }
  | {
      kind: "related";
      photoIndex: number;
      photoHint: string;
    };

const STEP_LABELS = ["쉬운 설명", "원리 이해하기", "더 깊이 보기"] as const;
// 대학 항목은 사물 원리가 아니라 학문 소개라서 다른 제목을 씁니다.
const FIELD_LABELS = ["무엇을 배우나요", "핵심 개념과 방법", "어디로 이어지나요"] as const;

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
  const level = getLevelMeta(thing.level);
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
    const field = thing.level === "university";
    const list: Slide[] = [
      {
        kind: "caption",
        label: field ? "학문 소개" : "소개",
        title: thing.name,
        body: thing.summary,
        badge: `${thing.category} · ${level.label}`,
        photoIndex: 0,
        photoHint: `${thing.name}의 대표 모습`,
      },
      ...thing.steps.map((body, i) => ({
        kind: "caption" as const,
        label: field ? `${i + 1}/3` : `${i + 1}단계`,
        title: (field ? FIELD_LABELS : STEP_LABELS)[i],
        body,
        badge: thing.captions[i],
        photoIndex: i + 1,
        photoHint: thing.captions[i],
      })),
      {
        kind: "caption",
        label: field ? "현장" : "일상",
        title: field ? "실생활·산업 속 모습" : "일상 속 연결고리",
        body: thing.everydayLink,
        photoIndex: 4,
        photoHint: "일상에서 만나는 장면",
      },
    ];
    // 대학 학문 소개에는 퀴즈를 넣지 않습니다.
    if (thing.level !== "university" && thing.quiz?.length === 3) {
      list.push({
        kind: "quiz",
        photoIndex: 5,
        photoHint: "이해 확인을 돕는 장면",
      });
    }
    if (related.length > 0) {
      list.push({
        kind: "related",
        photoIndex: list.length,
        photoHint: "이어지는 탐험 주제",
      });
    }
    return list;
  }, [thing, related.length, level.label]);

  // 로그인했으면 읽은 주제로 기록 (RLS로 본인 것만 저장)
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) return;
      supabase
        ?.from("topic_views")
        .upsert({ slug: thing.slug, level: thing.level, viewed_at: new Date().toISOString() })
        .then(({ error }) => error && console.warn("topic_views", error.message));
    });
  }, [thing.slug, thing.level]);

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

  const slideLabel =
    slide.kind === "caption"
      ? slide.label
      : slide.kind === "quiz"
        ? "퀴즈"
        : "추천 주제";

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
          {level.short} · 슬라이드 {index + 1}/{total}
        </p>
      </div>

      <div
        className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-950"
        onTouchStart={(e) => setTouchX(e.changedTouches[0]?.clientX ?? null)}
        onTouchEnd={(e) => {
          if (touchX == null) return;
          const dx = (e.changedTouches[0]?.clientX ?? touchX) - touchX;
          if (Math.abs(dx) > 48) go(index + (dx < 0 ? 1 : -1));
          setTouchX(null);
        }}
      >
        <div className="relative aspect-[16/10] w-full bg-slate-100 dark:bg-slate-900 sm:aspect-[2/1]">
          {photo ? (
            <Image
              key={photo.src}
              src={photo.src}
              alt={photo.alt || slide.photoHint}
              fill
              priority={index === 0}
              unoptimized={isSvg}
              className="object-contain p-1 sm:p-2"
              sizes="(max-width: 768px) 100vw, 960px"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-slate-200 to-teal-100 dark:from-slate-800 dark:to-teal-950" />
          )}
        </div>

        <div className="space-y-3 border-t border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-slate-950 sm:px-5 sm:py-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-800 dark:bg-teal-950 dark:text-teal-200">
              {slideLabel}
            </span>
            {slide.kind === "caption" && slide.badge && (
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {slide.badge}
              </span>
            )}
            {photo && (
              <a
                href={photo.page}
                target="_blank"
                rel="noreferrer"
                className="ml-auto max-w-full truncate text-[11px] text-slate-400 hover:underline"
                title="사진 출처와 라이선스 보기"
              >
                사진: {photo.credit}
              </a>
            )}
          </div>

          {slide.kind === "caption" && (
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                {slide.title}
              </h2>
              <p className="mt-3 text-[15px] leading-7 text-slate-700 dark:text-slate-200 sm:text-base">
                {slide.body}
              </p>
            </div>
          )}

          {slide.kind === "quiz" && thing.quiz && (
            <Quiz questions={thing.quiz} thingSlug={thing.slug} />
          )}

          {slide.kind === "related" && (
            <div className="space-y-4">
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
                        className="flex gap-3 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 transition hover:border-teal-400 dark:border-slate-700 dark:bg-slate-900"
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
          )}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-3 py-3 dark:border-slate-800 dark:bg-slate-900/80 sm:px-4">
          <button
            type="button"
            onClick={() => go(index - 1)}
            className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-100 disabled:opacity-30 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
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
                    ? "w-6 bg-teal-500"
                    : "w-2.5 bg-slate-300 hover:bg-slate-400 dark:bg-slate-600"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => go(index + 1)}
            className="rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-500 disabled:opacity-30"
            disabled={index === total - 1}
          >
            {index === total - 1 ? "끝" : "다음"}
          </button>
        </div>
      </div>

      <p className="text-center text-xs text-slate-500 dark:text-slate-400">
        좌우 화살표·스와이프로 넘길 수 있어요.
      </p>

      <AskTeacher slug={thing.slug} name={thing.name} />
    </div>
  );
}
