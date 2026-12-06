import { TECH_TREES } from "@/data/tech-trees";

/** 원리 지도에서 선수 주제를 모두 읽었지만 아직 안 읽은 주제 (= 다음에 열어 볼 주제). 경로 이름과 함께 돌려줍니다. */
export function nextTopics(read: Set<string>, treeId?: string) {
  const out: { slug: string; tree: string; after: string[] }[] = [];
  const seen = new Set<string>();
  for (const tree of TECH_TREES) {
    if (treeId && tree.id !== treeId) continue;
    for (const [slug, ...parents] of tree.tiers.flat()) {
      if (read.has(slug) || seen.has(slug)) continue;
      // 1단계(선수 없음)는 그 경로를 시작했을 때만 추천합니다.
      const started = tree.tiers.flat().some(([s]) => read.has(s));
      const ready = parents.length ? parents.every((p) => read.has(p)) : started;
      if (ready) {
        seen.add(slug);
        out.push({ slug, tree: `${tree.emoji} ${tree.title}`, after: parents });
      }
    }
  }
  return out;
}
