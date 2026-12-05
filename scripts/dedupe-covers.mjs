// 주제 카드 썸네일(cover)이 서로 겹치지 않게 고릅니다. 한 번 돌리고 결과를 thing-images.ts에 씁니다.
import fs from "node:fs";

const file = new URL("../src/data/thing-images.ts", import.meta.url);
const { thingGalleries: g } = await import(file.href);

// 주제와 맞지 않는 사진은 슬라이드에서 뺍니다.
const drop = { electrolysis: "VFPt_Solenoid", pressure: "Carnot_heat_engine" };
// 겹치던 주제의 새 썸네일 (파일 이름 일부)
const pick = {
  electrolysis: "Electrolysis_of_Water",
  pressure: "Barometer_mercury",
  "electric-circuit": "Batteries.jpg",
  "ee-electromagnetics": "Lorentz_force_particle",
  "circuit-theory": "Ohm's_Law_with_Voltage_source",
  "engineering-thermodynamics": "Heat_engine.png",
  "polymer-materials": "Single_Polymer_Chains_AFM",
  "atmospheric-science": "ISS-48_Towering_cumulonimbus",
  geophysics: "Overview_Seismic_Waves",
  "transport-phenomena": "Hot_metalwork",
  cosmology: "History_of_the_Universe",
  "semiconductor-engineering": "Intel_Fab",
  "semiconductor-process": "Photolithography_etching_process",
  "reactor-theory": "Nuclear_fission.svg",
};
const name = (s) => decodeURIComponent(s.src);

for (const [slug, part] of Object.entries(drop)) {
  g[slug].slides = g[slug].slides.filter((s) => !name(s).includes(part));
}
for (const [slug, part] of Object.entries(pick)) {
  const s = g[slug].slides.find((x) => name(x).includes(part));
  if (!s) throw new Error(`${slug}: ${part} 없음`);
  g[slug].cover = s;
}

const covers = Object.values(g).map((v) => v.cover.src);
const dups = covers.filter((c, i) => covers.indexOf(c) !== i);
if (dups.length) throw new Error("아직 겹침: " + dups.join(", "));

const src = fs.readFileSync(file, "utf8");
const start = src.indexOf("export const thingGalleries");
const end = src.indexOf("export function getThingGallery");
fs.writeFileSync(
  file,
  src.slice(0, start) +
    "export const thingGalleries: Record<string, ThingGallery> = " +
    JSON.stringify(g, null, 2) +
    ";\n\n" +
    src.slice(end),
);
console.log("썸네일", covers.length, "개, 중복 0");
