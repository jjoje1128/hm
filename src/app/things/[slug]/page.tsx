import Link from "next/link";
import { notFound } from "next/navigation";
import ThingAnimation from "@/components/animations/ThingAnimation";
import Quiz from "@/components/Quiz";
import StepAccordion from "@/components/StepAccordion";
import { getAllSlugs, getThingBySlug } from "@/data/things";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const thing = getThingBySlug(slug);
  if (!thing) return { title: "사물을 찾을 수 없어요" };
  return {
    title: thing.name,
    description: thing.summary,
  };
}

export default async function ThingDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const thing = getThingBySlug(slug);
  if (!thing) notFound();

  return (
    <article className="space-y-10">
      <div className="space-y-3">
        <Link
          href="/"
          className="inline-flex text-sm font-medium text-teal-700 hover:underline dark:text-teal-300"
        >
          ← 목록으로
        </Link>
        <div className="flex flex-wrap items-start gap-3">
          <span className="text-4xl" aria-hidden>
            {thing.emoji}
          </span>
          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
                {thing.name}
              </h1>
              <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-medium text-sky-800 dark:bg-sky-950 dark:text-sky-200">
                {thing.category}
              </span>
            </div>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {thing.summary}
            </p>
          </div>
        </div>
      </div>

      <section className="space-y-3" aria-labelledby="anim-heading">
        <h2
          id="anim-heading"
          className="text-xl font-bold text-slate-800 dark:text-slate-100"
        >
          원리 애니메이션
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          슬라이더나 버튼을 조작하면 움직임이 바뀝니다.
        </p>
        <ThingAnimation slug={thing.slug} />
      </section>

      <section className="space-y-3" aria-labelledby="steps-heading">
        <h2
          id="steps-heading"
          className="text-xl font-bold text-slate-800 dark:text-slate-100"
        >
          단계별 설명
        </h2>
        <StepAccordion steps={thing.steps} />
      </section>

      <section
        className="rounded-2xl border border-dashed border-teal-300/70 bg-teal-50/60 p-5 dark:border-teal-700 dark:bg-teal-950/40"
        aria-labelledby="link-heading"
      >
        <h2
          id="link-heading"
          className="mb-2 text-sm font-semibold text-teal-800 dark:text-teal-200"
        >
          일상 속 연결고리
        </h2>
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {thing.everydayLink}
        </p>
      </section>

      <section className="space-y-3 rounded-2xl border border-slate-200/80 bg-white/60 p-5 dark:border-slate-700 dark:bg-slate-900/50">
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">
          즐겨찾기 · AI 선생님
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          즐겨찾기와 AI 질문은 2·3단계에서 로그인과 함께 연결됩니다.
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled
            className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-400 dark:border-slate-700"
          >
            ♥ 즐겨찾기 (로그인 필요)
          </button>
          <div className="w-full rounded-xl border border-dashed border-slate-300 p-4 text-sm text-slate-400 dark:border-slate-600">
            AI 선생님 질문창은 3단계에서 열립니다.
          </div>
        </div>
      </section>

      <Quiz questions={thing.quiz} thingSlug={thing.slug} />
    </article>
  );
}
