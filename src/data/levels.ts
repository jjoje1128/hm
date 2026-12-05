export type Level = "elementary" | "middle" | "high" | "university";

export type LevelMeta = {
  id: Level;
  label: string;
  short: string;
  description: string;
};

export const LEVELS: LevelMeta[] = [
  {
    id: "elementary",
    label: "초등학교",
    short: "초등",
    description: "집과 생활에서 매일 쓰는 물건으로 원리의 첫 감을 잡아요.",
  },
  {
    id: "middle",
    label: "중학교",
    short: "중등",
    description: "힘·물질·생명·지구를 개념과 실험으로 이어 가요.",
  },
  {
    id: "high",
    label: "고등학교",
    short: "고등",
    description: "통합과학·선택 과목 수준의 원리와 모델을 다뤄요.",
  },
  {
    id: "university",
    label: "대학교",
    short: "대학",
    description: "학과를 고르면 그 학과에서 배우는 대표 학문(과목)을 소개해요. 퀴즈 없이 개념만 따라가 보세요.",
  },
];

export function getLevelMeta(id: Level): LevelMeta {
  return LEVELS.find((l) => l.id === id) ?? LEVELS[0];
}
