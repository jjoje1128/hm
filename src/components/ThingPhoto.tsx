import Image from "next/image";
import type { ThingImage } from "@/data/thing-images";

export default function ThingPhoto({
  image,
  priority = false,
}: {
  image: ThingImage;
  priority?: boolean;
}) {
  const isSvg = image.src.toLowerCase().endsWith(".svg");

  return (
    <figure className="overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 dark:border-slate-700 dark:bg-slate-900">
      <div className="relative aspect-[16/10] w-full">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority={priority}
          unoptimized={isSvg}
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 896px"
        />
      </div>
      <figcaption className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-xs text-slate-500 dark:text-slate-400">
        <span>{image.alt}</span>
        <span className="shrink-0">{image.credit}</span>
      </figcaption>
    </figure>
  );
}
