import { notFound } from "next/navigation";
import ThingSlideshow from "@/components/ThingSlideshow";
import { getThingGallery } from "@/data/thing-images";
import { getAllSlugs, getThingBySlug } from "@/data/things";

// 266개 주제는 빌드 때 모두 미리 만들어 두므로, 주제별로 막히는(blocking) 라우트여도 충분히 빠릅니다.
export const instant = false;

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
  const gallery = getThingGallery(thing.slug);

  return <ThingSlideshow thing={thing} gallery={gallery} />;
}
