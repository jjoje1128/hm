// 원리 지도: 원리가 이어지는 학습 경로. tiers는 앞 단계부터, 각 노드는 [주제 slug, ...선수 주제 slug].
export type TechTree = {
  id: string;
  title: string;
  emoji: string;
  description: string;
  tiers: string[][][];
};

export const TECH_TREES: TechTree[] = [
  {
    id: "chip",
    title: "전기에서 스마트폰까지",
    emoji: "📱",
    description: "전기와 자석에서 출발해 트랜지스터, 반도체 공정을 거쳐 스마트폰 화면까지 갑니다.",
    tiers: [
      [["electric-circuit"], ["magnet"]],
      [["electromagnet", "electric-circuit", "magnet"], ["atom-structure", "electric-circuit"]],
      [["electromagnetic-induction", "electromagnet"], ["semiconductor-physics", "atom-structure"]],
      [["generator", "electromagnetic-induction"], ["transistor", "semiconductor-physics"], ["led", "semiconductor-physics"]],
      [["transformer", "generator"], ["semiconductor-process", "transistor"], ["digital-logic", "transistor"]],
      [["power-engineering", "transformer"], ["maglev", "transformer"], ["vlsi-design", "semiconductor-process", "digital-logic"], ["touchscreen", "semiconductor-process", "led"]],
    ],
  },
  {
    id: "flight",
    title: "하늘을 나는 원리",
    emoji: "✈️",
    description: "압력과 운동 법칙에서 양력이 나오고, 헬리콥터와 로켓을 거쳐 인공위성과 GPS로 이어집니다.",
    tiers: [
      [["pressure"], ["newton-laws"]],
      [["buoyancy", "pressure"], ["airplane-wing", "pressure", "newton-laws"], ["parachute", "newton-laws"]],
      [["helicopter", "airplane-wing"], ["drone", "airplane-wing"], ["rocket", "newton-laws"]],
      [["aerodynamics", "airplane-wing", "helicopter"], ["propulsion", "rocket"], ["satellite", "rocket"]],
      [["flight-dynamics", "aerodynamics", "drone"], ["spacecraft-engineering", "propulsion", "satellite"], ["gps", "satellite"]],
    ],
  },
  {
    id: "energy",
    title: "열과 에너지",
    emoji: "🔥",
    description: "열의 이동과 연소에서 시작해 엔진, 냉장고, 재생에너지까지 에너지가 모습을 바꾸는 길을 따라갑니다.",
    tiers: [
      [["heat-transfer"], ["combustion"]],
      [["state-change", "heat-transfer"], ["work-energy", "combustion"]],
      [["refrigerator", "state-change"], ["car-engine", "combustion", "work-energy"], ["energy-conservation", "work-energy"]],
      [["thermodynamics", "car-engine", "refrigerator"], ["wind-turbine", "energy-conservation"], ["solar-panel", "energy-conservation"], ["nuclear-power", "energy-conservation"]],
      [["engineering-thermodynamics", "thermodynamics"], ["renewable-energy-engineering", "wind-turbine", "solar-panel"], ["nuclear-fusion", "nuclear-power"]],
    ],
  },
  {
    id: "light",
    title: "빛과 전파, 통신",
    emoji: "📡",
    description: "빛의 반사와 굴절, 소리의 파동에서 시작해 레이저, 광섬유, 와이파이와 인터넷으로 이어집니다.",
    tiers: [
      [["reflection"], ["light-refraction"], ["sound-wave"]],
      [["lens", "light-refraction"], ["prism", "light-refraction"], ["radio-antenna", "sound-wave"]],
      [["digital-camera", "lens"], ["photoelectric-effect", "prism"], ["laser", "reflection", "prism"], ["noise-cancelling", "sound-wave"], ["wifi-router", "radio-antenna"], ["microwave-tower", "radio-antenna"]],
      [["optical-fiber", "laser"], ["communication-engineering", "wifi-router", "microwave-tower"]],
      [["computer-networks", "optical-fiber", "communication-engineering"]],
    ],
  },
  {
    id: "chem",
    title: "화학 반응과 배터리",
    emoji: "🔋",
    description: "원자와 산·염기에서 출발해 산화·환원, 전지를 거쳐 리튬이온 배터리와 플라스틱으로 갑니다.",
    tiers: [
      [["atom-structure"], ["acid-base"]],
      [["periodic-table", "atom-structure"], ["chemical-bond", "atom-structure"], ["neutralization", "acid-base"]],
      [["oxidation", "chemical-bond", "periodic-table"], ["catalyst", "chemical-bond"], ["chemical-equilibrium", "neutralization"]],
      [["electrolysis", "oxidation"], ["redox-battery", "oxidation"], ["polymer", "catalyst"]],
      [["lithium-ion-battery", "redox-battery"], ["fuel-cell", "redox-battery", "electrolysis"], ["polymer-materials", "polymer"], ["chemical-engineering", "catalyst", "chemical-equilibrium"]],
    ],
  },
  {
    id: "life",
    title: "생명의 설계도",
    emoji: "🧬",
    description: "세포와 광합성에서 시작해 유전, DNA 복제, 분자생물학까지 생명이 작동하는 방식을 따라갑니다.",
    tiers: [
      [["cell-membrane"], ["photosynthesis"]],
      [["osmosis", "cell-membrane"], ["mitosis", "cell-membrane"], ["cellular-respiration", "photosynthesis"]],
      [["genetics-mendel", "mitosis"], ["enzyme", "cellular-respiration"]],
      [["dna", "genetics-mendel"], ["biochemistry", "enzyme"]],
      [["dna-replication", "dna"], ["molecular-biology", "dna", "biochemistry"]],
      [["genetics", "dna-replication"], ["crispr", "dna-replication", "molecular-biology"], ["vaccine", "molecular-biology"]],
    ],
  },
  {
    id: "space",
    title: "지구에서 우주로",
    emoji: "🌌",
    description: "태양계와 지진에서 출발해 판구조, 별의 진화를 거쳐 빅뱅과 우주론까지 갑니다.",
    tiers: [
      [["solar-system"], ["earthquake"]],
      [["seasons", "solar-system"], ["moon-phases", "solar-system"], ["plate-tectonics", "earthquake"]],
      [["moon-tide", "moon-phases"], ["star-universe", "solar-system"], ["volcano", "plate-tectonics"], ["tsunami", "plate-tectonics"]],
      [["stellar-evolution", "star-universe"], ["geology", "volcano"]],
      [["big-bang", "stellar-evolution"], ["astrophysics", "stellar-evolution"]],
      [["cosmology", "big-bang", "astrophysics"]],
    ],
  },
  {
    id: "ai",
    title: "컴퓨터에서 AI까지",
    emoji: "🤖",
    description: "디지털 회로와 수학에서 출발해 알고리즘, 기계학습, 딥러닝을 거쳐 컴퓨터비전과 자연어처리로 갑니다.",
    tiers: [
      [["digital-logic"], ["mathematics"]],
      [["computer-science", "digital-logic"], ["linear-algebra", "mathematics"], ["statistics", "mathematics"]],
      [["data-structures", "computer-science"], ["algorithms", "computer-science"], ["probability-theory", "statistics"]],
      [["machine-learning", "algorithms", "linear-algebra", "probability-theory"]],
      [["deep-learning", "machine-learning"]],
      [["computer-vision", "deep-learning"], ["natural-language-processing", "deep-learning"], ["artificial-intelligence", "deep-learning"]],
    ],
  },
];
