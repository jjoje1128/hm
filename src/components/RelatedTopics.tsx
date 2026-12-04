import Image from "next/image";
import Link from "next/link";
import { getRelated } from "@/data/relations";
import { getThingImage } from "@/data/thing-images";
import { getThingBySlug } from "@/data/things";

export default function RelatedTopics({ slug }: { slug: string }) {
  const related = getRelated(slug, 6)
    .map((r) => {
      const thing = getThingBySlug(r.slug);
      if (!thing) return null;
      return { ...r, thing };
    })
    .filter(Boolean) as Array<{
    slug: string;
    reason: string;
    thing: NonNullable<ReturnType<typeof getThingBySlug>>;
  }>;

  if (related.length === 0) return null;

  return (
    <section className="space-y-4" aria-labelledby="related-heading">
      <div>
        <h2
          id="related-heading"
          className="text-xl font-bold text-slate-800 dark:text-slate-100"
        >
          추천 주제
        </h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          이 원리와 연결되는 주제를 이어서 보면 이해가 더 잘 붙어요.
        </p>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2">
        {related.map(({ slug: s, reason, thing }) => {
          const image = getThingImage(s);
          const isSvg = image?.src.toLowerCase().endsWith(".svg");
          return (
            <li key={s}>
              <Link
                href={`/things/${s}`}
                className="flex gap-3 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/80 transition hover:border-teal-300 dark:border-slate-700 dark:bg-slate-900/70 dark:hover:border-teal-600"
              >
                <div className="relative h-24 w-28 shrink-0 bg-slate-100 dark:bg-slate-800">
                  {image && (
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      unoptimized={isSvg}
                      className="object-cover"
                      sizes="112px"
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1 py-3 pr-3">
                  <p className="text-xs font-medium text-teal-700 dark:text-teal-300">
                    {thing.category}
                  </p>
                  <p className="font-display font-bold text-slate-900 dark:text-white">
                    {thing.name}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {reason}
                  </p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
