import ThingExplorer from "@/components/ThingExplorer";
import { getAllThings } from "@/data/things";

export default function HomePage() {
  const things = getAllThings();
  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <p className="font-display text-sm font-semibold tracking-wide text-teal-700 dark:text-teal-300">
          교육과정에 맞춘 탐험형 과학 전시
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          손안의 박물관
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
          초·중·고 주제와 이공계 학문 소개까지 {things.length}개를 사진과 쉬운
          설명으로 살펴보세요. 왼쪽에서 난이도나 전국 박물관 위치를 고를 수
          있습니다.
        </p>
      </section>

      <ThingExplorer things={things} />
    </div>
  );
}
