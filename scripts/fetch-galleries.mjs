/**
 * 주제별 슬라이드용 이미지 여러 장을 Wikimedia에서 수집합니다.
 */
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = join(__dirname, "../src/data/thing-images.ts");
const namesPath = join(__dirname, "../src/data/things.ts");

/** slug → Wikipedia titles to pull images from */
const TITLES = {
  "photoelectric-effect": ["Photoelectric effect", "Image sensor"],
  mri: ["Magnetic resonance imaging", "MRI scanner"],
  maglev: ["Maglev", "Shanghai maglev train"],
  "nuclear-power": ["Nuclear power plant", "Nuclear fission"],
  "nuclear-fusion": ["Fusion power", "Tokamak", "KSTAR"],
  "fuel-cell": ["Fuel cell", "Hyundai Nexo"],
  "noise-cancelling": ["Active noise control", "Headphones"],
  crispr: ["CRISPR gene editing", "Cas9"],
  microwave: ["Microwave oven", "Magnetron"],
  refrigerator: ["Refrigerator", "Heat pump"],
  "air-conditioner": ["Air conditioning", "Evaporative cooler"],
  "washing-machine": ["Washing machine", "Laundry"],
  "vacuum-cleaner": ["Vacuum cleaner"],
  "hair-dryer": ["Hair dryer"],
  "induction-cooktop": ["Induction cooking", "Eddy current"],
  toaster: ["Toaster", "Bread"],
  "lithium-ion-battery": ["Lithium-ion battery", "Electric battery"],
  "solar-panel": ["Solar panel", "Photovoltaics"],
  "wind-turbine": ["Wind turbine", "Wind farm"],
  transformer: ["Transformer", "Electrical grid"],
  "electric-motor": ["Electric motor", "Stator"],
  generator: ["Electric generator", "Alternator"],
  transistor: ["Transistor", "Semiconductor device"],
  led: ["Light-emitting diode", "LED lamp"],
  touchscreen: ["Touchscreen", "Capacitive sensing"],
  speaker: ["Loudspeaker", "Voice coil"],
  "wifi-router": ["Wireless router", "Wi-Fi"],
  "digital-camera": ["Digital camera", "Image sensor"],
  "optical-fiber": ["Optical fiber", "Fiber-optic communication"],
  "hard-disk": ["Hard disk drive", "Magnetic storage"],
  "power-strip": ["Power strip", "Mains electricity"],
  "circuit-breaker": ["Circuit breaker", "Electrical safety"],
  fuse: ["Fuse (electrical)"],
  "fire-extinguisher": ["Fire extinguisher", "Fire safety"],
  seatbelt: ["Seat belt", "Vehicle safety"],
  airbag: ["Airbag"],
  "airplane-wing": ["Wing", "Lift (force)"],
  helicopter: ["Helicopter", "Rotorcraft"],
  rocket: ["Rocket", "Space Launch System"],
  satellite: ["Satellite", "Communications satellite"],
  drone: ["Unmanned aerial vehicle", "Quadcopter"],
  gps: ["Global Positioning System", "Satellite navigation"],
  parachute: ["Parachute"],
  gunpowder: ["Fireworks", "Black powder", "Gunpowder"],
  "car-engine": ["Internal combustion engine", "Piston"],
  "disc-brake": ["Disc brake", "Brake"],
  "bicycle-gear": ["Bicycle gearing", "Derailleur gears"],
  "hydraulic-jack": ["Jack (device)", "Hydraulics"],
  elevator: ["Elevator"],
  submarine: ["Submarine", "Buoyancy"],
  "ship-propeller": ["Propeller", "Ship"],
  laser: ["Laser", "Laser diode"],
  lens: ["Lens", "Optics"],
  prism: ["Prism (optics)", "Dispersion (optics)"],
  compass: ["Compass", "Magnetic field"],
  thermometer: ["Thermometer", "Temperature"],
  "spring-scale": ["Force gauge", "Spring (device)"],
  printer: ["Printer (computing)", "Inkjet printing"],
  "qr-code": ["QR code", "Barcode"],
  nfc: ["Near-field communication"],
  "clock-quartz": ["Quartz clock", "Crystal oscillator"],
  "radio-antenna": ["Antenna (radio)", "Radio wave"],
  magnet: ["Magnet", "Ferromagnetism"],
  "pressure-cooker": ["Pressure cooking", "Boiling point"],
  humidifier: ["Humidifier", "Humidity"],
  "microwave-tower": ["Cell site", "Mobile phone"],
  photosynthesis: ["Photosynthesis", "Chloroplast", "Leaf"],
  "cellular-respiration": ["Cellular respiration", "Mitochondrion"],
  "cell-membrane": ["Cell membrane", "Lipid bilayer"],
  dna: ["DNA", "Double helix"],
  enzyme: ["Enzyme", "Catalysis"],
  "blood-circulation": ["Circulatory system", "Heart"],
  neuron: ["Neuron", "Synapse"],
  digestion: ["Human digestive system", "Digestion"],
  "food-chain": ["Food chain", "Food web"],
  osmosis: ["Osmosis", "Semipermeable membrane"],
  "atom-structure": ["Atom", "Electron"],
  "chemical-bond": ["Chemical bond", "Covalent bond"],
  "acid-base": ["Acid–base reaction", "pH"],
  oxidation: ["Redox", "Rust"],
  "water-molecule": ["Water", "Hydrogen bond"],
  dissolve: ["Solution (chemistry)", "Solvation"],
  combustion: ["Combustion", "Flame"],
  catalyst: ["Catalysis", "Catalytic converter"],
  electrolysis: ["Electrolysis", "Electrolysis of water"],
  polymer: ["Polymer", "Plastic"],
  earthquake: ["Earthquake", "Seismograph", "Fault (geology)"],
  "plate-tectonics": ["Plate tectonics", "Mid-ocean ridge"],
  volcano: ["Volcano", "Lava", "Magma"],
  tsunami: ["Tsunami", "2011 Tōhoku earthquake and tsunami"],
  "water-cycle": ["Water cycle", "Evaporation", "Cloud"],
  seasons: ["Season", "Earth's orbit"],
  "greenhouse-effect": ["Greenhouse effect", "Carbon dioxide"],
  "moon-tide": ["Tide", "Moon"],
  "rock-cycle": ["Rock cycle", "Igneous rock"],
  atmosphere: ["Atmosphere of Earth", "Stratosphere"],
  "weather-front": ["Weather front", "Cold front"],
  "earth-magnetic-field": ["Earth's magnetic field", "Magnetosphere"],
  "state-change": ["Phase transition", "Melting", "Boiling"],
  friction: ["Friction", "Tribology"],
  inertia: ["Inertia", "Newton's cradle"],
  density: ["Density", "Hydrometer"],
  pressure: ["Pressure", "Pascal (unit)"],
  "eye-vision": ["Human eye", "Retina"],
  mitosis: ["Mitosis", "Cell division"],
  transpiration: ["Transpiration", "Stoma"],
  fermentation: ["Fermentation", "Yeast"],
  vaccine: ["Vaccine", "Immunization"],
  neutralization: ["Neutralization (chemistry)", "Antacid"],
  rainbow: ["Rainbow", "Dispersion (optics)"],
  aurora: ["Aurora", "Aurora (astronomy)"],
  typhoon: ["Typhoon", "Tropical cyclone"],
  fossil: ["Fossil", "Dinosaur"],
  erosion: ["Erosion", "Weathering"],
  "heat-transfer": ["Heat transfer", "Convection", "Thermal radiation"],
  reflection: ["Reflection (physics)", "Mirror"],
  buoyancy: ["Buoyancy", "Archimedes' principle"],
  "sound-wave": ["Sound", "Sound wave"],
  ecosystem: ["Ecosystem", "Forest"],
  "pH-scale": ["PH", "Universal indicator"],
  diffusion: ["Diffusion", "Brownian motion"],
  "carbon-cycle": ["Carbon cycle", "Carbon dioxide in Earth's atmosphere"],
  lever: ["Lever", "Seesaw", "Fulcrum"],
  "moon-phases": ["Lunar phase", "Moon"],
  constellations: ["Constellation", "Orion (constellation)"],
  "life-cycle-insect": ["Holometabolism", "Butterfly", "Metamorphosis"],
  "plant-life-cycle": ["Plant reproduction", "Seedling", "Germination"],
  "electric-circuit": ["Electrical network", "Electric battery", "Incandescent light bulb"],
  electromagnet: ["Electromagnet", "Solenoid"],
  insulation: ["Thermal insulation", "Down jacket", "Vacuum flask"],
  "light-refraction": ["Refraction", "Lens", "Snell's law"],
  "mixture-separation": ["Filtration", "Distillation", "Separation process"],
  "gas-properties": ["Gas", "Balloon", "Ideal gas"],
  "sedimentary-layers": ["Sedimentary rock", "Stratum", "Geologic time scale"],
  "bones-muscles": ["Human skeleton", "Skeletal muscle", "Joint"],
  "plant-organs": ["Plant stem", "Leaf", "Root"],
  "solar-system": ["Solar System", "Planet", "Sun"],
  "periodic-table": ["Periodic table", "Chemical element"],
  "newton-laws": ["Newton's laws of motion", "Inertia"],
  "work-energy": ["Work (physics)", "Mechanical energy"],
  "genetics-mendel": ["Mendelian inheritance", "Pea", "Genetics"],
  "stimulus-response": ["Reflex", "Nervous system", "Sense"],
  "reaction-stoichiometry": ["Stoichiometry", "Conservation of mass", "Chemical reaction"],
  "ocean-circulation": ["Ocean current", "Thermohaline circulation"],
  "star-universe": ["Star", "Milky Way", "Galaxy"],
  "heat-equilibrium": ["Thermal equilibrium", "Heat"],
  "force-equilibrium": ["Mechanical equilibrium", "Static equilibrium"],
  "electromagnetic-induction": ["Electromagnetic induction", "Electric generator"],
  "energy-conservation": ["Conservation of energy", "Mechanical energy"],
  "chemical-equilibrium": ["Chemical equilibrium", "Le Chatelier's principle"],
  "redox-battery": ["Galvanic cell", "Redox", "Battery (electricity)"],
  "dna-replication": ["DNA replication", "DNA"],
  "big-bang": ["Big Bang", "Cosmic microwave background"],
  "stellar-evolution": ["Stellar evolution", "Red giant", "Supernova"],
  "climate-change": ["Climate change", "Greenhouse effect"],
  thermodynamics: ["Thermodynamics", "Heat engine", "Entropy"],
  "special-relativity": ["Special relativity", "Time dilation"],
  "organic-chemistry": ["Organic chemistry", "Functional group", "Hydrocarbon"],
  "molecular-biology": ["Molecular biology", "Central dogma of molecular biology"],
  "fluid-dynamics": ["Fluid dynamics", "Bernoulli's principle"],
  "semiconductor-physics": ["Semiconductor", "P–n junction", "Band gap"],
  physics: ["Physics", "Laboratory", "Particle physics"],
  electromagnetism: ["Electromagnetism", "Maxwell's equations", "Electromagnetic radiation"],
  "classical-mechanics": ["Classical mechanics", "Newton's laws of motion", "Pendulum"],
  "quantum-mechanics": ["Quantum mechanics", "Wave function", "Atomic orbital"],
  "chemistry-field": ["Chemistry", "Chemical laboratory", "Periodic table"],
  "biology-field": ["Biology", "Cell biology", "Ecology"],
  "earth-science-field": ["Earth science", "Geology", "Meteorology"],
  astronomy: ["Astronomy", "Telescope", "Observatory"],
  mathematics: ["Mathematics", "Geometry", "Calculus"],
  statistics: ["Statistics", "Normal distribution", "Histogram"],
  biochemistry: ["Biochemistry", "Enzyme", "Metabolism"],
  oceanography: ["Oceanography", "Ocean current", "Phytoplankton"],
  "mechanical-engineering": ["Mechanical engineering", "Gear", "Internal combustion engine"],
  "electrical-engineering": ["Electrical engineering", "Electronic circuit", "Transformer"],
  "chemical-engineering": ["Chemical engineering", "Distillation", "Chemical reactor"],
  "civil-engineering": ["Civil engineering", "Bridge", "Dam"],
  "materials-science": ["Materials science", "Crystal structure", "Alloy"],
  "computer-science": ["Computer science", "Algorithm", "Central processing unit"],
  "industrial-engineering": ["Industrial engineering", "Assembly line", "Operations research"],
  "aerospace-engineering": ["Aerospace engineering", "Jet engine", "Rocket"],
  "naval-architecture": ["Naval architecture", "Ship", "Hull (watercraft)"],
  "architectural-engineering": ["Architectural engineering", "Building", "HVAC"],
  "environmental-engineering": ["Environmental engineering", "Water treatment", "Air pollution"],
  "nuclear-engineering": ["Nuclear engineering", "Nuclear reactor", "Nuclear fission"],
  "energy-resources": ["Energy development", "Petroleum", "Geothermal energy"],
  "biomedical-engineering": ["Biomedical engineering", "Medical imaging", "Prosthesis"],
  "semiconductor-engineering": ["Semiconductor device fabrication", "Integrated circuit", "Wafer (electronics)"],
  "artificial-intelligence": ["Artificial intelligence", "Neural network (machine learning)", "Machine learning"],
  calculus: ["Calculus", "Derivative", "Integral"],
  "linear-algebra": ["Linear algebra", "Matrix (mathematics)", "Vector space"],
  "real-analysis": ["Real analysis", "Mathematical analysis", "Limit (mathematics)"],
  "abstract-algebra": ["Abstract algebra", "Group theory", "Ring (mathematics)"],
  "probability-theory": ["Probability theory", "Probability distribution", "Central limit theorem"],
  "regression-analysis": ["Regression analysis", "Linear regression", "Scatter plot"],
  "experimental-design": ["Design of experiments", "Analysis of variance"],
  optics: ["Optics", "Lens", "Interference (wave propagation)"],
  "statistical-mechanics": ["Statistical mechanics", "Maxwell–Boltzmann distribution"],
  "inorganic-chemistry": ["Inorganic chemistry", "Coordination complex", "Periodic table"],
  "physical-chemistry": ["Physical chemistry", "Chemical thermodynamics", "Spectroscopy"],
  "analytical-chemistry": ["Analytical chemistry", "Chromatography", "Mass spectrometry"],
  "cell-biology": ["Cell biology", "Cell (biology)", "Organelle"],
  genetics: ["Genetics", "DNA", "Chromosome"],
  geology: ["Geology", "Rock (geology)", "Stratigraphy"],
  "atmospheric-science": ["Atmospheric science", "Weather", "Meteorology"],
  geophysics: ["Geophysics", "Seismology", "Earth's magnetic field"],
  astrophysics: ["Astrophysics", "Stellar evolution", "Black hole"],
  "observational-astronomy": ["Observational astronomy", "Telescope", "Spectroscopy"],
  cosmology: ["Physical cosmology", "Big Bang", "Cosmic microwave background"],
  "physical-oceanography": ["Physical oceanography", "Ocean current", "Tide"],
  "marine-biology": ["Marine biology", "Coral reef", "Plankton"],
  "marine-geology": ["Marine geology", "Seafloor spreading", "Mid-ocean ridge"],
  "solid-mechanics": ["Solid mechanics", "Stress (mechanics)", "Strain (mechanics)"],
  "dynamics-of-machines": ["Dynamics (mechanics)", "Machine", "Vibration"],
  "engineering-thermodynamics": ["Thermodynamics", "Heat engine", "Rankine cycle"],
  "machine-design": ["Machine design", "Gear", "Mechanical engineering"],
  "control-engineering": ["Control theory", "PID controller", "Feedback"],
  "ee-electromagnetics": ["Electromagnetism", "Maxwell's equations", "Antenna (radio)"],
  "circuit-theory": ["Electrical network", "Ohm's law", "Kirchhoff's circuit laws"],
  "signals-and-systems": ["Signal processing", "Fourier transform", "Filter (signal processing)"],
  "digital-logic": ["Digital electronics", "Logic gate", "Flip-flop (electronics)"],
  "electronic-circuits": ["Electronic circuit", "Operational amplifier", "Transistor"],
  "communication-engineering": ["Telecommunications", "Modulation", "Radio"],
  "power-engineering": ["Electric power transmission", "Electrical grid", "Transformer"],
  "transport-phenomena": ["Transport phenomena", "Heat transfer", "Diffusion"],
  "reaction-engineering": ["Chemical reaction engineering", "Chemical reactor", "Catalysis"],
  "separation-processes": ["Separation process", "Distillation", "Fractional distillation"],
  "process-control": ["Process control", "PID controller", "Chemical plant"],
  "structural-mechanics": ["Structural mechanics", "Beam (structure)", "Truss"],
  "soil-mechanics": ["Soil mechanics", "Foundation (engineering)", "Geotechnical engineering"],
  hydraulics: ["Hydraulics", "Pipe flow", "Open-channel flow"],
  "reinforced-concrete": ["Reinforced concrete", "Concrete", "Rebar"],
  crystallography: ["Crystallography", "Crystal structure", "X-ray crystallography"],
  "polymer-materials": ["Polymer", "Plastic", "Rubber"],
  "metallic-materials": ["Metallurgy", "Alloy", "Steel"],
  "materials-mechanics": ["Strength of materials", "Tensile testing", "Fracture"],
  "data-structures": ["Data structure", "Binary tree", "Hash table"],
  algorithms: ["Algorithm", "Sorting algorithm", "Graph theory"],
  "operating-systems": ["Operating system", "Process (computing)", "Kernel (operating system)"],
  "computer-networks": ["Computer network", "Internet protocol suite", "Router (computing)"],
  databases: ["Database", "Relational database", "SQL"],
  "operations-research": ["Operations research", "Linear programming", "Optimization"],
  "production-management": ["Production planning", "Inventory", "Factory"],
  "quality-engineering": ["Quality control", "Statistical process control", "Six Sigma"],
  ergonomics: ["Human factors and ergonomics", "Workplace", "Usability"],
  aerodynamics: ["Aerodynamics", "Lift (force)", "Airfoil"],
  propulsion: ["Jet engine", "Rocket engine", "Propulsion"],
  "flight-dynamics": ["Flight dynamics (fixed-wing aircraft)", "Aircraft", "Stability"],
  "spacecraft-engineering": ["Spacecraft", "Orbital mechanics", "Artificial satellite"],
  "ship-hydrodynamics": ["Ship resistance and propulsion", "Hull (watercraft)", "Propeller"],
  "ship-structures": ["Ship structural design", "Ship", "Naval architecture"],
  "offshore-engineering": ["Offshore construction", "Oil platform", "Offshore wind power"],
  "building-structures": ["Structural engineering", "Skyscraper", "Seismic retrofit"],
  "building-services": ["Building services engineering", "HVAC", "Indoor air quality"],
  "construction-engineering": ["Construction", "Building construction", "Crane (machine)"],
  "water-quality-engineering": ["Water treatment", "Sewage treatment", "Water purification"],
  "air-pollution-control": ["Air pollution", "Electrostatic precipitator", "Flue-gas desulfurization"],
  "waste-management": ["Waste management", "Recycling", "Incineration"],
  "reactor-theory": ["Nuclear reactor", "Neutron transport", "Critical mass"],
  "radiation-engineering": ["Ionizing radiation", "Radiation protection", "Dosimetry"],
  "nuclear-fuel-cycle": ["Nuclear fuel cycle", "Nuclear fuel", "Radioactive waste"],
  "petroleum-engineering": ["Petroleum engineering", "Oil well", "Petroleum reservoir"],
  "mineral-resources": ["Mining", "Ore", "Mineral processing"],
  "renewable-energy-engineering": ["Renewable energy", "Photovoltaics", "Wind power"],
  biomechanics: ["Biomechanics", "Gait", "Orthopedic surgery"],
  "medical-imaging": ["Medical imaging", "Magnetic resonance imaging", "CT scan"],
  "biosignal-processing": ["Electrocardiography", "Electroencephalography", "Biosignal"],
  "semiconductor-devices": ["Semiconductor device", "MOSFET", "Diode"],
  "semiconductor-process": ["Semiconductor device fabrication", "Photolithography", "Wafer (electronics)"],
  "vlsi-design": ["Very-large-scale integration", "Integrated circuit design", "CMOS"],
  "machine-learning": ["Machine learning", "Supervised learning", "Decision tree learning"],
  "deep-learning": ["Deep learning", "Artificial neural network", "Convolutional neural network"],
  "computer-vision": ["Computer vision", "Image segmentation", "Object detection"],
  "natural-language-processing": ["Natural language processing", "Large language model", "Word embedding"],
};

function looksLikePerson(src = "") {
  return /(portrait|bust|statue|einstein|newton|maxwell|galileo|darwin|mendel|faraday|planck|bohr|feynman|hawking|tesla|edison|aristotle|archimedes|curie|pasteur|by_[a-z]|portrait_of)/i.test(
    src,
  );
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function wiki(params) {
  const url = `https://en.wikipedia.org/w/api.php?${new URLSearchParams({
    ...params,
    format: "json",
    origin: "*",
  })}`;
  for (let i = 0; i < 5; i++) {
    const res = await fetch(url, {
      headers: {
        "User-Agent": "WonriTamheom/1.0 (education slideshow galleries)",
        Accept: "application/json",
      },
    });
    if (res.status === 429) {
      await sleep(2000 * (i + 1));
      continue;
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  }
  throw new Error("rate limited");
}

function isPhoto(mime, url) {
  if (!url) return false;
  const u = url.toLowerCase();
  if (u.includes(".svg")) return false;
  if (mime?.startsWith("image/")) {
    return ["image/jpeg", "image/png", "image/webp", "image/gif"].includes(mime);
  }
  return /\.(jpe?g|png|webp)(\?|$)/i.test(u);
}

async function imagesForTitle(title, limit = 8) {
  const data = await wiki({
    action: "query",
    generator: "images",
    titles: title,
    gimlimit: String(limit),
    prop: "imageinfo",
    iiprop: "url|mime|size",
    iiurlwidth: "1280",
  });
  const pages = Object.values(data?.query?.pages || {});
  const out = [];
  for (const p of pages) {
    const info = p.imageinfo?.[0];
    if (!info) continue;
    const src = (info.thumburl || info.url || "").split("?")[0];
    if (!isPhoto(info.mime, src)) continue;
    if ((info.size || 0) > 0 && info.size < 8000) continue; // skip tiny icons
    out.push(src);
  }
  return out;
}

async function coverForTitle(title) {
  const data = await wiki({
    action: "query",
    titles: title,
    prop: "pageimages",
    piprop: "original|thumbnail",
    pithumbsize: "1280",
    redirects: "1",
  });
  const page = Object.values(data?.query?.pages || {})[0];
  const src = (page?.original?.source || page?.thumbnail?.source || "").split(
    "?",
  )[0];
  return src && isPhoto(undefined, src) ? src : null;
}

function uniq(arr) {
  return [...new Set(arr.filter(Boolean))];
}

// Korean names from things.ts via quick regex
function loadNames() {
  const text = readFileSync(namesPath, "utf8");
  const names = {};
  const re = /slug:\s*"([^"]+)"[\s\S]*?name:\s*"([^"]+)"/g;
  let m;
  while ((m = re.exec(text))) names[m[1]] = m[2];
  return names;
}

const names = loadNames();
/** @type {Record<string, {cover: any, slides: any[]}>} */
const galleries = {};

// resume
if (existsSync(outPath)) {
  try {
    const prev = readFileSync(outPath, "utf8");
    if (prev.includes("thingGalleries")) {
      const m = prev.match(
        /export const thingGalleries[^=]*=\s*(\{[\s\S]*\});\s*\n\s*export function getThingGallery/,
      );
      if (m) Object.assign(galleries, JSON.parse(m[1]));
    }
  } catch {
    /* ignore */
  }
}

const slugs = Object.keys(TITLES);
let done = 0;

for (const slug of slugs) {
  if (galleries[slug]?.slides?.length >= 4) {
    done++;
    continue;
  }
  const titles = TITLES[slug];
  const collected = [];
  try {
    for (const title of titles) {
      const cover = await coverForTitle(title);
      if (cover) collected.push(cover);
      await sleep(200);
      const imgs = await imagesForTitle(title, 10);
      collected.push(...imgs);
      await sleep(350);
    }
  } catch (e) {
    console.log("err", slug, e.message);
  }

  const unique = uniq(collected);
  const people = unique.filter((s) => looksLikePerson(s));
  const concepts = unique.filter((s) => !looksLikePerson(s));
  // 소개에만 인물 허용, 나머지는 개념 사진
  const list = [
    ...(people[0] ? [people[0]] : []),
    ...concepts,
  ]
    .filter((s, i, arr) => arr.indexOf(s) === i)
    .slice(0, 8);
  // 개념만으로도 충분하면 인물 없이도 OK
  const finalList =
    concepts.length >= 4 ? [concepts[0], ...concepts.slice(1)].slice(0, 8) : list;
  if (finalList.length === 0) {
    console.log("empty", slug);
    continue;
  }

  const name = names[slug] || slug;
  const mk = (src, i) => ({
    src,
    alt: `${name} 사진 ${i + 1}`,
    credit: "Wikipedia / Wikimedia Commons",
  });

  galleries[slug] = {
    cover: mk(finalList[0], 0),
    slides: finalList.map((src, i) => mk(src, i)),
  };
  done++;
  console.log(`${done}/${slugs.length} ${slug} x${list.length}`);
}

// Ensure every thing slug has at least something: fall back from old thingImages if needed
const old = readFileSync(outPath, "utf8");
if (old.includes("export const thingImages") && !old.includes("thingGalleries")) {
  try {
    const m = old.match(
      /export const thingImages[^=]*=\s*(\{[\s\S]*\});\s*\n\s*export function getThingImage/,
    );
    if (m) {
      const legacy = JSON.parse(m[1]);
      for (const [slug, img] of Object.entries(legacy)) {
        if (!galleries[slug]) {
          galleries[slug] = { cover: img, slides: [img] };
        }
      }
    }
  } catch {
    /* ignore */
  }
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

writeFileSync(outPath, out);
console.log(
  "Wrote galleries",
  Object.keys(galleries).length,
  "avg slides",
  (
    Object.values(galleries).reduce((a, g) => a + g.slides.length, 0) /
    Math.max(1, Object.keys(galleries).length)
  ).toFixed(1),
);
