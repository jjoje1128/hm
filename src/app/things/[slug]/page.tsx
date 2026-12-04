import Link from "next/link";
import { notFound } from "next/navigation";
import PrincipleFigure from "@/components/PrincipleFigure";
import Quiz from "@/components/Quiz";
import RelatedTopics from "@/components/RelatedTopics";
import StepGuide from "@/components/StepGuide";
import ThingPhoto from "@/components/ThingPhoto";
import { getThingImage } from "@/data/thing-images";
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
  const image = getThingImage(thing.slug);

  return (
    <article className="space-y-10">
      <div className="space-y-3">
        <Link
          href="/"
          className="inline-flex text-sm font-medium text-teal-700 hover:underline dark:text-teal-300"
        >
          ← 목록으로
        </Link>
        <div className="space-y-2">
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

      {image && (
        <section className="space-y-3" aria-labelledby="photo-heading">
          <h2
            id="photo-heading"
            className="text-xl font-bold text-slate-800 dark:text-slate-100"
          >
            실제 모습
          </h2>
          <ThingPhoto image={image} priority />
        </section>
      )}

      <section className="space-y-3" aria-labelledby="steps-heading">
        <h2
          id="steps-heading"
          className="text-xl font-bold text-slate-800 dark:text-slate-100"
        >
          단계별 설명
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          위에서 아래로, 쉬운 말 → 원리 → 조금 더 깊게 이어집니다.
        </p>
        <StepGuide steps={thing.steps} />
      </section>

      <section className="space-y-3" aria-labelledby="figure-heading">
        <h2
          id="figure-heading"
          className="text-xl font-bold text-slate-800 dark:text-slate-100"
        >
          원리 도해
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          아래 번호(1·2·3)는 바로 위 설명의 단계와 맞춰 두었어요. 그림을 가리키며
          다시 읽어 보세요.
        </p>
        <PrincipleFigure thing={thing} />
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

      <RelatedTopics slug={thing.slug} />

      <Quiz questions={thing.quiz} thingSlug={thing.slug} />
    </article>
  );
}
