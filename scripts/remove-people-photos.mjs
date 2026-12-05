/**
 * 슬라이드 사진에서 인물 사진(초상·단체·사람이 주인공인 사진)을 빼고,
 * 같은 위키백과 문서의 다른 Commons 사진으로 채웁니다.
 * 판별: Commons 분류(사람·초상 관련)와 파일 이름(과학자 이름 등).
 * 실행: node scripts/remove-people-photos.mjs [추가로 뺄 파일 이름 목록 json]
 */
import fs from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const tsPath = join(root, "src/data/thing-images.ts");
const { thingGalleries: g } = await import(tsPath);
const UA = "WonriTamheomBot/1.0 (https://github.com/jjoje1128/hm; education project)";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const titlesSrc = fs.readFileSync(join(root, "scripts/fetch-galleries.mjs"), "utf8");
const TITLES = eval("(" + titlesSrc.match(/const TITLES = (\{[\s\S]*?\n\});/)[1] + ")");
const extra = new Set(process.argv[2] ? JSON.parse(fs.readFileSync(process.argv[2], "utf8")) : []);

async function api(params, host = "commons.wikimedia.org") {
  for (let t = 0; t < 8; t++) {
    const r = await fetch(`https://${host}/w/api.php?` + new URLSearchParams({ format: "json", formatversion: "2", ...params }), { headers: { "User-Agent": UA } });
    if (r.status === 429) { await sleep(5000 * (t + 1)); continue; }
    return r.json();
  }
  throw new Error("rate limited");
}

const PERSON_CAT = /(portrait|\bpeople\b|^men\b|^women\b|\bmen\b.*\b(standing|sitting|wearing|with|at work|in|facing|looking)|\bwomen\b.*\b(standing|sitting|wearing|with|at work|in|facing|looking)|scientists|physicists|chemists|mathematicians|engineers|inventors|nobel|biologists|astronomers|astronauts|politicians|businesspeople|self-portraits|busts|statues of|children|girls|boys|smiling|faces|selfies|scholars|professors|philosophers|physicians|researchers|employees|workers|paratroopers|soldiers|patients)/i;
const NOT_PERSON_CAT = /(crew earth observations|edison screw|archimedes screw|clockfaces|screw jacks|messages on flight decks)/i;
const PERSON_NAME = /(portrait|bust|statue|einstein|newton|maxwell|galileo|galilei|darwin|mendel|faraday|planck|bohr|feynman|hawking|tesla|edison|curie|pasteur|noyce|shockley|bardeen|brattain|kilby|turing|neumann|lovelace|babbage|shannon|meitner|fermi|oppenheimer|kepler|copernicus|lavoisier|lomonosov|leibniz|bernoulli|euler|gauss|agnesi|leeuwenhoek|marconi|smeaton|harriot|khwarizmi|frohman|goddard|von braun|betz|bronsted|brønsted|noether|chatelet|locke|kellogg|grove)/i;
const DIAGRAM = /(\.svg|diagram|cradle|model|disk|rotation|experiment|emf|distribution|square|plants|flowers|combustion|deep field|interacting|generator|sailboat|curve|screw|fuel cell|equations|scanner|schema)/i;

const fileOf = (s) => (s.page ? decodeURIComponent(s.page.split("/wiki/")[1]).replace(/_/g, " ") : "");

async function categories(files) {
  const out = {};
  for (let i = 0; i < files.length; i += 50) {
    const d = await api({ action: "query", titles: files.slice(i, i + 50).join("|"), prop: "categories", clshow: "!hidden", cllimit: "max" });
    const norm = Object.fromEntries((d.query?.normalized ?? []).map((n) => [n.to, n.from]));
    for (const p of d.query?.pages ?? []) out[p.title] = out[norm[p.title]] = (p.categories ?? []).map((c) => c.title.slice(9));
    await sleep(300);
  }
  return out;
}

function isPerson(file, cats = []) {
  if (extra.has(file)) return true;
  const c = cats.filter((x) => !NOT_PERSON_CAT.test(x));
  if (c.some((x) => PERSON_CAT.test(x))) return true;
  return PERSON_NAME.test(file) && !DIAGRAM.test(file);
}

const all = [...new Set(Object.values(g).flatMap((v) => [v.cover, ...v.slides]).map(fileOf).filter(Boolean))];
const cats = await categories(all);
const usedEverywhere = new Set(Object.values(g).flatMap((v) => v.slides.map((s) => s.src)));
let removed = 0, added = 0;

for (const [slug, v] of Object.entries(g)) {
  const before = v.slides.length;
  const keep = v.slides.filter((s) => !isPerson(fileOf(s), cats[fileOf(s)]));
  if (keep.length === before && !isPerson(fileOf(v.cover), cats[fileOf(v.cover)])) continue;
  removed += before - keep.length;

  // 같은 위키백과 문서에서 새 사진 후보를 찾습니다.
  const cand = [];
  for (const t of TITLES[slug] ?? []) {
    const r = await fetch(`https://en.wikipedia.org/api/rest_v1/page/media-list/${encodeURIComponent(t.replace(/ /g, "_"))}?redirect=true`, { headers: { "User-Agent": UA } });
    if (r.ok) for (const it of (await r.json()).items ?? []) if (it.type === "image" && it.title) cand.push(it.title.replace(/_/g, " "));
    await sleep(300);
  }
  const fresh = [...new Set(cand)].filter((f) => !/(logo|icon|flag|symbol|commons-|wiki|question_book|ambox|crystal|nuvola|portal|stub|padlock)/i.test(f));
  if (fresh.length && keep.length < before) {
    const cc = await categories(fresh);
    const info = await api({ action: "query", titles: fresh.slice(0, 50).join("|"), prop: "imageinfo", iiprop: "url|size|mime|extmetadata", iiurlwidth: "960", iiextmetadatafilter: "Artist|LicenseShortName" });
    for (const p of info.query?.pages ?? []) {
      if (keep.length >= before) break;
      const ii = p.imageinfo?.[0];
      if (p.missing || !ii || !/^image\/(jpeg|png|webp|svg\+xml)$/.test(ii.mime) || ii.width < 300 || ii.height < 180) continue;
      const src = (ii.thumburl || ii.url).replace(/\?utm_.*$/, "");
      if (usedEverywhere.has(src) || isPerson(p.title, cc[p.title])) continue;
      const md = ii.extmetadata ?? {};
      const strip = (s = "") => s.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim().slice(0, 60);
      keep.push({
        src,
        alt: v.slides[0]?.alt.replace(/\d+$/, String(keep.length + 1)) ?? "",
        credit: `${strip(md.Artist?.value) || "Unknown"} · ${strip(md.LicenseShortName?.value) || "see Commons"} · Wikimedia Commons`,
        page: ii.descriptionurl,
      });
      usedEverywhere.add(src);
      added++;
    }
  }
  v.slides = keep;
  if (isPerson(fileOf(v.cover), cats[fileOf(v.cover)]) || !keep.some((s) => s.src === v.cover.src)) {
    const covers = new Set(Object.values(g).map((x) => x.cover.src));
    v.cover = keep.find((s) => !covers.has(s.src)) ?? keep[0] ?? v.cover;
  }
  console.log(slug, before, "→", keep.length);
}

const src = fs.readFileSync(tsPath, "utf8");
const a = src.indexOf("export const thingGalleries"), b = src.indexOf("export function getThingGallery");
fs.writeFileSync(tsPath, src.slice(0, a) + "export const thingGalleries: Record<string, ThingGallery> = " + JSON.stringify(g, null, 2) + ";\n\n" + src.slice(b));
console.log("removed", removed, "added", added);
