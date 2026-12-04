import ThingExplorer from "@/components/ThingExplorer";
import { things } from "@/data/things";

export default function HomePage() {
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
          가전·전자부터 생물·화학·지구과학까지, 수식 없이 도해와 쉬운 설명으로
          알아보세요. 초등학생부터 고등학생까지 함께 탐험할 수 있어요.
        </p>
      </section>

      <ThingExplorer things={things} />
    </div>
  );
}
