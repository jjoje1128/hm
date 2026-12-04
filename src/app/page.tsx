import ThingExplorer from "@/components/ThingExplorer";
import { getAllThings } from "@/data/things";

export default function HomePage() {
  const things = getAllThings();
  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <p className="font-display text-sm font-semibold tracking-wide text-teal-700 dark:text-teal-300">
          과학관처럼 탐험하는 학습 웹
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          원리탐험
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
          가전·전자부터 생물·화학·지구과학까지 {things.length}개 주제를, 수식 없이
          사진·도해·쉬운 설명으로 알아보세요. 연결되는 원리는 추천 주제로도
          이어집니다.
        </p>
      </section>

      <ThingExplorer things={things} />
    </div>
  );
}
