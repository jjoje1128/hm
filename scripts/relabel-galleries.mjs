/**
 * 갤러리 슬라이드 alt를 주제 캡션·단계에 맞게 다시 붙입니다.
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const imagesPath = join(__dirname, "../src/data/thing-images.ts");
const thingsPath = join(__dirname, "../src/data/things.ts");

function loadThings() {
  const text = readFileSync(thingsPath, "utf8");
  const things = [];
  const re =
    /slug:\s*"([^"]+)"[\s\S]*?name:\s*"([^"]+)"[\s\S]*?captions:\s*(\[[\s\S]*?\])/g;
  let m;
  while ((m = re.exec(text))) {
    let captions;
    try {
      captions = JSON.parse(m[3].replace(/'/g, '"'));
    } catch {
      captions = ["1단계", "2단계", "3단계"];
    }
    things.push({ slug: m[1], name: m[2], captions });
  }
  return things;
}

function loadGalleries() {
  const text = readFileSync(imagesPath, "utf8");
  const m = text.match(
    /export const thingGalleries[^=]*=\s*(\{[\s\S]*\});\s*\n\s*export function getThingGallery/,
  );
  if (!m) throw new Error("galleries not found");
  return JSON.parse(m[1]);
}

const HINTS = [
  (name) => `${name} 소개 장면`,
  (_n, c) => c[0] || "쉬운 설명 장면",
  (_n, c) => c[1] || "원리 장면",
  (_n, c) => c[2] || "심화 장면",
  (name) => `${name}와 이어지는 일상`,
  (name) => `${name} 원리 도해용 장면`,
  (name) => `${name} 이해 확인 장면`,
  (name) => `${name} 관련 추천 탐험`,
];

const things = loadThings();
const galleries = existsSync(imagesPath) ? loadGalleries() : {};
let updated = 0;

for (const t of things) {
  const g = galleries[t.slug];
  if (!g?.slides?.length) continue;
  g.slides = g.slides.map((slide, i) => ({
    ...slide,
    alt: HINTS[Math.min(i, HINTS.length - 1)](t.name, t.captions),
  }));
  if (g.cover) g.cover = { ...g.cover, alt: g.slides[0].alt };
  updated++;
}

const out = `export type ThingImage = {
  src: string;
  alt: string;
  credit: string;
};

export type ThingGallery = {
  cover: ThingImage;
  slides: ThingImage[];
};

export const thingGalleries: Record<string, ThingGallery> = ${JSON.stringify(
  galleries,
  null,
  2,
)};

export function getThingGallery(slug: string): ThingGallery | undefined {
  return thingGalleries[slug];
}

export function getThingImage(slug: string): ThingImage | undefined {
  return thingGalleries[slug]?.cover;
}
`;

writeFileSync(imagesPath, out);
console.log(`Relabeled ${updated} galleries`);
