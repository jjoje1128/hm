/**
 * 인물(초상) 사진은 소개(0번)에만 두고, 이후 슬라이드는 개념·실험·현상 사진만 남깁니다.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const imagesPath = join(__dirname, "../src/data/thing-images.ts");
const thingsPath = join(__dirname, "../src/data/things.ts");

const PERSON_RE =
  /(portrait|bust|statue|self[-_]?portrait|astronaut|leeuwenhoek|lovelace|meitner|einstein|newton|maxwell|galileo|darwin|mendel|faraday|amp[eè]re|coulomb|planck|bohr|schrodinger|schrödinger|heisenberg|feynman|hawking|tesla|edison|aristotle|archimedes|kepler|copernicus|galilei|curie|pasteur|watson|crick|mccandless|hahn_and|george_e_davis|woman_teaching|by_[a-z]|_by_|altemps|oil_on_canvas|painting_of_a_man|painting_of_a_woman|photograph_of)/i;

function looksLikePerson(src = "", alt = "") {
  const s = `${src} ${alt}`;
  if (PERSON_RE.test(s)) return true;
  if (/\/Portrait_of_/i.test(src)) return true;
  // "Firstname_Lastname" with optional middle, but not product codes like Burnt_popcorn
  if (
    /\/[A-Z][a-z]{2,}_(?:van_)?[A-Z][a-z]{2,}(?:_[A-Z][a-z]+)?(?:_\d+)?\.(jpe?g|png)/.test(
      src,
    )
  ) {
    return true;
  }
  return false;
}

function loadGalleries() {
  const text = readFileSync(imagesPath, "utf8");
  const m = text.match(
    /export const thingGalleries[^=]*=\s*(\{[\s\S]*\});\s*\n\s*export function getThingGallery/,
  );
  if (!m) throw new Error("galleries missing");
  return JSON.parse(m[1]);
}

function loadNames() {
  const text = readFileSync(thingsPath, "utf8");
  const names = {};
  const re = /slug:\s*"([^"]+)"[\s\S]*?name:\s*"([^"]+)"/g;
  let m;
  while ((m = re.exec(text))) names[m[1]] = m[2];
  return names;
}

const galleries = loadGalleries();
const names = loadNames();
let moved = 0;
let removed = 0;

for (const [slug, g] of Object.entries(galleries)) {
  if (!g?.slides?.length) continue;
  const name = names[slug] || slug;
  const people = [];
  const concepts = [];
  for (const slide of g.slides) {
    if (looksLikePerson(slide.src, slide.alt)) people.push(slide);
    else concepts.push(slide);
  }

  const ordered = [];
  // Intro may keep one person photo if available, else first concept
  if (people.length) {
    ordered.push({
      ...people[0],
      alt: `${name} 소개 장면`,
    });
    moved += people.length - 1;
  } else if (concepts.length) {
    ordered.push({
      ...concepts[0],
      alt: `${name} 소개 장면`,
    });
    concepts.shift();
  }

  for (const c of concepts) {
    if (ordered.length >= 8) break;
    // skip duplicates of intro
    if (ordered.some((x) => x.src === c.src)) continue;
    ordered.push(c);
  }

  // If still short, allow extra non-person from original order
  for (const slide of g.slides) {
    if (ordered.length >= 8) break;
    if (looksLikePerson(slide.src, slide.alt)) continue;
    if (ordered.some((x) => x.src === slide.src)) continue;
    ordered.push(slide);
  }

  removed += Math.max(0, g.slides.length - ordered.length);
  const hints = [
    `${name} 소개 장면`,
    "쉬운 설명·개념 장면",
    "원리 장면",
    "심화 장면",
    `${name}와 이어지는 일상`,
    `${name} 이해 확인 장면`,
    `${name} 관련 추천 탐험`,
  ];
  g.slides = ordered.map((s, i) => ({
    ...s,
    alt: hints[Math.min(i, hints.length - 1)],
  }));
  g.cover = { ...g.slides[0] };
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
console.log(
  `Curated galleries=${Object.keys(galleries).length} personExtrasDropped≈${moved} trimmed≈${removed}`,
);
