import { notFound } from "next/navigation";
import ThingSlideshow from "@/components/ThingSlideshow";
import { getThingGallery } from "@/data/thing-images";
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
  const gallery = getThingGallery(thing.slug);

  return <ThingSlideshow thing={thing} gallery={gallery} />;
}
