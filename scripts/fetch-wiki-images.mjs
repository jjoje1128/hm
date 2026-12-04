import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = join(__dirname, "../src/data/thing-images.ts");

/** slug → English Wikipedia title */
const WIKI_TITLES = {
  microwave: "Microwave oven",
  refrigerator: "Refrigerator",
  "air-conditioner": "Air conditioning",
  "washing-machine": "Washing machine",
  "vacuum-cleaner": "Vacuum cleaner",
  "hair-dryer": "Hair dryer",
  "induction-cooktop": "Induction cooking",
  toaster: "Toaster",
  "lithium-ion-battery": "Lithium-ion battery",
  "solar-panel": "Solar panel",
  "wind-turbine": "Wind turbine",
  transformer: "Transformer",
  "electric-motor": "Electric motor",
  generator: "Electric generator",
  transistor: "Transistor",
  led: "Light-emitting diode",
  touchscreen: "Touchscreen",
  speaker: "Loudspeaker",
  "wifi-router": "Wireless router",
  "digital-camera": "Digital camera",
  "optical-fiber": "Optical fiber",
  "hard-disk": "Hard disk drive",
  "power-strip": "Power strip",
  "circuit-breaker": "Circuit breaker",
  fuse: "Fuse (electrical)",
  "fire-extinguisher": "Fire extinguisher",
  seatbelt: "Seat belt",
  airbag: "Airbag",
  "airplane-wing": "Wing",
  helicopter: "Helicopter",
  rocket: "Rocket",
  satellite: "Satellite",
  drone: "Unmanned aerial vehicle",
  gps: "Global Positioning System",
  parachute: "Parachute",
  gunpowder: "Gunpowder",
  "car-engine": "Internal combustion engine",
  "disc-brake": "Disc brake",
  "bicycle-gear": "Bicycle gearing",
  "hydraulic-jack": "Jack (device)",
  elevator: "Elevator",
  submarine: "Submarine",
  "ship-propeller": "Propeller",
  laser: "Laser",
  lens: "Lens",
  prism: "Prism (optics)",
  compass: "Compass",
  thermometer: "Thermometer",
  "spring-scale": "Spring scale",
  printer: "Printer (computing)",
  "qr-code": "QR code",
  nfc: "Near-field communication",
  "clock-quartz": "Quartz clock",
  "radio-antenna": "Antenna (radio)",
  magnet: "Magnet",
  "pressure-cooker": "Pressure cooking",
  humidifier: "Humidifier",
  "microwave-tower": "Cell site",
  photosynthesis: "Photosynthesis",
  "cellular-respiration": "Cellular respiration",
  "cell-membrane": "Cell membrane",
  dna: "DNA",
  enzyme: "Enzyme",
  "blood-circulation": "Circulatory system",
  neuron: "Neuron",
  digestion: "Digestion",
  "food-chain": "Food chain",
  osmosis: "Osmosis",
  "atom-structure": "Atom",
  "chemical-bond": "Chemical bond",
  "acid-base": "Acid–base reaction",
  oxidation: "Redox",
  "water-molecule": "Water",
  dissolve: "Solution (chemistry)",
  combustion: "Combustion",
  catalyst: "Catalysis",
  electrolysis: "Electrolysis",
  polymer: "Polymer",
  earthquake: "Earthquake",
  "plate-tectonics": "Plate tectonics",
  volcano: "Volcano",
  tsunami: "Tsunami",
  "water-cycle": "Water cycle",
  seasons: "Season",
  "greenhouse-effect": "Greenhouse effect",
  "moon-tide": "Tide",
  "rock-cycle": "Rock cycle",
  atmosphere: "Atmosphere of Earth",
  "weather-front": "Weather front",
  "earth-magnetic-field": "Earth's magnetic field",
};

const titleToSlug = Object.fromEntries(
  Object.entries(WIKI_TITLES).map(([slug, title]) => [title, slug]),
);

function chunk(arr, n) {
  const out = [];
  for (let i = 0; i < arr.length; i += n) out.push(arr.slice(i, i + n));
  return out;
}

async function fetchBatch(titles) {
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    prop: "pageimages|info",
    inprop: "url",
    piprop: "thumbnail|original",
    pithumbsize: "960",
    redirects: "1",
    titles: titles.join("|"),
    origin: "*",
  });
  const url = `https://en.wikipedia.org/w/api.php?${params}`;
  const res = await fetch(url, {
    headers: {
      "User-Agent": "WonriTamheom/1.0 (educational science site; contact: local-dev)",
      Accept: "application/json",
    },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

/** @type {Record<string, {src:string,alt:string,credit:string}>} */
const entries = {};

// resume from previous partial file if present
if (existsSync(outPath)) {
  try {
    const prev = readFileSync(outPath, "utf8");
    const m = prev.match(/export const thingImages[^=]*=\s*(\{[\s\S]*?\})\s*as const/);
    if (m) Object.assign(entries, JSON.parse(m[1]));
  } catch {
    /* ignore */
  }
}

const missing = Object.entries(WIKI_TITLES).filter(([slug]) => !entries[slug]);
console.log(`Have ${Object.keys(entries).length}, fetching ${missing.length}…`);

for (const batch of chunk(missing, 20)) {
  let data;
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      data = await fetchBatch(batch.map(([, t]) => t));
      break;
    } catch (e) {
      const wait = 2000 * (attempt + 1);
      console.log(`retry after ${wait}ms: ${e.message}`);
      await new Promise((r) => setTimeout(r, wait));
    }
  }
  if (!data?.query?.pages) {
    console.log("batch failed", batch.map(([s]) => s).join(","));
    await new Promise((r) => setTimeout(r, 3000));
    continue;
  }

  const resolved = new Map();
  for (const r of data.query.redirects || []) {
    resolved.set(r.to, r.from);
  }
  const normalized = new Map();
  for (const n of data.query.normalized || []) {
    normalized.set(n.to, n.from);
  }

  for (const page of Object.values(data.query.pages)) {
    if (page.missing != null || page.invalid != null) continue;
    let title = page.title;
    const fromNorm = normalized.get(title) || title;
    const fromRedir = resolved.get(title) || fromNorm;
    // Map back to our requested title
    let slug =
      titleToSlug[page.title] ||
      titleToSlug[fromNorm] ||
      titleToSlug[fromRedir];
    if (!slug) {
      // fuzzy: find by matching redirected target
      for (const [s, t] of batch) {
        if (
          t === page.title ||
          t.replace(/–/g, "-") === page.title.replace(/–/g, "-")
        ) {
          slug = s;
          break;
        }
      }
    }
    // Match by batch order using redirects chain — fallback scan
    if (!slug) {
      for (const [s, t] of batch) {
        if (!entries[s] && !Object.values(entries).some(() => false)) {
          // leave for second pass
        }
        if (data.query.redirects?.some((r) => r.from === t && r.to === page.title)) {
          slug = s;
          break;
        }
        if (data.query.normalized?.some((n) => n.from === t && n.to === page.title)) {
          slug = s;
          break;
        }
      }
    }

    const src = page.original?.source || page.thumbnail?.source;
    if (!src || !slug) continue;
    entries[slug] = {
      src,
      alt: page.title,
      credit: "Wikipedia / Wikimedia Commons",
    };
  }

  // Explicit mapping pass using redirects
  for (const [slug, title] of batch) {
    if (entries[slug]) continue;
    const page = Object.values(data.query.pages).find((p) => {
      if (p.title === title) return true;
      const redir = data.query.redirects?.find((r) => r.from === title);
      if (redir && p.title === redir.to) return true;
      const norm = data.query.normalized?.find((n) => n.from === title);
      if (norm && (p.title === norm.to || redir?.to === p.title)) return true;
      return false;
    });
    const src = page?.original?.source || page?.thumbnail?.source;
    if (src) {
      entries[slug] = {
        src,
        alt: page.title || title,
        credit: "Wikipedia / Wikimedia Commons",
      };
    }
  }

  console.log(`progress ${Object.keys(entries).length}/${Object.keys(WIKI_TITLES).length}`);
  await new Promise((r) => setTimeout(r, 1500));
}

const stillMissing = Object.keys(WIKI_TITLES).filter((s) => !entries[s]);
console.log("Missing:", stillMissing.join(", ") || "(none)");

const out = `export type ThingImage = {
  src: string;
  alt: string;
  credit: string;
};

export const thingImages: Record<string, ThingImage> = ${JSON.stringify(entries, null, 2)};

export function getThingImage(slug: string): ThingImage | undefined {
  return thingImages[slug];
}
`;

writeFileSync(outPath, out, "utf8");
console.log("Wrote", outPath, "count", Object.keys(entries).length);
