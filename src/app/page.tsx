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
          초등학교부터 대학교까지 {things.length}개 주제를, 사진·도해·쉬운
          설명으로 살펴보세요. 왼쪽에서 난이도를 고르면 해당 과정의 전시가
          펼쳐집니다.
        </p>
      </section>

      <ThingExplorer things={things} />
    </div>
  );
}
