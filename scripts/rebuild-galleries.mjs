/**
 * 주제별 슬라이드 사진을 위키백과 문서 순서대로 다시 모읍니다.
 * - 위키미디어 공용(Commons)에 있는 자유 라이선스 파일만 씁니다(위키백과 로컬 비자유 파일 제외).
 * - 960px 썸네일 주소와 작가·라이선스를 출처로 남깁니다.
 * 실행: node scripts/rebuild-galleries.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const UA = "WonriTamheomBot/1.0 (https://github.com/jjoje1128/hm; education project)";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const titlesSrc = readFileSync(join(root, "scripts/fetch-galleries.mjs"), "utf8");
const TITLES = eval("(" + titlesSrc.match(/const TITLES = (\{[\s\S]*?\n\});/)[1] + ")");
const thingsSrc =
  readFileSync(join(root, "src/data/things.ts"), "utf8") +
  readFileSync(join(root, "src/data/things-high-extra.ts"), "utf8");
const names = Object.fromEntries(
  [...thingsSrc.matchAll(/slug: "([^"]+)",\s*name: "([^"]+)"/g)].map((m) => [m[1], m[2]]),
);

async function getJson(url) {
  for (let i = 0; i < 8; i++) {
    const res = await fetch(url, { headers: { "User-Agent": UA } });
    if (res.status === 429) { await sleep(5000 * (i + 1)); continue; }
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`${res.status} ${url}`);
    return res.json();
  }
  throw new Error("rate limited");
}

const SKIP = /(logo|icon|flag_of|symbol|disambig|commons-|wiki|question_book|edit-clear|ambox|crystal_clear|nuvola|portal|stub|padlock|red_pog|loudspeaker\.svg$)/i;

async function mediaFiles(title) {
  const d = await getJson(
    `https://en.wikipedia.org/api/rest_v1/page/media-list/${encodeURIComponent(title.replace(/ /g, "_"))}?redirect=true`,
  );
  return (d?.items ?? [])
    .filter((it) => it.type === "image" && it.title && !SKIP.test(it.title))
    .map((it) => it.title.replace(/^File:/, "File:"));
}

const stripHtml = (s = "") =>
  s.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim().slice(0, 60);

async function commonsInfo(files) {
  const out = {};
  for (let i = 0; i < files.length; i += 40) {
    const batch = files.slice(i, i + 40);
    const p = new URLSearchParams({
      action: "query", format: "json", formatversion: "2", titles: batch.join("|"),
      prop: "imageinfo", iiprop: "url|size|mime|extmetadata", iiurlwidth: "960",
      iiextmetadatafilter: "Artist|LicenseShortName", iiextmetadatalanguage: "en",
    });
    const d = await getJson(`https://commons.wikimedia.org/w/api.php?${p}`);
    const norm = Object.fromEntries((d?.query?.normalized ?? []).map((n) => [n.to, n.from]));
    for (const pg of d?.query?.pages ?? []) {
      const ii = pg.imageinfo?.[0];
      if (pg.missing || !ii) continue; // Commons에 없음 = 비자유 로컬 파일일 수 있어 제외
      if (!/^image\/(jpeg|png|webp|svg\+xml)$/.test(ii.mime)) continue;
      if (ii.width < 300 || ii.height < 180) continue;
      const md = ii.extmetadata ?? {};
      out[pg.title] = out[norm[pg.title]] = {
        src: ii.thumburl || ii.url,
        artist: stripHtml(md.Artist?.value) || "Unknown",
        license: stripHtml(md.LicenseShortName?.value) || "see Commons",
        page: ii.descriptionurl,
      };
    }
    await sleep(300);
  }
  return out;
}

import { existsSync } from "node:fs";
const cachePath = join(root, ".gallery-cache.json");
// 이미 손본 갤러리(thing-images.ts)는 그대로 두고, 사진이 없는 주제만 새로 찾습니다.
const { thingGalleries: current } = await import(join(root, "src/data/thing-images.ts"));
const galleries = { ...current, ...(existsSync(cachePath) ? JSON.parse(readFileSync(cachePath, "utf8")) : {}), ...current };
const slugs = Object.keys(names);
let n = 0;
for (const slug of slugs) {
  if (galleries[slug]) { n++; continue; }
  const titles = TITLES[slug] ?? [];
  let files = [];
  for (const t of titles) {
    try { files.push(...(await mediaFiles(t))); } catch (e) { console.log("media err", slug, t, e.message); }
    await sleep(200);
    if (files.length >= 10) break;
  }
  files = [...new Set(files)].slice(0, 16);
  const info = files.length ? await commonsInfo(files) : {};
  const picked = files.map((f) => info[f]).filter(Boolean)
    .filter((x, i, a) => a.findIndex((y) => y.src === x.src) === i).slice(0, 7);
  const name = names[slug];
  const mk = (x, i) => ({
    src: x.src,
    alt: `${name} 관련 사진 ${i + 1}`,
    credit: `${x.artist} · ${x.license} · Wikimedia Commons`,
    page: x.page,
  });
  if (picked.length) galleries[slug] = { cover: mk(picked[0], 0), slides: picked.map(mk) };
  else console.log("NO IMAGES", slug, titles);
  writeFileSync(cachePath, JSON.stringify(galleries));
  await sleep(700);
  if (++n % 25 === 0) console.log(n, "/", slugs.length);
}

const tsPath = join(root, "src/data/thing-images.ts");
const old = readFileSync(tsPath, "utf8");
const head = `export type ThingImage = {\n  src: string;\n  alt: string;\n  credit: string;\n  /** Commons 파일 설명 페이지(라이선스 원문) */\n  page?: string;\n};\n\nexport type ThingGallery = {\n  cover: ThingImage;\n  slides: ThingImage[];\n};\n\n`;
const tail = old.slice(old.indexOf("export function getThingGallery"));
writeFileSync(tsPath, `${head}export const thingGalleries: Record<string, ThingGallery> = ${JSON.stringify(galleries, null, 2)};\n\n${tail}`);
console.log("done", Object.keys(galleries).length, "topics");
