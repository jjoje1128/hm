import { applyEnrichment } from "./enrichments";
import type { Level } from "./levels";

export type Category =
  | "생활가전"
  | "전자·반도체"
  | "에너지"
  | "항공·우주"
  | "기계·물리"
  | "생활·안전"
  | "생물"
  | "화학"
  | "지구과학";

export type { Level };

export type QuizQuestion = {
  question: string;
  options: [string, string, string, string];
  answerIndex: number;
  explanation: string;
};

export type Thing = {
  slug: string;
  name: string;
  category: Category;
  level: Level;
  summary: string;
  steps: [string, string, string];
  everydayLink: string;
  figure: string;
  captions: [string, string, string];
  quiz: [QuizQuestion, QuizQuestion, QuizQuestion];
};

export const CATEGORIES: Category[] = [
  "생활가전",
  "전자·반도체",
  "에너지",
  "항공·우주",
  "기계·물리",
  "생활·안전",
  "생물",
  "화학",
  "지구과학",
];

export const things: Thing[] = [
  {
    slug: "microwave",
    name: "전자레인지",
    category: "생활가전",
    level: "middle",
    summary: "마이크로파가 물 분자를 흔들어 음식 안의 열을 만들어 냅니다.",
    steps: ["전자레인지는 눈에 보이지 않는 전파(마이크로파)를 음식으로 보냅니다. 물 분자가 흔들리면 그 흔들림이 따뜻함으로 바뀝니다.","마그네트론이 마이크로파를 만들고, 금속 벽이 파를 반사해 음식으로 모읍니다. 물 분자는 극성이 있어 파를 따라 돌며 마찰열을 냅니다.","금속은 마이크로파를 반사하고 물·지방은 잘 흡수합니다. 회전판은 열이 한곳에만 몰리지 않게 돕습니다."],
    everydayLink: "컵라면의 물이 먼저 뜨거워지는 것은 물 분자가 마이크로파를 잘 흡수하기 때문입니다.",
    figure: "microwave",
    captions: ["마그네트론이 마이크로파 생성","금속 벽에서 전파 반사","물 분자 진동 → 열"],
    quiz: [
      {
        question: "전자레인지가 음식을 데우는 직접 이유는?",
        options: ["불로 굽기 때문에","물 분자를 흔들어 열을 만들기 때문에","공기가 뜨거워져서","전기가 음식으로 흘러서"],
        answerIndex: 1,
        explanation: "마이크로파가 물 분자를 흔들어 마찰열이 납니다.",
      },
      {
        question: "금속 호일이 위험한 이유는?",
        options: ["물이 증발해서","마이크로파가 반사되며 불꽃이 날 수 있어서","음식이 짜져서","회전판이 멈춰서"],
        answerIndex: 1,
        explanation: "금속은 마이크로파를 강하게 반사해 스파크가 날 수 있습니다.",
      },
      {
        question: "마이크로파를 만드는 부품은?",
        options: ["압축기","마그네트론","증발기","트랜지스터"],
        answerIndex: 1,
        explanation: "마그네트론이 고주파 마이크로파를 만듭니다.",
      }
    ],
  },
  {
    slug: "refrigerator",
    name: "냉장고",
    category: "생활가전",
    level: "middle",
    summary: "냉매가 순환하며 안의 열을 밖으로 퍼내는 열 펌프입니다.",
    steps: ["냉장고는 안을 마법처럼 차갑게 만드는 게 아니라, 안의 열을 밖으로 옮깁니다.","냉매는 압축기→응축기→팽창밸브→증발기를 돌며 상태를 바꿉니다. 증발할 때 안쪽 열을 흡수합니다.","뒷면이 따뜻한 이유는 응축기에서 열을 방출하기 때문입니다."],
    everydayLink: "에어컨 실외기가 뜨거운 것과 같은 원리로 열을 밖으로 보냅니다.",
    figure: "heat-pump",
    captions: ["압축기에서 냉매 압축","응축기에서 열 방출","증발기에서 열 흡수"],
    quiz: [
      {
        question: "냉장고가 시원해지는 기본 방법은?",
        options: ["얼음을 만들어서","안의 열을 밖으로 옮겨서","찬 공기를 끌어와서","전기를 얼음으로 바꿔서"],
        answerIndex: 1,
        explanation: "열 펌프로 내부 열을 밖으로 내보냅니다.",
      },
      {
        question: "안쪽 열을 흡수하는 단계는?",
        options: ["압축기","응축기","팽창밸브","증발기"],
        answerIndex: 3,
        explanation: "증발기에서 냉매가 증발하며 열을 흡수합니다.",
      },
      {
        question: "뒷면이 따뜻한 까닭은?",
        options: ["고장","응축기에서 열 방출","조명","단열 부족"],
        answerIndex: 1,
        explanation: "응축기가 열을 버립니다.",
      }
    ],
  },
  {
    slug: "air-conditioner",
    name: "에어컨",
    category: "생활가전",
    level: "middle",
    summary: "냉장고와 같이 냉매로 실내 열을 실외로 옮깁니다.",
    steps: ["에어컨은 방의 열을 밖으로 옮깁니다. 선풍기처럼 바람만 부는 장치가 아닙니다.","실내 증발기가 열을 흡수하고, 실외 응축기가 열을 버립니다.","차가운 면에서 수증기가 응결되어 제습도 함께 됩니다."],
    everydayLink: "실외기에서 나오는 뜨거운 바람이 방에서 빼낸 열입니다.",
    figure: "heat-pump",
    captions: ["실내 증발기: 열 흡수","압축기: 냉매 순환","실외 응축기: 열 방출"],
    quiz: [
      {
        question: "에어컨이 시원하게 하는 방법은?",
        options: ["바깥 찬공기 유입","안의 열을 실외로 이동","얼음 생성","산소 증가"],
        answerIndex: 1,
        explanation: "냉매 순환으로 열을 실외로 보냅니다.",
      },
      {
        question: "실외기가 뜨거운 이유는?",
        options: ["고장","응축기 열 방출","태양만","소음"],
        answerIndex: 1,
        explanation: "압축된 냉매가 실외에서 열을 버립니다.",
      },
      {
        question: "물이 생기는 이유는?",
        options: ["비 샘","수증기 응결","냉매가 물로 변함","필터 용해"],
        answerIndex: 1,
        explanation: "제습 과정에서 응결수가 생깁니다.",
      }
    ],
  },
  {
    slug: "washing-machine",
    name: "세탁기",
    category: "생활가전",
    level: "middle",
    summary: "물·세제·회전으로 때를 풀어내고 원심력으로 탈수합니다.",
    steps: ["드럼이 옷을 들어 올렸다 떨어뜨리며 비비고 두드리는 효과를 냅니다.","세제는 기름때를 물과 잘 섞이게 돕는 다리 역할을 합니다.","탈수 때는 빠른 회전의 원심력으로 물을 바깥으로 밀어냅니다."],
    everydayLink: "손빨래의 비비고 짜기를 드럼 회전과 탈수가 대신합니다.",
    figure: "drum",
    captions: ["드럼 회전으로 옷감 마찰","물·세제가 때 분리","탈수: 원심력으로 물 배출"],
    quiz: [
      {
        question: "세탁의 핵심 움직임은?",
        options: ["얼리기","비비고 두드리기","전기 흘리기","바람만"],
        answerIndex: 1,
        explanation: "회전으로 옷과 물이 충돌하며 때가 빠집니다.",
      },
      {
        question: "탈수 원리도?",
        options: ["중력만","원심력","자석","진공"],
        answerIndex: 1,
        explanation: "원심력이 물을 바깥으로 밀어냅니다.",
      },
      {
        question: "세제의 역할은?",
        options: ["물 냉각","기름때를 물에 섞이게 함","드럼 용해","발전"],
        answerIndex: 1,
        explanation: "계면활성 작용으로 때를 씻어냅니다.",
      }
    ],
  },
  {
    slug: "vacuum-cleaner",
    name: "청소기",
    category: "생활가전",
    level: "middle",
    summary: "팬이 기압 차를 만들어 먼지와 공기를 빨아들입니다.",
    steps: ["팬이 공기를 내보내면 안쪽 기압이 낮아져 바깥 공기가 먼지를 데리고 들어옵니다.","좁은 흡입구에서 유속이 빨라져 작은 입자도 잘 딸려 옵니다.","필터가 먼지를 가두고 비교적 깨끗한 공기만 배출합니다."],
    everydayLink: "빨대로 음료를 마실 때처럼 기압을 낮춰 물질을 끌어올립니다.",
    figure: "suction",
    captions: ["팬이 공기 배출","내부 저기압 형성","먼지·공기가 흡입구로 유입"],
    quiz: [
      {
        question: "흡입의 핵심은?",
        options: ["자력","기압 차","물 세척","연소"],
        answerIndex: 1,
        explanation: "팬으로 만든 기압 차가 흡입을 만듭니다.",
      },
      {
        question: "흡입구가 막히면?",
        options: ["더 세짐","기압 차가 줄어 약해짐","먼지 감소","소음 감소만"],
        answerIndex: 1,
        explanation: "공기 흐름이 줄면 흡입력이 떨어집니다.",
      },
      {
        question: "필터 역할은?",
        options: ["냉각","먼지 포집","발색","충전"],
        answerIndex: 1,
        explanation: "입자를 걸러 배출 공기를 깨끗하게 합니다.",
      }
    ],
  },
  {
    slug: "hair-dryer",
    name: "헤어드라이어",
    category: "생활가전",
    level: "elementary",
    summary: "열선으로 데운 공기를 팬이 불어 물 증발을 돕습니다.",
    steps: ["팬이 공기를 앞으로 밀어내고, 열선이 그 공기를 따뜻하게 만듭니다.","따뜻한 공기는 머리카락 표면의 물 분자가 더 빨리 증발하도록 돕습니다.","너무 가까운 고온은 모발을 손상시킬 수 있어 거리와 온도 조절이 중요합니다."],
    everydayLink: "젖은 빨래를 따뜻한 바람 아래에 두면 더 빨리 마르는 것과 같습니다.",
    figure: "heater-fan",
    captions: ["흡입된 공기","열선으로 가열","따뜻한 바람이 수분 증발"],
    quiz: [
      {
        question: "드라이어가 말리는 원리는?",
        options: ["얼리기","따뜻한 바람으로 증발 촉진","전기로 물 분해","자석"],
        answerIndex: 1,
        explanation: "가열 공기가 물의 증발을 빠르게 합니다.",
      },
      {
        question: "열선의 역할은?",
        options: ["소음","공기 가열","물 생성","전파"],
        answerIndex: 1,
        explanation: "전기저항으로 열을 내 공기를 데웁니다.",
      },
      {
        question: "팬의 역할은?",
        options: ["충전","공기 흐름 만들기","색 변경","저울"],
        answerIndex: 1,
        explanation: "공기를 열선 지나 머리카락으로 보냅니다.",
      }
    ],
  },
  {
    slug: "induction-cooktop",
    name: "인덕션",
    category: "생활가전",
    level: "middle",
    summary: "자기장 변화가 냄비 금속에 전류를 일으켜 냄비 자체가 뜨거워집니다.",
    steps: ["인덕션 판 아래 코일에 빠르게 변하는 전류가 흐르면 자기장이 요동칩니다.","그 자기장이 냄비 바닥에 소용돌이 전류(와전류)를 만들고, 저항으로 열이 납니다.","유리판은 잘 안 뜨겁고 냄비가 먼저 뜨거워집니다. 자성 금속 냄비가 필요합니다."],
    everydayLink: "변압기 원리와 비슷하게, 자기장으로 ‘만지지 않고’ 에너지가 전달됩니다.",
    figure: "induction",
    captions: ["코일의 변하는 자기장","냄비 속 와전류","저항열로 조리"],
    quiz: [
      {
        question: "인덕션이 가열하는 대상은?",
        options: ["유리판만","냄비 금속에 생긴 전류","공기만","물 자체 전파"],
        answerIndex: 1,
        explanation: "와전류의 저항열이 냄비를 가열합니다.",
      },
      {
        question: "왜 특정 냄비만 될까?",
        options: ["색깔","자성·도체 성질이 필요해서","무게","손잡이"],
        answerIndex: 1,
        explanation: "자기장에 반응하는 금속이어야 와전류가 생깁니다.",
      },
      {
        question: "판이 비교적 덜 뜨거운 이유는?",
        options: ["고장","열이 주로 냄비에서 나서","냉각수","팬"],
        answerIndex: 1,
        explanation: "가열이 냄비에서 일어나 판은 간접적으로만 따뜻합니다.",
      }
    ],
  },
  {
    slug: "toaster",
    name: "토스터",
    category: "생활가전",
    level: "elementary",
    summary: "열선이 빵 표면을 복사열로 굽고 타이머가 시간을 조절합니다.",
    steps: ["니크롬 같은 열선에 전기가 흐르면 빨갛게 달아오르며 복사열을 냅니다.","빵 표면의 수분과 당분이 열을 받아 갈색으로 변하는 반응이 일어납니다.","타이머나 센서가 끝나면 스프링이 빵을 밀어 올려 과열을 막습니다."],
    everydayLink: "캠프파이어 앞에서 마시멜로가 갈색 되는 것과 비슷한 표면 가열입니다.",
    figure: "heater-fan",
    captions: ["열선의 복사열","빵 표면 갈변","타이머·스프링으로 배출"],
    quiz: [
      {
        question: "토스터의 열은 주로?",
        options: ["바람","열선 복사열","마이크로파","마찰"],
        answerIndex: 1,
        explanation: "달궈진 열선이 복사열로 빵을 굽습니다.",
      },
      {
        question: "빵이 갈색이 되는 까닭은?",
        options: ["페인트","열에 의한 갈변 반응","곰팡이","전기 색"],
        answerIndex: 1,
        explanation: "표면 성분과 열의 화학·물리 변화입니다.",
      },
      {
        question: "끝나면 빵이 올라오는 이유는?",
        options: ["자석 반발만","스프링·래치 해제","바람","부력"],
        answerIndex: 1,
        explanation: "타이머가 잠금을 풀어 스프링이 밀어 올립니다.",
      }
    ],
  },
  {
    slug: "lithium-ion-battery",
    name: "리튬이온 배터리",
    category: "에너지",
    level: "high",
    summary: "리튬 이온이 양극과 음극 사이를 오가며 전기를 담고 꺼냅니다.",
    steps: ["이온이 한쪽에 많이 모이면 충전된 상태입니다.","방전 때 이온은 음극→양극, 전자는 전선으로 흘러 기기를 動か입니다.","전해질은 이온만 통과시켜 전자가 회로로만 흐르게 합니다."],
    everydayLink: "충전 아이콘이 차는 것은 이온이 음극 쪽으로 다시 모이는 과정입니다.",
    figure: "battery",
    captions: ["음극·양극과 전해질","방전: 이온·전자 이동","충전: 이온 복귀"],
    quiz: [
      {
        question: "방전 시 리튬 이온 이동은?",
        options: ["양극→음극","음극→양극","밖으로","정지"],
        answerIndex: 1,
        explanation: "방전 때 음극에서 양극으로 이동합니다.",
      },
      {
        question: "전해질 역할은?",
        options: ["전자만 통과","이온만 통과·전자 차단","열만","발광"],
        answerIndex: 1,
        explanation: "이온은 전해질, 전자는 회로로 흐릅니다.",
      },
      {
        question: "충전 때 일어나는 일은?",
        options: ["이온이 음극으로 모임","물 생성","양극 소멸","전자 소멸"],
        answerIndex: 0,
        explanation: "충전기가 이온을 음극으로 되돌립니다.",
      }
    ],
  },
  {
    slug: "solar-panel",
    name: "태양광 패널",
    category: "에너지",
    level: "high",
    summary: "햇빛이 반도체에서 전자를 밀어 전류를 만듭니다.",
    steps: ["빛 알갱이가 반도체 속 전자에 에너지를 줍니다.","성질이 다른 층이 전자를 한쪽으로 흐르게 해 전류가 됩니다.","인버터가 직류를 가정용 교류로 바꿉니다."],
    everydayLink: "태양광 계산기도 같은 원리로 빛만으로 동작합니다.",
    figure: "solar",
    captions: ["태양광 입사","반도체에서 전자 분리","전극으로 전류 출력"],
    quiz: [
      {
        question: "전기가 생기는 출발점은?",
        options: ["바람","빛이 전자를 움직이게 함","낙하수","석탄"],
        answerIndex: 1,
        explanation: "광전 효과로 전자가 흘러 전류가 됩니다.",
      },
      {
        question: "인버터 역할은?",
        options: ["세척","직류→교류 변환","집광만","방풍"],
        answerIndex: 1,
        explanation: "가정은 교류를 사용합니다.",
      },
      {
        question: "흐린 날 출력이 주는 이유는?",
        options: ["잠","빛 에너지 감소","전선 용해","색 변화"],
        answerIndex: 1,
        explanation: "입사 광량이 줄면 전류가 줄니다.",
      }
    ],
  },
  {
    slug: "wind-turbine",
    name: "풍력 발전기",
    category: "에너지",
    level: "high",
    summary: "바람이 날개를 돌리면 발전기가 전기를 만듭니다.",
    steps: ["날개가 바람의 운동 에너지를 회전으로 바꿉니다.","회전이 발전기의 자석과 코일을 상대적으로 움직여 전류를 유도합니다.","강풍 때는 날개 각도를 바꾸거나 정지해 기계를 보호합니다."],
    everydayLink: "자전거 발전 라이트를 손으로 돌리면 불이 켜지는 것과 같습니다.",
    figure: "wind",
    captions: ["바람 → 날개 회전","증속·발전기","전자기 유도로 전기"],
    quiz: [
      {
        question: "전기 생성의 핵심은?",
        options: ["가열","회전으로 발전기 구동","집열","음향"],
        answerIndex: 1,
        explanation: "회전이 전자기 유도를 일으킵니다.",
      },
      {
        question: "강풍에 멈추는 이유는?",
        options: ["취미","과속·파손 방지","투명화","조류"],
        answerIndex: 1,
        explanation: "안전 제어로 기계를 보호합니다.",
      },
      {
        question: "날개 형상이 중요한 까닭은?",
        options: ["미관만","양력으로 효율적 회전","소음만","우산"],
        answerIndex: 1,
        explanation: "공기역학이 토크를 만듭니다.",
      }
    ],
  },
  {
    slug: "transformer",
    name: "변압기",
    category: "에너지",
    level: "middle",
    summary: "자기장으로 전압을 높이거나 낮춰 전기를 멀리 보냅니다.",
    steps: ["교류가 한쪽 코일을 흐르면 철심에 변하는 자기장이 생깁니다.","다른쪽 코일이 그 자기장 변화를 받아 다른 전압의 전기를 유도합니다.","감은 횟수 비로 전압을 조절합니다. 송전은 고압으로 보내 손실을 줄입니다."],
    everydayLink: "휴대폰 충전기 안의 작은 변압·변환 회로가 전압을 맞춰 줍니다.",
    figure: "transformer",
    captions: ["1차 코일: 자기장 생성","철심: 자기 경로","2차 코일: 전압 변환"],
    quiz: [
      {
        question: "변압기가 주로 다루는 전류는?",
        options: ["직류만","교류","정적 전하만","빛"],
        answerIndex: 1,
        explanation: "변하는 자기장이 필요해 교류에 쓰입니다.",
      },
      {
        question: "전압을 바꾸는 핵심은?",
        options: ["색깔","코일 감은 수 비","무게","팬"],
        answerIndex: 1,
        explanation: "권선비에 따라 전압이 변합니다.",
      },
      {
        question: "멀리 보낼 때 고압을 쓰는 이유는?",
        options: ["위험해서","전류를 줄여 손실 감소","예쁘게","소음"],
        answerIndex: 1,
        explanation: "같은 전력이면 전압↑ 전류↓로 저항 손실이 줄습니다.",
      }
    ],
  },
  {
    slug: "electric-motor",
    name: "전기 모터",
    category: "기계·물리",
    level: "middle",
    summary: "전류와 자기장의 힘으로 축을 회전시켜 일을 합니다.",
    steps: ["코일에 전류가 흐르면 자기장이 생기고, 주변 자석과 밀고 당깁니다.","그 힘이 회전력(토크)이 되어 축이 돕니다.","선풍기·세탁기·전기차까지 같은 원리의 모터가 들어 있습니다."],
    everydayLink: "장난감 자동차 안의 작은 모터도 전류로 바퀴를 돌립니다.",
    figure: "motor",
    captions: ["고정 자석(또는 전자석)","전류가 흐르는 코일","축 회전으로 일"],
    quiz: [
      {
        question: "모터가 도는 힘은?",
        options: ["중력만","전류·자기장의 힘","냄새","소리"],
        answerIndex: 1,
        explanation: "전자기력이 토크를 만듭니다.",
      },
      {
        question: "코일에 전류를 흘리면?",
        options: ["자기장 발생","물 생성","냉각만","투명"],
        answerIndex: 0,
        explanation: "전류는 자기장을 동반합니다.",
      },
      {
        question: "모터의 회전축이 하는 일은?",
        options: ["장식","기계적 일로 전달","발광만","충전만"],
        answerIndex: 1,
        explanation: "회전 운동이 팬·바퀴 등을 움직입니다.",
      }
    ],
  },
  {
    slug: "generator",
    name: "발전기",
    category: "에너지",
    level: "middle",
    summary: "운동으로 자석과 코일을 상대적으로 움직여 전기를 유도합니다.",
    steps: ["코일 근처에서 자기장이 변하면 전기가 유도됩니다.","물·바람·증기가 터빈을 돌리면 그 회전이 발전기를 구동합니다.","모터와 반대로, 운동→전기 방향의 변환입니다."],
    everydayLink: "손으로 돌리는 손전등도 작은 발전기 원리입니다.",
    figure: "motor",
    captions: ["외부 힘으로 회전","자석·코일 상대 운동","유도 전류 출력"],
    quiz: [
      {
        question: "발전기의 기본 원리는?",
        options: ["화학 연소만","전자기 유도","부력","굴절"],
        answerIndex: 1,
        explanation: "자기장 변화로 전류가 유도됩니다.",
      },
      {
        question: "터빈의 역할은?",
        options: ["장식","유체의 힘을 회전으로","냉각수만","표시"],
        answerIndex: 1,
        explanation: "물·증기·바람이 터빈을 돌립니다.",
      },
      {
        question: "모터와 발전기의 관계는?",
        options: ["무관","에너지 변환 방향이 반대에 가까움","항상 동일","소리만"],
        answerIndex: 1,
        explanation: "전기↔운동 변환의 대칭적 장치입니다.",
      }
    ],
  },
  {
    slug: "transistor",
    name: "반도체(트랜지스터)",
    category: "전자·반도체",
    level: "high",
    summary: "작은 전압으로 큰 전류의 흐름을 켜고 끄는 전자 스위치입니다.",
    steps: ["게이트에 신호를 주면 채널이 열려 전류가 흐를 수 있습니다.","소스·드레인·게이트 구조가 수도꼭지처럼 흐름을 조절합니다.","수많은 트랜지스터가 0과 1로 계산과 기억을 만듭니다."],
    everydayLink: "게임기 버튼을 누르는 순간 칩 속 트랜지스터가 빠르게 전환됩니다.",
    figure: "transistor",
    captions: ["게이트: 제어","채널 개폐","소스→드레인 전류"],
    quiz: [
      {
        question: "게이트를 수도꼭지에 비유하면?",
        options: ["물줄기","손잡이","벽","요금"],
        answerIndex: 1,
        explanation: "게이트가 채널을 열고 닫습니다.",
      },
      {
        question: "게이트 전압을 충분하면?",
        options: ["채널 닫힘","채널 열려 전류","충전만","냉각"],
        answerIndex: 1,
        explanation: "채널이 열려 전류가 흐릅니다.",
      },
      {
        question: "디지털 계산에 쓰이는 이유는?",
        options: ["색","켜짐/꺼짐 표현","소리","무게"],
        answerIndex: 1,
        explanation: "스위치 상태가 논리 비트가 됩니다.",
      }
    ],
  },
  {
    slug: "led",
    name: "LED",
    category: "전자·반도체",
    level: "high",
    summary: "반도체에서 전자가 에너지 자리를 바꾸며 빛을 냅니다.",
    steps: ["전자가 높은 에너지에서 낮은 곳으로 떨어질 때 남는 에너지가 빛입니다.","재료의 에너지 간격이 색을 정합니다.","백열등보다 열이 적고 효율이 높습니다."],
    everydayLink: "휴대폰 화면과 가로등에도 LED가 쓰입니다.",
    figure: "led",
    captions: ["반도체 접합","전자 에너지 전이","빛 방출"],
    quiz: [
      {
        question: "LED가 빛나는 이유는?",
        options: ["금속 용융","전자 에너지 전이","가스 폭발","거울"],
        answerIndex: 1,
        explanation: "전이 에너지가 빛으로 나옵니다.",
      },
      {
        question: "색이 다른 까닭은?",
        options: ["유리 두께","재료 에너지 간격","전선 길이","스위치"],
        answerIndex: 1,
        explanation: "간격에 따라 파장(색)이 달라집니다.",
      },
      {
        question: "전류를 키우면?",
        options: ["꺼짐","더 밝아짐","색만 변함","무거워짐"],
        answerIndex: 1,
        explanation: "발광 전자 수가 늘어 밝아집니다.",
      }
    ],
  },
  {
    slug: "touchscreen",
    name: "스마트폰 터치스크린",
    category: "전자·반도체",
    level: "high",
    summary: "손가락이 닿으면 정전용량이 바뀌어 위치를 알아챕니다.",
    steps: ["투명 전극 격자 위에 손가락(도체)이 오면 전기적 성질이 변합니다.","컨트롤러가 변화를 읽어 좌표를 계산합니다.","멀티터치는 여러 지점의 변화를 동시에 추적합니다."],
    everydayLink: "두꺼운 장갑이 잘 안 되는 이유는 전도 영향이 가려지기 때문입니다.",
    figure: "touch",
    captions: ["투명 전극 격자","손가락으로 정전용량 변화","좌표 계산"],
    quiz: [
      {
        question: "감지 핵심은?",
        options: ["압력만","정전용량 변화","온도","소리"],
        answerIndex: 1,
        explanation: "정전용량 변화로 위치를 압니다.",
      },
      {
        question: "플라스틱 펜이 약한 이유는?",
        options: ["가벼움","전도성 약함","투명","짧음"],
        answerIndex: 1,
        explanation: "전기적 변화가 작습니다.",
      },
      {
        question: "격자 전극의 이유는?",
        options: ["밝히기","행·열로 좌표 찾기","냉각","음향"],
        answerIndex: 1,
        explanation: "교차점 변화로 X·Y를 계산합니다.",
      }
    ],
  },
  {
    slug: "speaker",
    name: "스피커",
    category: "전자·반도체",
    level: "middle",
    summary: "전기 신호가 코일·자석으로 진동판을 움직여 소리가 됩니다.",
    steps: ["소리는 공기의 떨림입니다.","전류가 코일을 흐르면 자석과 밀어 당겨 진동판이 앞뒤로 움직입니다.","빠른 진동은 높은음, 큰 움직임은 큰 소리입니다."],
    everydayLink: "북면이 떨려 소리가 나듯 전기로 떨림을 만듭니다.",
    figure: "speaker",
    captions: ["자석과 보이스 코일","진동판 전후 운동","공기 진동 = 소리"],
    quiz: [
      {
        question: "소리의 마지막 단계는?",
        options: ["발광","진동판이 공기 흔들기","물 끓이기","전파만"],
        answerIndex: 1,
        explanation: "공기 압력 변화가 소리입니다.",
      },
      {
        question: "코일·자석의 역할은?",
        options: ["열만","전류에 따라 진동판 구동","색","충전"],
        answerIndex: 1,
        explanation: "전자기력으로 기계 진동을 만듭니다.",
      },
      {
        question: "진동이 빨라지면?",
        options: ["낮아짐","음높이 상승","무조건 작아짐","전원 off"],
        answerIndex: 1,
        explanation: "주파수가 음높이를 정합니다.",
      }
    ],
  },
  {
    slug: "wifi-router",
    name: "와이파이 공유기",
    category: "전자·반도체",
    level: "high",
    summary: "라디오파에 데이터를 실어 기기와 무선으로 연결합니다.",
    steps: ["공유기가 정보를 전파에 실어 보내고 기기가 받아 해석합니다.","전파의 세기·위상 등을 바꿔 0과 1을 담습니다.","벽·거리는 신호를 약하게 만들고, 비밀번호는 무단 접속을 막습니다."],
    everydayLink: "라디오가 방송을 받듯 휴대폰이 공유기 전파를 받습니다.",
    figure: "radio",
    captions: ["데이터 → 전파 변조","안테나 송수신","기기에서 복조"],
    quiz: [
      {
        question: "전달 매개는?",
        options: ["전선만","라디오파","소리","냄새"],
        answerIndex: 1,
        explanation: "무선 전파로 통신합니다.",
      },
      {
        question: "벽이 많으면 약한 이유?",
        options: ["비번","흡수·반사로 세기 감소","화면","배터리"],
        answerIndex: 1,
        explanation: "장애물이 전파를 약화합니다.",
      },
      {
        question: "비밀번호 역할은?",
        options: ["세기 증가","인증·암호화 보호","색","발전"],
        answerIndex: 1,
        explanation: "허가된 기기만 접속하게 합니다.",
      }
    ],
  },
  {
    slug: "digital-camera",
    name: "디지털 카메라",
    category: "전자·반도체",
    level: "high",
    summary: "렌즈가 모은 빛이 센서 화소에서 전기 신호로 바뀝니다.",
    steps: ["렌즈가 센서에 상을 맺히게 합니다.","각 화소가 받은 빛에 비례해 전하를 만듭니다.","컬러 필터로 RGB를 나눠 색을 재구성합니다."],
    everydayLink: "휴대폰 카메라도 같은 센서 원리입니다.",
    figure: "camera",
    captions: ["렌즈로 집광·결상","이미지 센서 화소","디지털 신호 저장"],
    quiz: [
      {
        question: "기록의 핵심 부품은?",
        options: ["배터리만","이미지 센서","스피커","안테나"],
        answerIndex: 1,
        explanation: "화소가 빛을 전기로 바꿉니다.",
      },
      {
        question: "렌즈 역할은?",
        options: ["음향","상을 센서에 맺힘","발전","와이파이"],
        answerIndex: 1,
        explanation: "빛을 굴절시켜 초점을 맞춥니다.",
      },
      {
        question: "색 표현에 쓰이는 것은?",
        options: ["컬러 필터","물탱크","나침반","팬만"],
        answerIndex: 0,
        explanation: "RGB 필터 배열로 색을 나눕니다.",
      }
    ],
  },
  {
    slug: "optical-fiber",
    name: "광섬유",
    category: "전자·반도체",
    level: "high",
    summary: "빛이 섬유 안에서 전반사되며 아주 빠르게 정보를 전달합니다.",
    steps: ["중심(코어)과 겉(클래딩)의 굴절률 차이로 빛이 밖으로 잘 안 셉니다.","빛 펄스의 on/off나 변조로 데이터를 실어 보냅니다.","전기 신호보다 손실이 적고 멀리·빠르게 보낼 수 있습니다."],
    everydayLink: "집 인터넷이 ‘광랜’이면 멀리서 온 빛 신호가 데이터로 바뀝니다.",
    figure: "fiber",
    captions: ["코어로 진행하는 빛","전반사로 가둠","수신부에서 전기 신호 변환"],
    quiz: [
      {
        question: "빛이 새지 않고 가는 이유는?",
        options: ["자석","전반사","중력","소리"],
        answerIndex: 1,
        explanation: "코어·클래딩 경계에서 전반사가 일어납니다.",
      },
      {
        question: "광섬유가 유리한 점은?",
        options: ["무거움","고속·저손실 전송","항상 가시광만","발열 큼"],
        answerIndex: 1,
        explanation: "장거리 고속 통신에 유리합니다.",
      },
      {
        question: "데이터는 무엇에 실리나요?",
        options: ["냄새","빛 신호의 변화","바람","온도만"],
        answerIndex: 1,
        explanation: "광 펄스·변조가 비트를 담습니다.",
      }
    ],
  },
  {
    slug: "hard-disk",
    name: "하드디스크",
    category: "전자·반도체",
    level: "high",
    summary: "자성 원판에 자석 방향으로 0과 1을 기록해 데이터를 보관합니다.",
    steps: ["원판이 빠르게 돌고 헤드가 아주 가까이에서 자기 패턴을 읽습니다.","쓸 때는 헤드가 자기장을 바꿔 작은 자석처럼 방향을 남깁니다.","SSD와 달리 기계적 회전이 있어 충격에 더 민감할 수 있습니다."],
    everydayLink: "카세트테이프에 자성으로 소리를 담던 것과 비슷한 자기 기록입니다.",
    figure: "disk",
    captions: ["회전 플래터","자기 헤드 읽기/쓰기","트랙에 비트 저장"],
    quiz: [
      {
        question: "HDD 저장 방식은?",
        options: ["향수만","자기 패턴","종이","물"],
        answerIndex: 1,
        explanation: "자화 방향으로 비트를 기록합니다.",
      },
      {
        question: "플래터의 역할은?",
        options: ["냉각만","데이터 담는 원판","스피커","안테나"],
        answerIndex: 1,
        explanation: "자성 원판에 정보가 남습니다.",
      },
      {
        question: "헤드가 하는 일은?",
        options: ["장식","자기 신호 읽기·쓰기","발전","가습"],
        answerIndex: 1,
        explanation: "자기장을 읽거나 바꿔 기록합니다.",
      }
    ],
  },
  {
    slug: "power-strip",
    name: "멀티탭",
    category: "생활·안전",
    level: "middle",
    summary: "하나의 콘센트 전력을 여러 갈래로 나누되, 과전류면 위험해집니다.",
    steps: ["멀티탭은 전선으로 플러그를 여러 소켓에 병렬 연결합니다.","각 기기의 전류가 합쳐져 같은 전선으로 흐릅니다.","정격보다 큰 전류가 흐르면 열이 나 화재 위험이 있어 차단·정격 준수가 중요합니다."],
    everydayLink: "호스 하나로 여러 갈래에 물을 나누면 수압이 약해지듯, 전류도 합쳐집니다.",
    figure: "power-strip",
    captions: ["입력 플러그·전선","병렬 분기 소켓","과전류 시 발열 위험"],
    quiz: [
      {
        question: "멀티탭의 기본 연결은?",
        options: ["직렬만","병렬 분기","무선만","광학"],
        answerIndex: 1,
        explanation: "소켓들이 전원에 병렬로 연결됩니다.",
      },
      {
        question: "여러 기기를 쓰면?",
        options: ["전류가 합쳐짐","전류가 항상 줄음","전압이 0","무변화"],
        answerIndex: 0,
        explanation: "총 전류는 대략 합입니다.",
      },
      {
        question: "과부하가 위험한 이유는?",
        options: ["예쁨","전선 과열·화재","소리","향"],
        answerIndex: 1,
        explanation: "저항 발열로 위험해질 수 있습니다.",
      }
    ],
  },
  {
    slug: "circuit-breaker",
    name: "차단기(두꺼비집)",
    category: "생활·안전",
    level: "middle",
    summary: "너무 큰 전류가 흐르면 회로를 끊어 전선과 기기를 보호합니다.",
    steps: ["평소에는 스위치가 닫혀 전기가 흐릅니다.","과전류·누전을 감지하면 내부 장치가 접점을 엽니다.","열이 나는 바이메탈이나 자기 트립, 전자식 감지 등 방식이 있습니다."],
    everydayLink: "수도 밸브가 새면 잠그듯, 이상 전류 때 전기를 잠급니다.",
    figure: "breaker",
    captions: ["정상 통전 접점","과전류 감지","접점 개방으로 차단"],
    quiz: [
      {
        question: "차단기의 주된 목적은?",
        options: ["밝게","과전류·위험 시 회로 차단","음악","냉각"],
        answerIndex: 1,
        explanation: "보호 장치입니다.",
      },
      {
        question: "차단되면 일어나는 일은?",
        options: ["전압 상승만","회로가 열려 전류 중단","자동 충전","가스"],
        answerIndex: 1,
        explanation: "접점이 열려 흐름이 끊깁니다.",
      },
      {
        question: "누전 차단이 중요한 이유는?",
        options: ["미관","감전·화재 위험 감소","속도","색"],
        answerIndex: 1,
        explanation: "원치 않는 경로의 전류를 막아 안전을 지킵니다.",
      }
    ],
  },
  {
    slug: "fuse",
    name: "퓨즈",
    category: "생활·안전",
    level: "middle",
    summary: "과전류에 녹아 끊어지는 희생 부품으로 회로를 보호합니다.",
    steps: ["가는 금속선이 평소 전류는 견딥니다.","너무 큰 전류가 흐르면 열이 나 선이 녹아 회로가 끊깁니다.","한 번 작동하면 교체가 필요한 소모형 보호 부품입니다."],
    everydayLink: "약한 다리가 무너져 큰 사고를 막는 ‘희생 구간’과 비슷합니다.",
    figure: "breaker",
    captions: ["퓨즈 엘리먼트","과전류로 발열","용단으로 회로 개방"],
    quiz: [
      {
        question: "퓨즈가 막는 것은?",
        options: ["향","과전류 피해","빛","소리"],
        answerIndex: 1,
        explanation: "녹아 끊어져 과전류를 차단합니다.",
      },
      {
        question: "작동 후 보통은?",
        options: ["자동 복구","교체 필요","더 두꺼워짐","발전"],
        answerIndex: 1,
        explanation: "대부분 일회성입니다.",
      },
      {
        question: "평소에 견디는 것은?",
        options: ["무한 전류","정격 이하 전류","물만","진공"],
        answerIndex: 1,
        explanation: "정격 전류까지는 통전합니다.",
      }
    ],
  },
  {
    slug: "fire-extinguisher",
    name: "소화기",
    category: "생활·안전",
    level: "elementary",
    summary: "불의 연료·산소·열 중 하나를 막아 연소를 끊습니다.",
    steps: ["불은 연료, 산소, 열이 함께일 때 유지됩니다.","소화기는 약제나 가스로 산소를 차단하거나 냉각·연쇄반응을 끊습니다.","화재 종류(기름·전기 등)에 맞는 소화기를 쓰는 것이 중요합니다."],
    everydayLink: "촛불을 컵으로 덮으면 산소가 줄어 꺼지는 것과 같습니다.",
    figure: "extinguisher",
    captions: ["압력 용기와 약제","노즐로 방출","연소 삼각형 차단"],
    quiz: [
      {
        question: "불을 끄려면?",
        options: ["연료·산소·열 중 방해","소리 지르기","전기 키우기","문 열기만"],
        answerIndex: 0,
        explanation: "연소 조건을 끊습니다.",
      },
      {
        question: "소화기가 하는 일?",
        options: ["불 키우기","약제로 연소 억제","발전","가습"],
        answerIndex: 1,
        explanation: "산소 차단·냉각 등으로 끕니다.",
      },
      {
        question: "종류를 맞춰야 하는 이유는?",
        options: ["색","화재 유형별 위험·효과가 다름","무게만","브랜드"],
        answerIndex: 1,
        explanation: "유류·전기 화재 등에 맞는 약제가 다릅니다.",
      }
    ],
  },
  {
    slug: "seatbelt",
    name: "안전벨트",
    category: "생활·안전",
    level: "elementary",
    summary: "급정거 때 몸이 관성으로 튀어나가지 않게 힘을 분산합니다.",
    steps: ["움직이는 몸은 계속 가려는 관성(관성)이 있습니다.","벨트가 몸을 좌석에 묶어 충격을 넓은 면으로 나눕니다.","프리텐셔너·리미터 등이 충돌 시 더 적극적으로 조이거나 힘을 조절합니다."],
    everydayLink: "버스가 갑자기 멈추면 몸이 앞으로 쏠리는 바로 그 관성을 막습니다.",
    figure: "safety",
    captions: ["관성으로 전진하려는 몸","벨트가 구속","충격 하중 분산"],
    quiz: [
      {
        question: "안전벨트가 막는 현상은?",
        options: ["관성으로 튀어나감","연료 감소","와이파이","소음만"],
        answerIndex: 0,
        explanation: "충돌·급정거 때 관성을 억제합니다.",
      },
      {
        question: "넓은 벨트가 좋은 이유는?",
        options: ["예쁨","압력을 분산","무거움","색"],
        answerIndex: 1,
        explanation: "같은 힘을 넓은 면적에 나눠 부상을 줄입니다.",
      },
      {
        question: "착용하지 않으면?",
        options: ["항상 안전","충돌 시 큰 위험","연비 상승","자동 비행"],
        answerIndex: 1,
        explanation: "몸이 차량 구조물과 강하게 충돌할 수 있습니다.",
      }
    ],
  },
  {
    slug: "airbag",
    name: "에어백",
    category: "생활·안전",
    level: "middle",
    summary: "충돌을 감지하면 아주 빠르게 가스를 채워 쿠션을 만듭니다.",
    steps: ["센서가 급격한 감속을 감지합니다.","점화 장치가 가스 발생제를 작동시켜 백을 팽창시킵니다.","몸이 백에 부딪히며 속도가 서서히 줄고, 가스가 빠지며 충격을 흡수합니다."],
    everydayLink: "높은 곳에서 두꺼운 매트로 받는 것처럼 ‘멈추는 시간’을 늘립니다.",
    figure: "safety",
    captions: ["충돌 센서","가스 급팽창","쿠션으로 충격 완화"],
    quiz: [
      {
        question: "에어백이 켜지는 계기는?",
        options: ["음악","충돌·급감속 감지","날씨","라디오"],
        answerIndex: 1,
        explanation: "센서가 위험 충격을 판단합니다.",
      },
      {
        question: "보호 원리는?",
        options: ["더 세게 밀기","접촉 시간을 늘려 충격 완화","투명화","냉각"],
        answerIndex: 1,
        explanation: "힘을 시간과 면적으로 분산합니다.",
      },
      {
        question: "벨트와 함께 쓰는 이유는?",
        options: ["무관","위치를 잡아 에어백 효과를 높임","장식","충전"],
        answerIndex: 1,
        explanation: "벨트가 몸을 올바른 위치에 둡니다.",
      }
    ],
  },
  {
    slug: "airplane-wing",
    name: "비행기 날개(양력)",
    category: "항공·우주",
    level: "high",
    summary: "날개가 공기를 아래로 밀어 반작용으로 위로 뜨는 힘을 얻습니다.",
    steps: ["날개가 공기 흐름을 바꾸면 양력이 생깁니다.","받음각·속도가 양력 크기에 영향을 줍니다.","각도가 너무 크면 흐름이 떨어져 실속할 수 있습니다."],
    everydayLink: "차창 밖 손바닥이 위로 들리는 느낌이 양력과 비슷합니다.",
    figure: "wing",
    captions: ["공기 흐름","받음각","양력 화살표"],
    quiz: [
      {
        question: "양력의 쉬운 설명은?",
        options: ["엔진이 공기 흡입","공기를 아래로 밀어 반작용","중력 소멸","구름"],
        answerIndex: 1,
        explanation: "아래로 가속된 공기의 반작용입니다.",
      },
      {
        question: "받음각이 너무 크면?",
        options: ["항상 안전","실속 가능","연료 증가","투명"],
        answerIndex: 1,
        explanation: "박리로 양력이 급감할 수 있습니다.",
      },
      {
        question: "이륙 활주의 이유는?",
        options: ["졸림","양력에 필요한 속도","타이어 마모","냉각"],
        answerIndex: 1,
        explanation: "속도가 충분해야 양력이 커집니다.",
      }
    ],
  },
  {
    slug: "helicopter",
    name: "헬리콥터",
    category: "항공·우주",
    level: "high",
    summary: "로터가 공기를 아래로 밀어 떠오르고, 꼬리로 방향을 잡습니다.",
    steps: ["윗로터가 선풍기처럼 공기를 밀어 양력을 만듭니다.","날개 각도로 상승·하강을 조절하고, 기울여 전진합니다.","꼬리 로터가 본체 반회전을 막아 줍니다."],
    everydayLink: "드론 프로펠러가 뜨는 것도 같은 반작용 원리입니다.",
    figure: "helicopter",
    captions: ["메인 로터 하향 기류","양력","꼬리 로터로 방향 안정"],
    quiz: [
      {
        question: "뜨는 원리는?",
        options: ["풍선","공기를 아래로 밀어 반작용","자석","소음"],
        answerIndex: 1,
        explanation: "하향 기류의 반작용이 양력입니다.",
      },
      {
        question: "꼬리 로터 이유는?",
        options: ["장식","반토크 상쇄","착륙만","냉각"],
        answerIndex: 1,
        explanation: "기체가 반대로 도는 것을 막습니다.",
      },
      {
        question: "전진할 때 로터를 기울이는 이유?",
        options: ["양력 일부를 전진력으로","놀라게","소음만","색"],
        answerIndex: 0,
        explanation: "벡터를 기울여 수평 성분을 얻습니다.",
      }
    ],
  },
  {
    slug: "rocket",
    name: "로켓",
    category: "항공·우주",
    level: "high",
    summary: "가스를 뒤로 빠르게 밀어내면 작용·반작용으로 앞으로 나갑니다.",
    steps: ["로켓은 공기를 붙잡을 필요가 없습니다. 스스로 가스를 뒤로 뱉습니다.","연료가 연소하며 고온 가스를 노즐로 가속해 내보냅니다.","우주처럼 공기가 없는 곳에서도 반작용으로 가속할 수 있습니다."],
    everydayLink: "풍선을 놓으면 공기가 뒤로 나가며 풍선이 날아가는 것과 같습니다.",
    figure: "rocket",
    captions: ["연료·산화제","연소실","노즐로 고속 배출 → 추력"],
    quiz: [
      {
        question: "로켓 추력의 핵심은?",
        options: ["날개 양력만","가스를 뒤로 밀어 반작용","프로펠러만","부력"],
        answerIndex: 1,
        explanation: "작용·반작용으로 앞으로 가속합니다.",
      },
      {
        question: "우주에서 작동 가능한 이유는?",
        options: ["공기가 필요 없어서(자체 추진제)","태양만","소리","자기장만"],
        answerIndex: 0,
        explanation: "추진제를 스스로 갖고 있습니다.",
      },
      {
        question: "노즐의 역할은?",
        options: ["장식","가스를 빠르게 가속·배출","냉각수만","통신"],
        answerIndex: 1,
        explanation: "배출 속도를 높여 추력을 만듭니다.",
      }
    ],
  },
  {
    slug: "satellite",
    name: "인공위성",
    category: "항공·우주",
    level: "high",
    summary: "빠른 옆으로의 속도와 중력이 균형처럼 맞아 지구 주위를 돕니다.",
    steps: ["앞으로 계속 가려는 성질과 지구로 당기는 중력이 함께 작용합니다.","적당한 속도면 ‘떨어지면서도’ 지면이 굽어져 계속 둘레를 돕니다.","통신·기상·항법 위성이 지상과 전파로 정보를 주고받습니다."],
    everydayLink: "줄에 묶인 추를 돌리면 줄이 당기듯, 중력이 궤도에 묶어 둡니다.",
    figure: "satellite",
    captions: ["궤도 속도","지구 중력","태양전지·안테나"],
    quiz: [
      {
        question: "위성이 안 떨어지는 쉬운 설명은?",
        options: ["중력 없음","빠른 횡속도와 중력의 균형적 운동","풍선","자석"],
        answerIndex: 1,
        explanation: "지속적으로 ‘옆으로 떨어지며’ 궤도를 돕니다.",
      },
      {
        question: "통신 위성이 쓰는 것은?",
        options: ["냄새","전파","끈","수도"],
        answerIndex: 1,
        explanation: "지상과 무선으로 통신합니다.",
      },
      {
        question: "태양전지판의 역할은?",
        options: ["장식","전력 공급","양력","냉각만"],
        answerIndex: 1,
        explanation: "장비 가동에 필요한 전기를 만듭니다.",
      }
    ],
  },
  {
    slug: "drone",
    name: "드론",
    category: "항공·우주",
    level: "high",
    summary: "여러 프로펠러의 회전 속도를 바꿔 떠오르고 기울어 이동합니다.",
    steps: ["프로펠러가 공기를 밀어 양력을 만듭니다.","모터마다 속도를 다르게 하면 기체가 기울어 원하는 방향으로 갑니다.","센서와 제어 컴퓨터가 자세를 안정적으로 유지합니다."],
    everydayLink: "헬리콥터를 작게 만들고 컴퓨터로 균형 잡는 장치입니다.",
    figure: "drone",
    captions: ["멀티로터 양력","속도 차로 자세 제어","센서·비행제어"],
    quiz: [
      {
        question: "드론이 뜨는 힘의 원천은?",
        options: ["헬륨만","프로펠러 하향 기류","와이파이","카메라"],
        answerIndex: 1,
        explanation: "공기를 밀어 반작용 양력을 얻습니다.",
      },
      {
        question: "방향을 바꾸는 방법은?",
        options: ["소원","로터 속도 차이로 기울이기","색 변경","배터리 빼기"],
        answerIndex: 1,
        explanation: "추력 벡터를 기울입니다.",
      },
      {
        question: "안정 비행에 중요한 것은?",
        options: ["향수","센서·제어","스티커","벨소리"],
        answerIndex: 1,
        explanation: "자세를 실시간으로 보정합니다.",
      }
    ],
  },
  {
    slug: "gps",
    name: "GPS",
    category: "항공·우주",
    level: "high",
    summary: "여러 위성에서 온 신호 시간 차로 지상 위치를 계산합니다.",
    steps: ["위성은 ‘지금 몇 시이고 어디에 있는지’ 신호를 보냅니다.","수신기는 신호가 온 시각 차로 각 위성까지의 거리를 어림합니다.","위성 여러 개의 거리가 겹치는 지점이 나의 위치가 됩니다."],
    everydayLink: "산에서 메아리 시간으로 거리를 가늠하는 것과 비슷한 발상입니다.",
    figure: "gps",
    captions: ["위성 시각 신호","전파 도달 시간","삼각측량으로 위치"],
    quiz: [
      {
        question: "GPS가 위치를 아는 핵심은?",
        options: ["냄새","위성 신호 시간차","자석만","바람"],
        answerIndex: 1,
        explanation: "도달 시간으로 거리를 계산합니다.",
      },
      {
        question: "위성이 여러 개 필요한 이유는?",
        options: ["예쁨","여러 거리로 위치 결정","소음","조명"],
        answerIndex: 1,
        explanation: "교점으로 3차원 위치를 잡습니다.",
      },
      {
        question: "신호가 약해지는 곳은?",
        options: ["탁 트인 곳","터널·고층 사이 등","항상 강함","바다 위만"],
        answerIndex: 1,
        explanation: "장애물이 전파를 가립니다.",
      }
    ],
  },
  {
    slug: "parachute",
    name: "낙하산",
    category: "항공·우주",
    level: "elementary",
    summary: "공기 저항을 키워 떨어지는 속도를 안전하게 낮춥니다.",
    steps: ["펼쳐진 캐노피가 공기를 많이 밀어내 항력을 키웁니다.","속력이 줄면 착지 충격이 작아집니다.","구멍·줄 설계로 안정적으로 하강하고 방향을 조절하기도 합니다."],
    everydayLink: "우산을 펼치고 뛰면 공기가 잡아당기는 느낌을 크게 만든 장치입니다.",
    figure: "parachute",
    captions: ["캐노피 전개","큰 공기 저항","저속 하강"],
    quiz: [
      {
        question: "낙하산의 역할은?",
        options: ["가속","항력 증가로 감속","추진","발광"],
        answerIndex: 1,
        explanation: "공기 저항으로 종속도를 낮춥니다.",
      },
      {
        question: "넓게 펼치는 이유는?",
        options: ["미관","공기와 닿는 면적 증가","무거움","통신"],
        answerIndex: 1,
        explanation: "면적이 클수록 항력이 커집니다.",
      },
      {
        question: "줄의 역할은?",
        options: ["장식","하중 전달·안정","발전","가습"],
        answerIndex: 1,
        explanation: "사람과 캐노피를 연결하고 자세를 돕습니다.",
      }
    ],
  },
  {
    slug: "gunpowder",
    name: "화약",
    category: "화학",
    level: "high",
    summary: "연료와 산화제가 섞여 아주 빠르게 타며 많은 가스와 열을 만드는 혼합물입니다.",
    steps: ["전통 흑색화약은 숯(연료)·황·질산칼륨(산화제)처럼 ‘태울 것’과 ‘산소를 줄 것’이 한곳에 섞여 있어요. 공기 중 산소만 기다리지 않아도 빠르게 반응할 수 있습니다.","불이 붙으면 짧은 시간에 많은 기체가 생기며 부피가 급격히 커집니다. 연소·산화 반응의 극단적인 예로 이해할 수 있어요.","폭죽·역사 속 기술 등에서 쓰였지만, 위험하므로 실험·장난으로 다루면 안 됩니다. 학교에서는 원리와 안전만 배웁니다."],
    everydayLink: "폭죽이 팡 하고 펴지는 것도, 빠른 연소로 생긴 가스가 주변을 밀어내는 현상과 맞닿아 있어요.",
    figure: "gunpowder",
    captions: ["연료+산화제 혼합","빠른 연소·가스 발생","안전이 최우선"],
    quiz: [
      {
        question: "화약이 빠르게 타는 이유에 가까운 것은?",
        options: ["산화제가 함께 들어 있어서","물이 많아서","자석 때문에","항상 차갑아서"],
        answerIndex: 0,
        explanation: "연료와 산화제가 섞여 산소 공급이 충분합니다.",
      },
      {
        question: "연소 때 크게 늘어나는 것은?",
        options: ["기체 부피·열","중력","질량 보존 깨짐","색깔만"],
        answerIndex: 0,
        explanation: "가스가 생기며 팽창하고 열이 납니다.",
      },
      {
        question: "학생으로서 올바른 태도는?",
        options: ["안전·원리만 학습, 함부로 다루지 않기","집에서 만들기","친구에게 실험 권유","무시"],
        answerIndex: 0,
        explanation: "위험 물질이므로 교육적 이해와 안전이 우선입니다.",
      }
    ],
  },
  {
    slug: "car-engine",
    name: "자동차 엔진",
    category: "기계·물리",
    level: "middle",
    summary: "연료를 태워 팽창하는 가스가 피스톤을 밀어 바퀴 힘을 만듭니다.",
    steps: ["흡입·압축·연소·배기의 과정으로 피스톤이 오르내립니다.","연소 팽창이 크랭크축을 돌려 회전력으로 바꿉니다.","변속기가 회전을 상황에 맞게 바꿔 바퀴로 전달합니다."],
    everydayLink: "자전거 페달을 돌리는 힘을, 엔진은 작은 폭발의 팽창으로 만듭니다.",
    figure: "engine",
    captions: ["혼합기 압축","점화·팽창","크랭크 회전 출력"],
    quiz: [
      {
        question: "피스톤을 미는 것은?",
        options: ["자석만","연소 가스 팽창","와이파이","냉각수만"],
        answerIndex: 1,
        explanation: "고온 고압 가스가 일을 합니다.",
      },
      {
        question: "크랭크축 역할은?",
        options: ["왕복→회전 변환","조명","가습","통신"],
        answerIndex: 0,
        explanation: "피스톤 운동을 회전으로 바꿉니다.",
      },
      {
        question: "배기 과정은?",
        options: ["새 연료만","연소 가스 배출","충전","양력"],
        answerIndex: 1,
        explanation: "다음 사이클을 위해 가스를 내보냅니다.",
      }
    ],
  },
  {
    slug: "disc-brake",
    name: "디스크 브레이크",
    category: "기계·물리",
    level: "middle",
    summary: "패달이 원판을 눌러 마찰열로 운동 에너지를 없앱니다.",
    steps: ["브레이크를 밟으면 유압 등으로 패드가 디스크를 집어줍니다.","마찰이 회전을 방해해 차가 느려집니다.","운동 에너지는 주로 열로 바뀌므로 디스크가 뜨거워질 수 있습니다."],
    everydayLink: "손을 비비면 뜨거워지듯, 마찰이 속력을 ‘열’로 바꿉니다.",
    figure: "brake",
    captions: ["디스크(로터)","패드 압착","마찰 → 열·감속"],
    quiz: [
      {
        question: "감속의 핵심은?",
        options: ["부력","마찰","발광","전파"],
        answerIndex: 1,
        explanation: "패드와 디스크의 마찰입니다.",
      },
      {
        question: "디스크가 뜨거워지는 이유는?",
        options: ["태양만","운동에너지가 열로","냉각수 증가","색"],
        answerIndex: 1,
        explanation: "에너지 보존상 열이 발생합니다.",
      },
      {
        question: "유압의 역할은?",
        options: ["힘 전달·증폭","향수","음악","GPS"],
        answerIndex: 0,
        explanation: "발의 힘을 패드로 전달합니다.",
      }
    ],
  },
  {
    slug: "bicycle-gear",
    name: "자전거 기어",
    category: "기계·물리",
    level: "middle",
    summary: "톱니 수 비로 힘과 속도를 바꿔 페달링을 쉽게 만듭니다.",
    steps: ["큰 톱니에서 작은 톱니로 체인이 연결되면 바퀴가 더 빨리 돕니다.","반대로 힘 쪽에 유리한 비는 언덕에서 덜 힘들게 해 줍니다.","지레·도르래처럼 ‘이득을 주는 대신 다른 쪽을 희생’하는 기계요소입니다."],
    everydayLink: "가벼운 짐은 빨리, 무거운 짐은 천천히 옮기는 선택과 비슷합니다.",
    figure: "gears",
    captions: ["체인링(앞 톱니)","스프라켓(뒤 톱니)","기어비로 힘·속도 교환"],
    quiz: [
      {
        question: "기어가 바꾸는 것은?",
        options: ["색깔","힘과 속도의 비","날씨","배터리"],
        answerIndex: 1,
        explanation: "톱니 수 비로 토크·속도를 바꿉니다.",
      },
      {
        question: "언덕에서 낮은 기어를 쓰는 이유?",
        options: ["더 무겁게","같은 힘으로 회전하기 쉽게","브레이크","벨"],
        answerIndex: 1,
        explanation: "힘에 유리한 비를 고릅니다.",
      },
      {
        question: "체인의 역할은?",
        options: ["장식","동력 전달","발광","가습"],
        answerIndex: 1,
        explanation: "앞뒤 톱니 사이 힘을 전달합니다.",
      }
    ],
  },
  {
    slug: "hydraulic-jack",
    name: "유압 잭",
    category: "기계·물리",
    level: "middle",
    summary: "닫힌 액체는 압력을 전달해 작은 힘으로 큰 물체를 들어 올립니다.",
    steps: ["액체는 거의 압축되지 않아 압력을 고르게 전달합니다.","좁은 피스톤을 누르면 넓은 피스톤에 같은 압력이 가해져 큰 힘이 납니다.","대신 넓은 쪽은 조금만 움직입니다(에너지 보존)."],
    everydayLink: "치약 튜브를 누르면 구멍으로 압력이 전달되는 것과 비슷합니다.",
    figure: "hydraulic",
    captions: ["작은 피스톤에 힘","비가압축 유체","큰 피스톤이 큰 하중"],
    quiz: [
      {
        question: "유압의 핵심 성질은?",
        options: ["기체가 잘 압축","액체 압력 전달","자석","빛"],
        answerIndex: 1,
        explanation: "비압축성 유체가 압력을 전달합니다.",
      },
      {
        question: "작은 힘으로 차를 드는 이유?",
        options: ["마법","면적 비로 힘 증폭","소리","향"],
        answerIndex: 1,
        explanation: "P=F/A로 큰 면적에 큰 힘이 생깁니다.",
      },
      {
        question: "큰 피스톤이 조금만 움직이는 까닭은?",
        options: ["고장","일(에너지) 보존","색","GPS"],
        answerIndex: 1,
        explanation: "힘을 얻는 대신 이동 거리가 줄니다.",
      }
    ],
  },
  {
    slug: "elevator",
    name: "엘리베이터",
    category: "기계·물리",
    level: "middle",
    summary: "모터·도르래·균형추가 카의 무게를 나눠 위아래로 옮깁니다.",
    steps: ["케이블이 카와 추를 연결해 모터가 감당하는 알짜 무게를 줄입니다.","모터가 도르래를 돌려 카를 올리거나 내립니다.","브레이크·안전장치가 로프 이상 시 추락을 막습니다."],
    everydayLink: "시소에서 반대쪽에 비슷한 무게를 두면 들기 쉬운 것과 같습니다.",
    figure: "elevator",
    captions: ["카","균형추","모터·도르래·브레이크"],
    quiz: [
      {
        question: "균형추의 역할은?",
        options: ["장식","카 무게 상쇄","조명","에어컨"],
        answerIndex: 1,
        explanation: "모터 부담을 줄입니다.",
      },
      {
        question: "카를 움직이는 것은?",
        options: ["바람만","모터와 케이블 시스템","자석 공중부양만","소리"],
        answerIndex: 1,
        explanation: "권상기가 케이블을 구동합니다.",
      },
      {
        question: "안전장치가 중요한 이유?",
        options: ["미관","추락·과속 방지","음악","광고"],
        answerIndex: 1,
        explanation: "비상 시 카를 정지시킵니다.",
      }
    ],
  },
  {
    slug: "submarine",
    name: "잠수함",
    category: "기계·물리",
    level: "middle",
    summary: "탱크에 물을 넣거나 빼 평균 밀도를 바꿔 뜨고 가라앉습니다.",
    steps: ["부력은 밀어낸 물의 무게와 같습니다.","밸러스트 탱크에 물을 채우면 무거워져 가라앉고, 공기로 밀면 떠오릅니다.","수평타·추진으로 깊이과 방향을 조절합니다."],
    everydayLink: "물속에서 공을 누르면 뜨려 하고, 물을 가득 담은 병은 가라앉습니다.",
    figure: "submarine",
    captions: ["밸러스트 탱크","부력과 무게","추진·심도 제어"],
    quiz: [
      {
        question: "잠항할 때 하는 일은?",
        options: ["항상 공기만","탱크에 물 유입","날개 펼치기","태양"],
        answerIndex: 1,
        explanation: "평균 밀도를 높입니다.",
      },
      {
        question: "떠오를 때는?",
        options: ["물 더 넣기","공기로 물 배출","닻만","소등"],
        answerIndex: 1,
        explanation: "무게를 줄여 부력이 이기게 합니다.",
      },
      {
        question: "부력의 쉬운 설명은?",
        options: ["자석","물이 밀어 올리는 힘","와이파이","향"],
        answerIndex: 1,
        explanation: "아르키메데스 원리입니다.",
      }
    ],
  },
  {
    slug: "ship-propeller",
    name: "선박 프로펠러",
    category: "기계·물리",
    level: "middle",
    summary: "물을 뒤로 밀어 배가 앞으로 가는 반작용을 얻습니다.",
    steps: ["회전하는 날개가 물을 선미 방향으로 가속합니다.","작용·반작용으로 선체가 전진합니다.","날개 모양·피치가 효율과 캐비테이션에 영향을 줍니다."],
    everydayLink: "수영할 때 물을 뒤로 밀어 앞으로 가는 것과 같습니다.",
    figure: "propeller",
    captions: ["엔진 회전","물을 뒤로 가속","선체 전진 추력"],
    quiz: [
      {
        question: "배가 가는 원리는?",
        options: ["바람만","물을 뒤로 밀어 반작용","자석","부력만"],
        answerIndex: 1,
        explanation: "운동량 전달로 추력이 생깁니다.",
      },
      {
        question: "프로펠러가 하는 일?",
        options: ["조명","유체 가속","GPS","제습"],
        answerIndex: 1,
        explanation: "물을 밀어 추력을 만듭니다.",
      },
      {
        question: "날개 형상이 중요한 이유?",
        options: ["스티커","효율·진동·공동현상","색만","라디오"],
        answerIndex: 1,
        explanation: "유체역학적 설계가 성능을 좌우합니다.",
      }
    ],
  },
  {
    slug: "laser",
    name: "레이저",
    category: "기계·물리",
    level: "high",
    summary: "같은 성질의 빛이 한 방향으로 강하게 정렬되어 나갑니다.",
    steps: ["매질 속 원자들이 자극받아 같은 파장·위상의 빛을 증폭합니다.","거울 사이에서 왕복하며 세기가 커지고 한쪽으로 나갑니다.","포인터·수술·가공·통신 등 다양한 분야에 쓰입니다."],
    everydayLink: "합창단이 같은 박자로 부르면 소리가 또렷해지듯, 빛이 ‘맞춰’ 나갑니다.",
    figure: "laser",
    captions: ["이득 매질","공진 거울","결맞은 빔 출력"],
    quiz: [
      {
        question: "레이저 빛의 특징은?",
        options: ["항상 백열만","결맞음·지향성","냄새","중력"],
        answerIndex: 1,
        explanation: "파장·위상이 잘 맞는 지향성 빛입니다.",
      },
      {
        question: "거울의 역할은?",
        options: ["장식","빛 왕복 증폭","냉각수만","스피커"],
        answerIndex: 1,
        explanation: "공진기로 증폭을 돕습니다.",
      },
      {
        question: "일반 손전등과 다른 점은?",
        options: ["전지","빛이 퍼지지 않고 정렬","플라스틱","스위치"],
        answerIndex: 1,
        explanation: "결맞은 빔으로 퍼짐이 적습니다.",
      }
    ],
  },
  {
    slug: "lens",
    name: "렌즈",
    category: "기계·물리",
    level: "elementary",
    summary: "빛을 굴절시켜 모으거나 벌려 상(이미지)을 만듭니다.",
    steps: ["유리·플라스틱의 곡면에서 빛이 휘어집니다.","볼록렌즈는 빛을 모아 초점을 만들고, 오목은 벌립니다.","안경·카메라·현미경이 렌즈 조합으로 상을 조절합니다."],
    everydayLink: "물컵 속 빨대가 꺾여 보이는 굴절을 크게 이용한 도구입니다.",
    figure: "lens",
    captions: ["입사광","곡면에서 굴절","초점·결상"],
    quiz: [
      {
        question: "렌즈가 하는 일은?",
        options: ["맛 변경","빛 굴절로 상 조절","발전","흡음만"],
        answerIndex: 1,
        explanation: "굴절로 광경로를 바꿉니다.",
      },
      {
        question: "볼록렌즈의 특징은?",
        options: ["빛 발산만","빛을 모아 초점","자석","냉각"],
        answerIndex: 1,
        explanation: "평행광을 초점에 모읍니다.",
      },
      {
        question: "안경이 돕는 것은?",
        options: ["청력","망막에 상 맺히게 보정","후각","균형만"],
        answerIndex: 1,
        explanation: "굴절력을 더하거나 줄입니다.",
      }
    ],
  },
  {
    slug: "prism",
    name: "프리즘",
    category: "기계·물리",
    level: "elementary",
    summary: "흰빛 속 여러 색이 다르게 꺾여 무지개처럼 나뉩니다.",
    steps: ["색마다 유리에서의 굴절 정도가 조금 다릅니다.","프리즘을 지나면 파장이 다른 빛이 다른 각으로 나갑니다.","스펙트럼으로 빛의 구성 성분을 볼 수 있습니다."],
    everydayLink: "비 온 뒤 무지개도 물방울이 빛을 분산시키는 현상입니다.",
    figure: "prism",
    captions: ["백색광 입사","파장별 굴절 차이","스펙트럼 분산"],
    quiz: [
      {
        question: "프리즘이 색을 나누는 이유는?",
        options: ["페인트","색마다 굴절률이 다름","자석","소리"],
        answerIndex: 1,
        explanation: "분산 현상입니다.",
      },
      {
        question: "흰빛은?",
        options: ["단색만","여러 파장의 혼합","전기","열만"],
        answerIndex: 1,
        explanation: "여러 색이 섞여 하얗게 보입니다.",
      },
      {
        question: "무지개와 공통점은?",
        options: ["없음","빛 분산","엔진","배터리"],
        answerIndex: 1,
        explanation: "물방울도 빛을 분산시킵니다.",
      }
    ],
  },
  {
    slug: "compass",
    name: "나침반",
    category: "기계·물리",
    level: "elementary",
    summary: "지구 자기장에 맞춰 자침이 북쪽을 가리킵니다.",
    steps: ["자침은 작은 막대자석입니다.","지구가 거대한 자석처럼 자기장을 가져 자침이 정렬됩니다.","주변 철·전자기가 있으면 오차가 생길 수 있습니다."],
    everydayLink: "자석 옆에 바늘이 돌아가는 것과 같은 자기 정렬입니다.",
    figure: "compass",
    captions: ["지구 자기장","자침 정렬","방위 표시"],
    quiz: [
      {
        question: "나침반이 북쪽을 아는 이유는?",
        options: ["와이파이","지구 자기장","바람","냄새"],
        answerIndex: 1,
        explanation: "자침이 자기장에 정렬됩니다.",
      },
      {
        question: "자침의 정체는?",
        options: ["나무","작은 자석","배터리","렌즈"],
        answerIndex: 1,
        explanation: "자기 쌍극자가 방향을 잡습니다.",
      },
      {
        question: "오류가 날 수 있는 경우는?",
        options: ["맑은 날","강한 자석·철 근처","조용함","밝음"],
        answerIndex: 1,
        explanation: "국소 자기장이 교란합니다.",
      }
    ],
  },
  {
    slug: "thermometer",
    name: "온도계",
    category: "기계·물리",
    level: "elementary",
    summary: "물질이 열을 받으면 팽창하거나 전기 성질이 바뀌는 것을 읽습니다.",
    steps: ["액체 온도계는 액체가 팽창·수축하는 높이를 눈금으로 봅니다.","디지털은 센서 저항·전압 변화를 숫자로 바꿉니다.","체온계·조리용·공업용 등 범위와 원리가 다양합니다."],
    everydayLink: "더우면 문이 빡빡해지듯, 물질이 열에 반응하는 변화를 측정합니다.",
    figure: "thermo",
    captions: ["감온 물질","팽창·전기 변화","눈금·숫자 표시"],
    quiz: [
      {
        question: "액체 온도계의 원리는?",
        options: ["냄새","액체 팽창·수축","GPS","소리"],
        answerIndex: 1,
        explanation: "부피 변화가 기둥 높이로 나타납니다.",
      },
      {
        question: "디지털 센서가 보는 것은?",
        options: ["색만","전기적 성질 변화","향","무게만"],
        answerIndex: 1,
        explanation: "저항 등 변화를 측정합니다.",
      },
      {
        question: "눈금이 하는 일은?",
        options: ["장식","변화를 온도 값으로 읽기","냉각","발광"],
        answerIndex: 1,
        explanation: "교정된 척도로 표시합니다.",
      }
    ],
  },
  {
    slug: "spring-scale",
    name: "용수철저울",
    category: "기계·물리",
    level: "elementary",
    summary: "늘어난 길이가 힘에 비례하는 성질로 무게를 잽니다.",
    steps: ["용수철은 적당히 늘리면 늘린 힘에 비례해 늘어납니다.","추를 달면 늘어난 길이로 힘을 읽습니다.","너무 늘리면 탄성을 잃어 정확도가 떨어집니다."],
    everydayLink: "고무줄을 세게 당길수록 더 늘어나는 감각을 눈금으로 만든 것입니다.",
    figure: "spring",
    captions: ["용수철","하중에 비례한 신장","눈금으로 힘 표시"],
    quiz: [
      {
        question: "용수철저울의 법칙은?",
        options: ["부력만","훅의 법칙(비례)","굴절","유도만"],
        answerIndex: 1,
        explanation: "F≈kx 범위에서 측정합니다.",
      },
      {
        question: "더 무거운 물체는?",
        options: ["덜 늘어남","더 늘어남","색 변화만","소리"],
        answerIndex: 1,
        explanation: "힘이 크면 신장이 큽니다.",
      },
      {
        question: "한계를 넘는 신장의 문제는?",
        options: ["더 정확","영구 변형 가능","자동 교정","무관"],
        answerIndex: 1,
        explanation: "탄성 영역을 벗어나면 오차가 큽니다.",
      }
    ],
  },
  {
    slug: "printer",
    name: "프린터",
    category: "전자·반도체",
    level: "middle",
    summary: "디지털 점을 잉크나 토너로 종이 위에 찍어 글자·그림을 만듭니다.",
    steps: ["컴퓨터가 이미지를 점(픽셀) 정보로 보냅니다.","잉크젯은 미세 잉크 방울을, 레이저는 토너를 정전기로 붙입니다.","종이를 조금씩 옮기며 한 줄씩 완성합니다."],
    everydayLink: "도트 그림처럼 작은 점을 모아 전체를 보이게 합니다.",
    figure: "printer",
    captions: ["데이터 → 점 정보","잉크/토너 전사","용지 이송"],
    quiz: [
      {
        question: "인쇄의 기본 단위는?",
        options: ["냄새","작은 점들의 조합","바람","소리"],
        answerIndex: 1,
        explanation: "도트/화소가 모여 이미지가 됩니다.",
      },
      {
        question: "잉크젯의 특징은?",
        options: ["잉크 방울 분사","항상 레이저만","물만","자석 절단"],
        answerIndex: 0,
        explanation: "노즐에서 잉크를 뿌립니다.",
      },
      {
        question: "레이저 프린터의 토너는?",
        options: ["물감 통만","정전기로 붙는 가루","가스","빛만"],
        answerIndex: 1,
        explanation: "대전된 토너가 드럼·종이에 전사됩니다.",
      }
    ],
  },
  {
    slug: "qr-code",
    name: "QR코드",
    category: "전자·반도체",
    level: "high",
    summary: "흑백 패턴에 데이터를 담아 카메라가 빠르게 읽습니다.",
    steps: ["정사각형 모듈의 배치가 비트 정보를 표현합니다.","모서리 큰 네모는 위치·방향을 찾는 표지입니다.","오류 정정 코드가 있어 일부가 가려져도 복원될 수 있습니다."],
    everydayLink: "도서관 바코드를 2차원으로 넓혀 더 많은 정보를 담은 것입니다.",
    figure: "qr",
    captions: ["위치 검출 패턴","데이터 모듈","카메라·디코딩"],
    quiz: [
      {
        question: "QR이 정보를 담는 방식은?",
        options: ["향","흑백 패턴","무게","온도"],
        answerIndex: 1,
        explanation: "2차원 비트 패턴입니다.",
      },
      {
        question: "큰 네모 패턴의 역할은?",
        options: ["장식","위치·방향 인식","맛","전원"],
        answerIndex: 1,
        explanation: "스캐너가 정렬하도록 돕습니다.",
      },
      {
        question: "일부가 찢어져도 읽히는 이유?",
        options: ["운","오류 정정","자석","배터리"],
        answerIndex: 1,
        explanation: "잉여 정보로 복원합니다.",
      }
    ],
  },
  {
    slug: "nfc",
    name: "NFC",
    category: "전자·반도체",
    level: "high",
    summary: "아주 가까운 거리에서 자기장으로 작은 데이터를 주고받습니다.",
    steps: ["휴대폰 코일이 자기장을 만들면 카드 쪽 코일에 전류가 유도됩니다.","그 전력으로 칩이 깨어나 짧은 정보를 주고받습니다.","교통카드·페이처럼 터치 결제에 쓰입니다."],
    everydayLink: "변압기처럼 ‘가까이 대면’ 자기장으로 에너지·신호가 전달됩니다.",
    figure: "nfc",
    captions: ["근접 코일","유도 급전","짧은 데이터 교환"],
    quiz: [
      {
        question: "NFC의 특징 거리는?",
        options: ["수만 km","수 cm 근접","항상 위성","음파만"],
        answerIndex: 1,
        explanation: "아주 가까운 거리 통신입니다.",
      },
      {
        question: "카드가 배터리 없이도 되는 이유?",
        options: ["영구기관","유도로 전력 공급","태양만","바람"],
        answerIndex: 1,
        explanation: "리더 자기장이 전력을 줍니다.",
      },
      {
        question: "활용 예는?",
        options: ["로켓 추진","교통카드·결제","양력","제습"],
        answerIndex: 1,
        explanation: "근거리 결제·인증에 쓰입니다.",
      }
    ],
  },
  {
    slug: "clock-quartz",
    name: "수정시계",
    category: "전자·반도체",
    level: "high",
    summary: "수정이 일정하게 진동하는 횟수로 시간을 잽니다.",
    steps: ["수정에 전기를 주면 일정한 주파수로 떨립니다.","회로가 그 진동을 세어 초·분을 만듭니다.","기계식 태엽보다 오차가 작아 일상 시계에 널리 쓰입니다."],
    everydayLink: "메트로놈이 박자를 맞추듯, 수정이 ‘똑딱’ 기준을 줍니다.",
    figure: "quartz",
    captions: ["수정 진동자","발진 회로","시간 표시"],
    quiz: [
      {
        question: "수정시계의 기준은?",
        options: ["해 위치만","수정 진동","물시계만","냄새"],
        answerIndex: 1,
        explanation: "석영의 안정 진동을 셉니다.",
      },
      {
        question: "전기의 역할은?",
        options: ["무관","수정을 발진시킴","냉각만","발광만"],
        answerIndex: 1,
        explanation: "압전 효과로 진동합니다.",
      },
      {
        question: "장점은?",
        options: ["항상 부정확","비교적 정확·저렴","로켓 전용","무거움만"],
        answerIndex: 1,
        explanation: "일상용으로 충분히 정확합니다.",
      }
    ],
  },
  {
    slug: "radio-antenna",
    name: "안테나",
    category: "전자·반도체",
    level: "high",
    summary: "전류와 전자기파를 서로 바꿔 무선 신호를 주고받습니다.",
    steps: ["송신 때 안테나의 전하가 흔들리며 전자기파를 내보냅니다.","수신 때 들어오는 파가 전자를 흔들어 작은 전류를 만듭니다.","길이와 모양이 특정 주파수에 잘 맞게 설계됩니다."],
    everydayLink: "호수에 손을 흔들면 물결이 퍼지듯, 전하 흔들림이 전파를 만듭니다.",
    figure: "radio",
    captions: ["고주파 전류","전자기파 방사/수신","동축·회로로 전달"],
    quiz: [
      {
        question: "안테나가 바꾸는 것은?",
        options: ["맛","전류↔전자기파","온도만","질량"],
        answerIndex: 1,
        explanation: "무선 인터페이스입니다.",
      },
      {
        question: "수신 원리의 시작은?",
        options: ["향","파가 전자를 흔듦","부력","마찰열만"],
        answerIndex: 1,
        explanation: "유도된 전류가 신호입니다.",
      },
      {
        question: "크기가 중요한 이유?",
        options: ["패션","파장과 공진","무게만","색"],
        answerIndex: 1,
        explanation: "주파수에 맞는 공진 길이가 있습니다.",
      }
    ],
  },
  {
    slug: "magnet",
    name: "자석",
    category: "기계·물리",
    level: "elementary",
    summary: "움직이는 전하·전자의 정렬이 밀어내고 끌어당기는 힘을 만듭니다.",
    steps: ["자석 주위에는 자기장이라는 ‘힘의 지도’가 있습니다.","같은 극은 밀치고 다른 극은 끌어당깁니다.","전자석처럼 전류로도 자기장을 만들 수 있습니다."],
    everydayLink: "냉장고 문이 착 붙는 것도 자석의 인력입니다.",
    figure: "magnet",
    captions: ["N·S극","자기장 선","인력·척력"],
    quiz: [
      {
        question: "같은 극끼리면?",
        options: ["항상 붙음","밀어냄","빛남","녹음"],
        answerIndex: 1,
        explanation: "척력이 작용합니다.",
      },
      {
        question: "전자석의 핵심은?",
        options: ["나무","전류로 자기장","향수","부력"],
        answerIndex: 1,
        explanation: "코일 전류가 자기장을 만듭니다.",
      },
      {
        question: "자기장이란?",
        options: ["냄새장","자기력이 미치는 공간 성질","와이파이 비번","온도"],
        answerIndex: 1,
        explanation: "힘의 방향·세기를 나타냅니다.",
      }
    ],
  },
  {
    slug: "pressure-cooker",
    name: "압력솥",
    category: "생활가전",
    level: "middle",
    summary: "뚜껑을 닫아 압력을 높이면 물이 더 높은 온도에서 끓어 조리가 빨라집니다.",
    steps: ["밀폐하면 수증기가 빠져나가지 못해 내부 압력이 올라갑니다.","압력이 높으면 끓는점이 올라 음식이 더 뜨거운 물·증기에 익습니다.","안전밸브가 과도한 압력을 내보내 폭주를 막습니다."],
    everydayLink: "산 정상에서 밥이 설익는 이유(낮은 끓는점)의 반대 상황입니다.",
    figure: "pressure",
    captions: ["밀폐 용기","증기압 상승·끓는점 상승","안전밸브"],
    quiz: [
      {
        question: "압력솥이 빠른 이유는?",
        options: ["마법","높은 압력으로 끓는점 상승","전자레인지파","진공"],
        answerIndex: 1,
        explanation: "더 뜨거운 환경에서 익습니다.",
      },
      {
        question: "안전밸브 역할은?",
        options: ["맛","과압 방출","조명","스피커"],
        answerIndex: 1,
        explanation: "위험한 압력 상승을 막습니다.",
      },
      {
        question: "산을 오르면 끓는점이 내려가는 이유는?",
        options: ["추워서만","대기압 감소","자석","Wi-Fi"],
        answerIndex: 1,
        explanation: "외부 압력이 낮아 더 쉽게 끓습니다.",
      }
    ],
  },
  {
    slug: "humidifier",
    name: "가습기",
    category: "생활가전",
    level: "middle",
    summary: "물을 작은 입자나 증기로 만들어 공기 중 습도를 높입니다.",
    steps: ["초음파 방식은 진동으로 물을 미세한 안개로 튀깁니다.","가열식은 물을 끓여 수증기를 내보냅니다.","필터·청소가 위생에 중요합니다."],
    everydayLink: "목욕 후 거울에 김이 서리듯, 공기 중 물 입자를 늘립니다.",
    figure: "humidifier",
    captions: ["물탱크","초음파/가열부","미스트 배출"],
    quiz: [
      {
        question: "가습의 목적은?",
        options: ["습도 증가","진공","발전","감속"],
        answerIndex: 0,
        explanation: "공기 중 수분량을 높입니다.",
      },
      {
        question: "초음파 가습의 특징은?",
        options: ["진동으로 미립화","항상 끓임만","레이저","자석"],
        answerIndex: 0,
        explanation: "진동자가 물을 안개로 만듭니다.",
      },
      {
        question: "관리가 중요한 이유?",
        options: ["색","세균·오염 방지","속도","GPS"],
        answerIndex: 1,
        explanation: "물때·미생물이 생길 수 있습니다.",
      }
    ],
  },
  {
    slug: "microwave-tower",
    name: "이동통신 기지국",
    category: "전자·반도체",
    level: "high",
    summary: "휴대폰과 전파로 연결해 통화·데이터를 네트워크로 넘깁니다.",
    steps: ["휴대폰이 가까운 기지국과 무선으로 링크를 맺습니다.","기지국이 신호를 유선·광 네트워크로 전달합니다.","셀을 나눠 많은 사용자가 주파수를 재사용합니다."],
    everydayLink: "우체국이 편지를 모아 큰길로 보내듯, 기지국이 무선 구간을 담당합니다.",
    figure: "radio",
    captions: ["섹터 안테나","휴대폰↔기지국 전파","백홀로 망 연결"],
    quiz: [
      {
        question: "기지국 역할은?",
        options: ["날씨만","무선 접속점","냉장고","엔진"],
        answerIndex: 1,
        explanation: "단말과 망을 잇습니다.",
      },
      {
        question: "셀 분할의 이점은?",
        options: ["장식","주파수 재사용·용량","감속","냉각"],
        answerIndex: 1,
        explanation: "지역을 나눠 더 많은 사용자를 수용합니다.",
      },
      {
        question: "통신에 쓰이는 것은?",
        options: ["향","전자기파","부력","용수철"],
        answerIndex: 1,
        explanation: "무선 전파 통신입니다.",
      }
    ],
  },
  {
    slug: "photosynthesis",
    name: "광합성",
    category: "생물",
    level: "elementary",
    summary: "식물이 빛 에너지로 이산화탄소와 물을 모아 당과 산소를 만듭니다.",
    steps: ["잎의 엽록체가 햇빛을 받아 ‘에너지 주머니’를 채웁니다.","공기 중 이산화탄소와 뿌리에서 올린 물을 재료로 포도당 같은 양분을 만듭니다.","부산물로 산소가 나와 우리가 숨 쉴 공기가 됩니다."],
    everydayLink: "화분에 햇빛을 주는 것은 식물이 양분을 ‘요리’할 연료를 주는 일입니다.",
    figure: "photosynthesis",
    captions: ["햇빛 → 엽록체","CO₂와 물 흡수","당 생성·산소 방출"],
    quiz: [
      {
        question: "광합성이 만드는 양분의 예는?",
        options: ["돌","포도당 같은 당","플라스틱","금속"],
        answerIndex: 1,
        explanation: "빛 에너지로 유기물(당)을 만듭니다.",
      },
      {
        question: "광합성의 부산물로 나오는 기체는?",
        options: ["질소만","산소","헬륨","네온"],
        answerIndex: 1,
        explanation: "산소가 방출됩니다.",
      },
      {
        question: "빛을 받는 핵심 장소는?",
        options: ["뿌리만","엽록체","씨앗 껍질만","꽃잎 향"],
        answerIndex: 1,
        explanation: "엽록체에서 빛 에너지가 화학 에너지로 바뀝니다.",
      }
    ],
  },
  {
    slug: "cellular-respiration",
    name: "세포 호흡",
    category: "생물",
    level: "middle",
    summary: "세포가 양분을 분해해 살아가는 데 쓸 에너지(ATP)를 꺼냅니다.",
    steps: ["우리가 먹은 양분(포도당 등)이 세포로 전달됩니다.","산소와 함께 양분을 천천히 ‘태우듯’ 분해하면 에너지가 나옵니다.","이산화탄소와 물이 남고, 에너지는 ATP라는 형태로 저장·사용됩니다."],
    everydayLink: "난로에 장작을 넣어 열을 얻듯, 세포는 양분으로 활동 에너지를 얻습니다.",
    figure: "respiration",
    captions: ["포도당·산소 유입","미토콘드리아에서 분해","ATP 에너지·CO₂ 배출"],
    quiz: [
      {
        question: "세포 호흡의 목적은?",
        options: ["빛을 만들기","쓸 에너지 얻기","뼈만 키우기","자석 만들기"],
        answerIndex: 1,
        explanation: "ATP 형태로 에너지를 얻습니다.",
      },
      {
        question: "주로 일어나는 세포 소기관은?",
        options: ["액포만","미토콘드리아","세포벽만","편모"],
        answerIndex: 1,
        explanation: "미토콘드리아가 ‘에너지 공장’입니다.",
      },
      {
        question: "배출되는 기체의 예는?",
        options: ["산소만","이산화탄소","오존만","아르곤"],
        answerIndex: 1,
        explanation: "양분 분해 결과 CO₂가 나옵니다.",
      }
    ],
  },
  {
    slug: "cell-membrane",
    name: "세포막",
    category: "생물",
    level: "middle",
    summary: "세포의 경계를 지키며 필요한 물질만 골라 드나들게 합니다.",
    steps: ["세포막은 기름 성분 이중층으로 된 얇은 막입니다.","단백질 ‘문’이 있어 물·이온·영양분을 선택적으로 통과시킵니다.","해로운 것은 막고 필요한 것은 들여보내는 경비원 역할을 합니다."],
    everydayLink: "교실 문이 학생증 있는 사람만 들어가게 하듯, 세포막도 선택합니다.",
    figure: "membrane",
    captions: ["인지질 이중층","통로 단백질","선택적 투과"],
    quiz: [
      {
        question: "세포막의 주된 역할은?",
        options: ["뼈 만들기","물질 출입 조절","광합성만","지진"],
        answerIndex: 1,
        explanation: "경계를 이루며 선택적으로 투과합니다.",
      },
      {
        question: "막을 통과을 돕는 것은?",
        options: ["항상 구멍만","통로·운반 단백질","돌","철근"],
        answerIndex: 1,
        explanation: "단백질이 수송을 돕습니다.",
      },
      {
        question: "‘선택적 투과’란?",
        options: ["아무거나 통과","필요한 것만 골라 통과","아무것도 통과 불가","소리만 통과"],
        answerIndex: 1,
        explanation: "물질에 따라 통과 여부가 달라집니다.",
      }
    ],
  },
  {
    slug: "dna",
    name: "DNA",
    category: "생물",
    level: "high",
    summary: "생명의 설계도가 담긴 긴 분자로, 염기 배열이 정보를 이룹니다.",
    steps: ["DNA는 이중나선처럼 두 가닥이 서로 맞물린 구조입니다.","A·T·G·C 네 가지 염기의 순서가 ‘문자’처럼 정보를 담습니다.","세포가 나뉠 때 정보가 복사되어 다음 세포로 전달됩니다."],
    everydayLink: "레시피 책이 요리법을 담듯, DNA는 몸을 만드는 지침을 담습니다.",
    figure: "dna",
    captions: ["이중나선 골격","염기쌍 정보","복제로 유전 전달"],
    quiz: [
      {
        question: "DNA가 담는 것은?",
        options: ["날씨만","유전 정보","전기만","향수만"],
        answerIndex: 1,
        explanation: "염기 서열이 유전 정보입니다.",
      },
      {
        question: "염기 종류의 수는 보통?",
        options: ["2","4","10","100"],
        answerIndex: 1,
        explanation: "A, T, G, C 네 가지가 기본입니다.",
      },
      {
        question: "이중나선이란?",
        options: ["한 가닥만","두 가닥이 나선으로 결합","세모 구조","원판"],
        answerIndex: 1,
        explanation: "두 가닥이 나선 형태로 얽혀 있습니다.",
      }
    ],
  },
  {
    slug: "enzyme",
    name: "효소",
    category: "생물",
    level: "high",
    summary: "몸속 화학반응을 빠르게 돕는 생체 촉매입니다.",
    steps: ["효소는 특정 분자(기질)에 맞는 ‘틀’처럼 결합합니다.","반응이 쉬운 길로 안내해 에너지를 덜 쓰게 만듭니다.","반응 후에도 효소는 다시 쓰일 수 있습니다."],
    everydayLink: "가위로 종이를 자르듯, 효소는 특정 반응만 골라 도와줍니다.",
    figure: "enzyme",
    captions: ["효소·기질 결합","반응 촉진","생성물 분리·효소 재사용"],
    quiz: [
      {
        question: "효소의 역할은?",
        options: ["반응을 느리게만","생체 반응 촉진","뼈만 부수기","빛 차단"],
        answerIndex: 1,
        explanation: "촉매로 반응 속도를 높입니다.",
      },
      {
        question: "효소가 ‘특이성’이 있다는 뜻은?",
        options: ["아무 반응이나","특정 기질·반응에 맞춤","항상 파괴됨","금속만"],
        answerIndex: 1,
        explanation: "열쇠와 자물쇠처럼 맞는 대상이 있습니다.",
      },
      {
        question: "반응 후 효소는?",
        options: ["항상 사라짐","다시 쓰일 수 있음","돌로 변함","증발"],
        answerIndex: 1,
        explanation: "촉매는 소모되지 않고 재사용됩니다.",
      }
    ],
  },
  {
    slug: "blood-circulation",
    name: "혈액순환",
    category: "생물",
    level: "elementary",
    summary: "심장이 펌프질해 피와 산소·양분을 온몸으로 보냅니다.",
    steps: ["심장이 수축하며 혈액을 혈관으로 밀어냅니다.","동맥으로 산소가 많은 피가 나가고, 모세혈관에서 교환이 일어납니다.","정맥으로 이산화탄소가 많은 피가 돌아와 폐·심장으로 이어집니다."],
    everydayLink: "택배 트럭이 물건을 배달하듯, 혈액이 산소와 양분을 배달합니다.",
    figure: "circulation",
    captions: ["심장 펌프","동맥·모세혈관 교환","정맥 귀환"],
    quiz: [
      {
        question: "순환의 펌프는?",
        options: ["간만","심장","피부","머리카락"],
        answerIndex: 1,
        explanation: "심장이 혈액을 밀어냅니다.",
      },
      {
        question: "산소·양분 교환이 활발한 곳은?",
        options: ["뼈 겉만","모세혈관","이만","손톱"],
        answerIndex: 1,
        explanation: "얇은 모세혈관에서 교환됩니다.",
      },
      {
        question: "폐순환의 목적은?",
        options: ["뼈 강화만","가스 교환(산소 받기)","소화만","청력"],
        answerIndex: 1,
        explanation: "폐에서 산소를 얻고 CO₂를 내보냅니다.",
      }
    ],
  },
  {
    slug: "neuron",
    name: "뉴런(신경세포)",
    category: "생물",
    level: "middle",
    summary: "전기·화학 신호로 정보를 전달하는 몸의 전선 같은 세포입니다.",
    steps: ["자극이 오면 세포막의 이온 흐름으로 전기 신호가 생깁니다.","축삭을 따라 신호가 빠르게 전달됩니다.","시냅스에서 신경전달물질이 다음 세포로 메시지를 넘깁니다."],
    everydayLink: "초인종이 전선으로 신호를 보내 벨을 울리듯, 뉴런이 메시지를 보냅니다.",
    figure: "neuron",
    captions: ["수상돌기 자극 수신","축삭으로 전기 신호","시냅스 화학 전달"],
    quiz: [
      {
        question: "뉴런이 전달하는 것은?",
        options: ["돌만","정보 신호","광합성","용암"],
        answerIndex: 1,
        explanation: "전기·화학적 신경 신호입니다.",
      },
      {
        question: "긴 전선처럼 뻗은 부분은?",
        options: ["핵만","축삭","액포","세포벽"],
        answerIndex: 1,
        explanation: "축삭이 먼 거리 전달을 담당합니다.",
      },
      {
        question: "시냅스의 역할은?",
        options: ["뼈 연결만","세포 사이 신호 전달","소화","호흡만"],
        answerIndex: 1,
        explanation: "신경전달물질로 다음 세포에 전달합니다.",
      }
    ],
  },
  {
    slug: "digestion",
    name: "소화",
    category: "생물",
    level: "elementary",
    summary: "음식을 잘게 분해해 몸에 흡수될 수 있는 알갱이로 만듭니다.",
    steps: ["치아와 위가 물리적으로 부수고, 효소가 화학적으로 자릅니다.","탄수화물·단백질·지방이 각각 작은 분자로 분해됩니다.","소장에서 흡수되어 혈액으로 들어가 온몸에 전달됩니다."],
    everydayLink: "큰 레고를 작은 조각으로 분해해야 상자에 넣듯, 소화가 흡수를 돕습니다.",
    figure: "digestion",
    captions: ["구강·위 분해","효소 화학 분해","소장 흡수"],
    quiz: [
      {
        question: "소화의 목적은?",
        options: ["음식을 더 크게","흡수 가능한 크기로 분해","뼈만 만들기","전기 생산"],
        answerIndex: 1,
        explanation: "영양소를 흡수할 수 있게 합니다.",
      },
      {
        question: "화학적 소화를 돕는 것은?",
        options: ["돌","효소","자석","전파"],
        answerIndex: 1,
        explanation: "소화 효소가 분자를 자릅니다.",
      },
      {
        question: "흡수가 주로 일어나는 곳은?",
        options: ["머리카락","소장","손톱","이만"],
        answerIndex: 1,
        explanation: "소장 융모에서 흡수가 활발합니다.",
      }
    ],
  },
  {
    slug: "food-chain",
    name: "먹이그물",
    category: "생물",
    level: "elementary",
    summary: "생태계에서 에너지가 생물 사이로 이어져 흐르는 관계입니다.",
    steps: ["생산자(식물 등)가 빛으로 양분을 만듭니다.","초식동물·육식동물이 차례로 그 에너지를 먹이로 이어받습니다.","실제 자연은 한 줄이 아니라 그물처럼 복잡하게 연결됩니다."],
    everydayLink: "쌀→사람, 풀→메뚜기→새처럼 식탁과 자연이 연결되어 있습니다.",
    figure: "foodchain",
    captions: ["생산자","소비자 단계","분해자·에너지 흐름"],
    quiz: [
      {
        question: "먹이그물의 시작은 보통?",
        options: ["육식동물만","생산자(식물 등)","바위만","구름"],
        answerIndex: 1,
        explanation: "광합성이 에너지 입구입니다.",
      },
      {
        question: "분해자의 역할은?",
        options: ["빛 만들기","시체·배설물 분해해 순환","지진","전파"],
        answerIndex: 1,
        explanation: "물질을 생태계로 되돌립니다.",
      },
      {
        question: "그물이라고 부르는 이유는?",
        options: ["항상 한 줄","여러 관계가 얽힘","원형만","무생물만"],
        answerIndex: 1,
        explanation: "하나의 생물이 여러 먹이 관계를 가집니다.",
      }
    ],
  },
  {
    slug: "osmosis",
    name: "삼투",
    category: "생물",
    level: "middle",
    summary: "반투과막을 통해 물이 진한 용액 쪽으로 이동하는 현상입니다.",
    steps: ["물은 농도가 낮은 쪽에서 높은 쪽으로 막을 지나 이동합니다.","세포가 맹물에 있으면 물이 들어와 팽팽해질 수 있습니다.","식물 뿌리가 물을 흡수하는 데도 농도 차이가 중요합니다."],
    everydayLink: "오이를 소금에 절이면 물이 빠져 쪼그라드는 것이 삼투입니다.",
    figure: "osmosis",
    captions: ["반투과막","농도 차이","물 이동 방향"],
    quiz: [
      {
        question: "삼투에서 주로 이동하는 것은?",
        options: ["돌","물","철","유리"],
        answerIndex: 1,
        explanation: "용매인 물이 이동합니다.",
      },
      {
        question: "물은 어느 쪽으로?",
        options: ["항상 왼쪽으로만","저농도→고농도 쪽","고→저만 고정","이동 없음"],
        answerIndex: 1,
        explanation: "순 이동은 진한 용액 쪽입니다.",
      },
      {
        question: "절인 채소가 숨이 죽는 이유는?",
        options: ["광합성","세포에서 물이 빠져서","지진","자석"],
        answerIndex: 1,
        explanation: "바깥이 더 진해 물이 빠져나갑니다.",
      }
    ],
  },
  {
    slug: "atom-structure",
    name: "원자 구조",
    category: "화학",
    level: "middle",
    summary: "원자핵(양성자·중성자) 주위를 전자가 구름처럼 둘러쌉니다.",
    steps: ["가운데 핵에 양성자와 중성자가 모여 있습니다.","전자는 핵 주변 에너지 층에 존재하며 화학 반응에 참여합니다.","양성자 수가 원소의 종류(원자번호)를 정합니다."],
    everydayLink: "태양계처럼 중심에 무거운 핵, 주변에 가벼운 전자가 있는 그림으로 이해합니다.",
    figure: "atom",
    captions: ["원자핵","전자 구름/궤도","원소 정체=양성자 수"],
    quiz: [
      {
        question: "원소를 정하는 것은?",
        options: ["중성자만","양성자 수","전자 온도","냄새"],
        answerIndex: 1,
        explanation: "원자번호=양성자 수입니다.",
      },
      {
        question: "화학 결합에 중요한 입자는?",
        options: ["주로 전자","중성자만","중성미자","광자만"],
        answerIndex: 0,
        explanation: "바깥 전자가 결합에 참여합니다.",
      },
      {
        question: "핵에 있는 것은?",
        options: ["전자만","양성자·중성자","물만","공기"],
        answerIndex: 1,
        explanation: "핵은 양성자와 중성자로 구성됩니다.",
      }
    ],
  },
  {
    slug: "chemical-bond",
    name: "화학 결합",
    category: "화학",
    level: "middle",
    summary: "원자들이 전자를 주고받거나 나누어 가져 분자를 이룹니다.",
    steps: ["원자들은 더 안정한 전자 배치를 향해 결합합니다.","이온 결합은 전자를 주고받아 반대 전하가 끌어당깁니다.","공유 결합은 전자쌍을 함께 소유해 분자를 만듭니다."],
    everydayLink: "레고 블록이 돌기와 홈으로 맞물리듯, 원자가 전자로 연결됩니다.",
    figure: "bond",
    captions: ["원자와 바깥 전자","전자 이동/공유","분자·화합물 형성"],
    quiz: [
      {
        question: "이온 결합의 특징은?",
        options: ["전자 공유만","전자 주고받아 정전기적 인력","중력만","소리"],
        answerIndex: 1,
        explanation: "양이온·음이온이 끌어당깁니다.",
      },
      {
        question: "공유 결합은?",
        options: ["전자쌍 공유","핵 융합만","광합성","지진"],
        answerIndex: 0,
        explanation: "전자를 함께 소유합니다.",
      },
      {
        question: "결합하는 이유의 쉬운 설명은?",
        options: ["심심해서","더 안정해지려고","색 때문에","무게만"],
        answerIndex: 1,
        explanation: "에너지적으로 안정한 배치를 향합니다.",
      }
    ],
  },
  {
    slug: "acid-base",
    name: "산과 염기",
    category: "화학",
    level: "elementary",
    summary: "산은 수소이온을 내기 쉽고, 염기는 그것을 받아 성질이 달라집니다.",
    steps: ["수용액에서 산은 신맛·낮은 pH, 염기는 미끄러운 느낌·높은 pH와 관련됩니다.","산과 염기가 만나면 중화되어 물과 염이 생길 수 있습니다.","지시약이나 pH 시험지로 대략적인 세기를 알 수 있습니다."],
    everydayLink: "식초는 산, 비누·베이킹소다는 염기성에 가깝게 느껴지는 생활 예입니다.",
    figure: "acidbase",
    captions: ["산: H⁺ 경향","염기: OH⁻/수용","중화로 물·염"],
    quiz: [
      {
        question: "낮은 pH에 가까운 것은?",
        options: ["강한 산 쪽","항상 염기","중성만","금속만"],
        answerIndex: 0,
        explanation: "pH가 낮을수록 산성입니다.",
      },
      {
        question: "중화의 결과는 흔히?",
        options: ["폭발만","물과 염","산소만","질소만"],
        answerIndex: 1,
        explanation: "산·염기 반응으로 물과 염이 생성될 수 있습니다.",
      },
      {
        question: "식초에 가까운 성질은?",
        options: ["강한 염기","산","중성 기체만","자석"],
        answerIndex: 1,
        explanation: "아세트산이 들어 산성을 띱니다.",
      }
    ],
  },
  {
    slug: "oxidation",
    name: "산화와 환원",
    category: "화학",
    level: "middle",
    summary: "전자를 잃으면 산화, 얻으면 환원으로 짝지어 일어납니다.",
    steps: ["철이 녹스는 것은 산소와 결합하며 전자를 잃는 산화의 예입니다.","한 물질이 전자를 잃으면 다른 물질이 그 전자를 얻습니다.","전지·호흡·연소도 넓은 의미의 산화·환원과 연결됩니다."],
    everydayLink: "사과 단면이 갈변하는 것도 공기 중 산소와 관련된 산화 현상입니다.",
    figure: "redox",
    captions: ["전자 이동","산화(전자 손실)","환원(전자 획득)"],
    quiz: [
      {
        question: "산화의 전자 관점 정의는?",
        options: ["전자 획득","전자 손실","중성자 증가","광자 흡수만"],
        answerIndex: 1,
        explanation: "전자를 잃는 과정이 산화입니다.",
      },
      {
        question: "환원은?",
        options: ["전자 획득","항상 녹슴","부피만 증가","소리"],
        answerIndex: 0,
        explanation: "전자를 얻는 과정입니다.",
      },
      {
        question: "철 녹의 쉬운 설명은?",
        options: ["철이 산소와 반응해 산화","철이 얼음으로 변함","자석 소멸","광합성"],
        answerIndex: 0,
        explanation: "철의 산화로 녹이 생깁니다.",
      }
    ],
  },
  {
    slug: "water-molecule",
    name: "물 분자",
    category: "화학",
    level: "middle",
    summary: "산소 하나와 수소 둘이 꺾인 모양으로 결합해 특이한 성질을 냅니다.",
    steps: ["H₂O는 산소 쪽이 약간 음, 수소 쪽이 약간 양인 극성 분자입니다.","물 분자끼리 수소결합으로 끌어당겨 끓는점이 비교적 높습니다.","극성 덕분에 많은 물질을 녹이는 ‘만능 용매’에 가깝습니다."],
    everydayLink: "설탕이 물에 잘 녹는 이유는 물 분자가 설탕 분자 주위를 감싸기 때문입니다.",
    figure: "water",
    captions: ["H-O-H 굽은 구조","극성·수소결합","용매 작용"],
    quiz: [
      {
        question: "물의 화학식은?",
        options: ["CO₂","H₂O","O₂","NaCl"],
        answerIndex: 1,
        explanation: "수소 2, 산소 1입니다.",
      },
      {
        question: "물이 극성이라는 뜻은?",
        options: ["전하 쏠림이 있음","항상 자석","네모 모양","기체만"],
        answerIndex: 0,
        explanation: "부분 전하가 있어 극성을 띱니다.",
      },
      {
        question: "수소결합의 영향은?",
        options: ["끓는점이 낮아만 짐","분자 간 인력으로 성질 변화","색깔만","무취만"],
        answerIndex: 1,
        explanation: "높은 끓는점·표면장력 등에 기여합니다.",
      }
    ],
  },
  {
    slug: "dissolve",
    name: "용해",
    category: "화학",
    level: "elementary",
    summary: "용매 분자가 용질을 둘러싸 고르게 섞인 용액을 만듭니다.",
    steps: ["용질이 용매 속으로 흩어지며 입자 단위로 섞입니다.","‘비슷한 것끼리’ 잘 녹는 경향이 있습니다(극성·비극성).","온도·저어 주기가 용해 속도에 영향을 줍니다."],
    everydayLink: "코코아 가루를 따뜻한 우유에 저으면 더 빨리 녹는 것이 용해입니다.",
    figure: "dissolve",
    captions: ["용질 입자","용매가 둘러쌈","균일 용액"],
    quiz: [
      {
        question: "용해의 결과는?",
        options: ["항상 침전만","용액(고르게 섞임)","폭발","고체만"],
        answerIndex: 1,
        explanation: "용질이 용매에 분산됩니다.",
      },
      {
        question: "잘 녹는 조합의 경향은?",
        options: ["아무거나","성질이 비슷한 끼리","항상 기름+물","금속+나무"],
        answerIndex: 1,
        explanation: "극성은 극성, 비극성은 비극성에 잘 녹습니다.",
      },
      {
        question: "저으면 빨라지는 이유는?",
        options: ["마법","새 용매가 용질에 닿음","중력 소멸","자석"],
        answerIndex: 1,
        explanation: "접촉이 늘어 용해가 빨라집니다.",
      }
    ],
  },
  {
    slug: "combustion",
    name: "연소",
    category: "화학",
    level: "elementary",
    summary: "연료가 산소와 빠르게 반응하며 열과 빛을 내는 산화 반응입니다.",
    steps: ["연료, 산소, 점화원(열)이 모여야 불이 유지됩니다.","반응이 진행되며 이산화탄소·물 등이 생기고 에너지가 방출됩니다.","산소 공급을 끊거나 냉각하면 불을 끌 수 있습니다."],
    everydayLink: "가스레인지 불꽃이 음식에 열을 주는 바로 그 반응입니다.",
    figure: "combustion",
    captions: ["연료","산소 공급","열·빛 방출"],
    quiz: [
      {
        question: "연소에 필요한 세 가지는?",
        options: ["연료·산소·열","물·얼음·바람","자석·소리·빛","돌·흙·모래"],
        answerIndex: 0,
        explanation: "연소의 삼각형입니다.",
      },
      {
        question: "연소는 어떤 반응에 가깝나?",
        options: ["빠른 산화","광합성","응결만","승화만"],
        answerIndex: 0,
        explanation: "산소와 결합하며 에너지를 냅니다.",
      },
      {
        question: "불을 끄는 방법의 예는?",
        options: ["산소 차단","연료 더 넣기","산소 늘리기","점화 강화"],
        answerIndex: 0,
        explanation: "조건 중 하나를 제거합니다.",
      }
    ],
  },
  {
    slug: "catalyst",
    name: "촉매",
    category: "화학",
    level: "middle",
    summary: "자신은 거의 변하지 않으면서 반응을 빠르게 돕는 물질입니다.",
    steps: ["촉매는 반응이 넘어야 할 ‘언덕’을 낮춰 줍니다.","같은 양으로도 여러 번 반응을 도울 수 있습니다.","자동차 촉매변환기·효소가 대표적 예입니다."],
    everydayLink: "미끄럼틀을 낮추면 아이들이 더 쉽게 내려가듯, 반응이 쉬워집니다.",
    figure: "catalyst",
    captions: ["반응물","낮은 에너지 경로","생성물·촉매 유지"],
    quiz: [
      {
        question: "촉매의 핵심은?",
        options: ["반응 속도 증가(자신은 소모 적음)","항상 연료","생성물 제거","냉각만"],
        answerIndex: 0,
        explanation: "활성화 경로를 바꿔 속도를 높입니다.",
      },
      {
        question: "생체 촉매의 예는?",
        options: ["효소","모래","유리","나무판"],
        answerIndex: 0,
        explanation: "효소가 생체 촉매입니다.",
      },
      {
        question: "촉매가 없는 반응과 비교하면?",
        options: ["보통 더 느림","항상 더 빠름","질량 증가","색만 변함"],
        answerIndex: 0,
        explanation: "촉매가 있으면 더 빠르게 진행되는 경우가 많습니다.",
      }
    ],
  },
  {
    slug: "electrolysis",
    name: "전기분해",
    category: "화학",
    level: "middle",
    summary: "전기 에너지로 화합물을 강제 분해하는 산화·환원 반응입니다.",
    steps: ["전극에 전압을 걸면 이온이 이동하기 시작합니다.","한쪽에서는 전자를 얻고(환원), 다른쪽에서는 잃습니다(산화).","물을 전기분해하면 수소와 산소 기체를 얻을 수 있습니다."],
    everydayLink: "충전식 배터리에 전기를 넣어 물질을 ‘되돌리는’ 과정과 맞닿아 있습니다.",
    figure: "electrolysis",
    captions: ["전원·전극","이온 이동","기체/생성물 발생"],
    quiz: [
      {
        question: "전기분해에 필요한 것은?",
        options: ["전기 에너지","항상 햇빛만","바람만","소리"],
        answerIndex: 0,
        explanation: "전기로 비자발적 반응을 일으킵니다.",
      },
      {
        question: "물 전기분해 생성물은?",
        options: ["수소와 산소","질소만","헬륨","네온"],
        answerIndex: 0,
        explanation: "H₂와 O₂가 발생합니다.",
      },
      {
        question: "이온의 역할은?",
        options: ["전하 운반","장식","부력만","향"],
        answerIndex: 0,
        explanation: "용액에서 전류를 나르는 데 기여합니다.",
      }
    ],
  },
  {
    slug: "polymer",
    name: "고분자(플라스틱)",
    category: "화학",
    level: "middle",
    summary: "작은 단위(단량체)가 길게 반복 연결되어 플라스틱 등을 만듭니다.",
    steps: ["작은 분자가 사슬처럼 이어지면 고분자가 됩니다.","사슬의 종류·길이에 따라 딱딱하거나 늘어나는 성질이 달라집니다.","가볍고 성형이 쉬워 생활용품에 널리 쓰이지만 폐기·재활용이 과제입니다."],
    everydayLink: "페트병·비닐봉지도 작은 분자들이 길게 이어진 고분자입니다.",
    figure: "polymer",
    captions: ["단량체","긴 사슬 연결","플라스틱 성질"],
    quiz: [
      {
        question: "고분자의 기본 단위는?",
        options: ["행성","단량체","대륙","은하"],
        answerIndex: 1,
        explanation: "단량체가 반복 연결됩니다.",
      },
      {
        question: "플라스틱이 다양한 이유는?",
        options: ["사슬 구조·첨가물 차이","항상 동일","색깔만","무게만"],
        answerIndex: 0,
        explanation: "분자 구조에 따라 물성이 달라집니다.",
      },
      {
        question: "환경 이슈와 관련된 것은?",
        options: ["분해가 느린 폐기물","항상 즉시 사라짐","산소 생성","지진 유발"],
        answerIndex: 0,
        explanation: "난분해성으로 축적될 수 있습니다.",
      }
    ],
  },
  {
    slug: "earthquake",
    name: "지진",
    category: "지구과학",
    level: "elementary",
    summary: "땅속 암석이 쌓인 힘을 견디지 못하고 어긋나며 땅이 흔들립니다.",
    steps: ["판이 움직이며 암석에 힘이 쌓입니다.","한계를 넘으면 단층이 미끄러지며 에너지가 파동으로 퍼집니다.","진원에서 생긴 파동이 지표면(진앙 부근)을 흔들어 피해를 줄 수 있습니다."],
    everydayLink: "굽힌 자작나무 자가 갑자기 펴지며 움찔하듯, 쌓인 힘이 한순간에 풀립니다.",
    figure: "earthquake",
    captions: ["판 경계·응력 축적","단층 미끄러짐","지진파 전파"],
    quiz: [
      {
        question: "지진의 직접 원인은?",
        options: ["구름","단층이 어긋나며 에너지 방출","조수만","바람만"],
        answerIndex: 1,
        explanation: "암석이 파열·미끄러지며 파동이 납니다.",
      },
      {
        question: "진원은?",
        options: ["지표면 피해 중심만","지하에서 파열이 시작된 곳","대기권","해수면만"],
        answerIndex: 1,
        explanation: "에너지가 방출되기 시작한 지하 위치입니다.",
      },
      {
        question: "판의 움직임과 관계는?",
        options: ["무관","응력 축적의 배경","광합성","소화"],
        answerIndex: 1,
        explanation: "판 운동이 힘을 쌓이게 합니다.",
      }
    ],
  },
  {
    slug: "plate-tectonics",
    name: "판구조운동",
    category: "지구과학",
    level: "middle",
    summary: "지구 표면의 딱딱한 판들이 맨틀 위에서 서서히 움직입니다.",
    steps: ["암석권은 여러 조각(판)으로 나뉘어 있습니다.","맨틀의 대류 등으로 판이 멀어지거나 충돌·미끄러집니다.","그 경계에서 지진·화산·산맥이 잘 생깁니다."],
    everydayLink: "뜨신 수프 위 얇은 막이 갈라져 움직이듯, 지각판이 움직입니다.",
    figure: "plates",
    captions: ["암석권 판","맨틀 대류","경계에서 지질 활동"],
    quiz: [
      {
        question: "판이 움직이는 배경으로 자주 드는 것은?",
        options: ["맨틀 대류 등","달의 노래","도시 소음","와이파이"],
        answerIndex: 0,
        explanation: "지구 내부 열과 관련된 운동입니다.",
      },
      {
        question: "판 경계에서 흔한 현상은?",
        options: ["지진·화산","광합성만","소화만","발효만"],
        answerIndex: 0,
        explanation: "힘이 집중되어 지질 활동이 활발합니다.",
      },
      {
        question: "판구조론이 설명하는 것은?",
        options: ["대륙·해저 분포와 지질 활동","요리법","문법","축구 규칙"],
        answerIndex: 0,
        explanation: "지구 표면 대형 구조를 설명합니다.",
      }
    ],
  },
  {
    slug: "volcano",
    name: "화산",
    category: "지구과학",
    level: "elementary",
    summary: "마그마가 지표면으로 올라와 용암·화산재 등을 분출합니다.",
    steps: ["지하 깊은 곳의 암석이 녹아 마그마가 됩니다.","가벼운 마그마와 가스가 상승하며 통로를 만듭니다.","분출 형태에 따라 조용한 용암 흐름이나 폭발적 분출이 나타납니다."],
    everydayLink: "탄산음료를 흔든 뒤 뚜껑을 열면 거품이 솟구치는 것과 비슷합니다.",
    figure: "volcano",
    captions: ["마그마방","화도(통로)","용암·화산재 분출"],
    quiz: [
      {
        question: "화산 분출물의 근원은?",
        options: ["마그마","구름만","바닷물만","모래바람만"],
        answerIndex: 0,
        explanation: "녹은 암석(마그마)과 가스입니다.",
      },
      {
        question: "폭발이 커지는 데 영향을 주는 것은?",
        options: ["가스·점성 등","잎 색깔","와이파이","소화효소"],
        answerIndex: 0,
        explanation: "가스 함량과 마그마 성질이 중요합니다.",
      },
      {
        question: "화산이 많은 곳은?",
        options: ["판 경계 부근","항상 평지만","사막만","극지방만"],
        answerIndex: 0,
        explanation: "판 경계에서 마그마 활동이 활발합니다.",
      }
    ],
  },
  {
    slug: "tsunami",
    name: "쓰나미",
    category: "지구과학",
    level: "middle",
    summary: "해저 지진 등으로 바닷물이 한꺼번에 밀려 거대한 파도가 됩니다.",
    steps: ["해저가 갑자기 위아래로 움직이면 바닷물이 밀립니다.","깊은 바다에서는 빠르고 낮지만, 얕은 해안에 오면 높이가 커집니다.","해안에서는 빠른 대피가 가장 중요합니다."],
    everydayLink: "욕조 물을 한쪽으로 밀면 벽에 부딪혀 높아지듯, 해안에서 파고가 커집니다.",
    figure: "tsunami",
    captions: ["해저 지각 변동","해양 장파 전파","연안에서 파고 증가"],
    quiz: [
      {
        question: "쓰나미의 흔한 원인은?",
        options: ["해저 지진 등","산불만","무지개","광합성"],
        answerIndex: 0,
        explanation: "해저 지각 변동이 대표적입니다.",
      },
      {
        question: "해안에서 위험해지는 이유는?",
        options: ["파고가 커지고 물이 내륙으로","항상 낮아짐","바람만","색 변화"],
        answerIndex: 0,
        explanation: "얕아지며 파고가 증가합니다.",
      },
      {
        question: "올바른 행동은?",
        options: ["해변에서 구경","즉시 고지대로 대피","바다로 진입","무시"],
        answerIndex: 1,
        explanation: "경보 시 신속 대피가 우선입니다.",
      }
    ],
  },
  {
    slug: "water-cycle",
    name: "물의 순환",
    category: "지구과학",
    level: "elementary",
    summary: "증발·응결·강수로 물이 바다·대기·육지를 끊임없이 오갑니다.",
    steps: ["태양열이 바다·호수의 물을 증발시킵니다.","수증기가 식어 구름이 되고 비·눈으로 내립니다.","강과 지하수로 다시 바다로 돌아가 순환이 이어집니다."],
    everydayLink: "젖은 빨래가 마르고, 차가운 컵에 물방울이 생기는 일의 지구 규모 버전입니다.",
    figure: "watercycle",
    captions: ["증발","응결·강수","유출·바다 회귀"],
    quiz: [
      {
        question: "증발을 주로 일으키는 에너지는?",
        options: ["태양열","달빛만","지진","자석"],
        answerIndex: 0,
        explanation: "태양 에너지가 핵심입니다.",
      },
      {
        question: "구름이 되는 과정은?",
        options: ["응결","연소","광합성","산화만"],
        answerIndex: 0,
        explanation: "수증기가 물방울·얼음으로 응결합니다.",
      },
      {
        question: "순환의 결과는?",
        options: ["물이 지구에서 사라짐","물 자원이 재분배되며 순환","대기 소멸","지각 소멸"],
        answerIndex: 1,
        explanation: "닫힌 시스템에 가깝게 순환합니다.",
      }
    ],
  },
  {
    slug: "seasons",
    name: "계절의 변화",
    category: "지구과학",
    level: "elementary",
    summary: "지구 자전축이 기울어 태양빛을 받는 양이 달라져 계절이 바뀝니다.",
    steps: ["지구는 자전축이 약 23.5도 기울어진 채 공전합니다.","기울어진 반구가 태양 쪽으로 향하면 낮이 길고 기온이 높아집니다.","반대 반구는 겨울이 되어, 북·남반구 계절이 반대입니다."],
    everydayLink: "손전등을 비스듬히 비추면 바닥에 빛이 넓고 약해지듯, 겨울 햇빛이 약합니다.",
    figure: "seasons",
    captions: ["기울어진 자전축","공전 위치","일사량 차이 → 계절"],
    quiz: [
      {
        question: "계절의 주된 이유는?",
        options: ["지구-태양 거리만","자전축 기울기","달에만","해류만"],
        answerIndex: 1,
        explanation: "축 기울기로 일사 조건이 달라집니다.",
      },
      {
        question: "북반구 여름일 때 남반구는?",
        options: ["여름","겨울에 가까움","항상 봄","없음"],
        answerIndex: 1,
        explanation: "반구가 반대 계절입니다.",
      },
      {
        question: "겨울에 추운 쉬운 설명은?",
        options: ["햇빛이 비스듬·낮 짧음","태양이 꺼짐","지구 정지","대기 없음"],
        answerIndex: 0,
        explanation: "단위면적당 에너지와 낮 길이가 줄습니다.",
      }
    ],
  },
  {
    slug: "greenhouse-effect",
    name: "온실효과",
    category: "지구과학",
    level: "middle",
    summary: "대기 기체가 지표면에서 나간 열을 가둬 지구를 따뜻하게 유지합니다.",
    steps: ["태양의 짧은 파장 빛은 대기를 지나 지면을 데웁니다.","지면은 긴 파장 열(적외선)을 다시 내보냅니다.","온실기체가 그 일부를 흡수·재방출해 평균 기온을 높입니다."],
    everydayLink: "이불 속이 따뜻한 것처럼, 대기가 열을 가둬 줍니다. 너무 두꺼우면 과열됩니다.",
    figure: "greenhouse",
    captions: ["태양 단파 유입","지면 장파 방출","온실기체 재흡수"],
    quiz: [
      {
        question: "온실효과의 기본 역할은?",
        options: ["지구를 적당히 보온","산소만 제거","바다 증발 금지","자전 정지"],
        answerIndex: 0,
        explanation: "자연 온실효과가 생명에 적합한 온도를 돕습니다.",
      },
      {
        question: "온실기체의 예는?",
        options: ["이산화탄소 등","질소만 100%","아르곤만","네온만"],
        answerIndex: 0,
        explanation: "CO₂, 메탄, 수증기 등이 대표적입니다.",
      },
      {
        question: "농도가 과도하면?",
        options: ["추가 온난화 압력","항상 무관","계절 소멸","중력 증가"],
        answerIndex: 0,
        explanation: "더 많은 열이 갇혀 기온 상승에 기여할 수 있습니다.",
      }
    ],
  },
  {
    slug: "moon-tide",
    name: "조석(밀물·썰물)",
    category: "지구과학",
    level: "elementary",
    summary: "달(과 태양)의 중력이 바닷물을 끌어 해수면이 주기적으로 오르내립니다.",
    steps: ["달이 가까운 쪽 바닷물을 더 세게 끌어 해수면이 높아집니다.","지구 반대쪽에서도 상대적 효과로 부풀어 하루 두 번의 밀물이 생깁니다.","태양과 일직선일 때 조차가 더 커지는 사리 등이 나타납니다."],
    everydayLink: "해변에서 물이 빠졌다 들어오는 일상이 바로 조석입니다.",
    figure: "tide",
    captions: ["달의 중력","조석 벌지","밀물·썰물 주기"],
    quiz: [
      {
        question: "조석의 주된 원인은?",
        options: ["달의 중력 등","배 엔진","산불","와이파이"],
        answerIndex: 0,
        explanation: "천체의 기조력이 해수를 변형합니다.",
      },
      {
        question: "하루 대략 몇 번의 밀물이 흔한가?",
        options: ["보통 두 번 전후","100번","0번만","50번"],
        answerIndex: 0,
        explanation: "반일주조가 흔합니다.",
      },
      {
        question: "사리에 조차가 큰 이유는?",
        options: ["달·태양 효과가 겹침","바람이 없어서","지진만","광합성"],
        answerIndex: 0,
        explanation: "일직선 배열 때 기조력이 합쳐집니다.",
      }
    ],
  },
  {
    slug: "rock-cycle",
    name: "암석의 순환",
    category: "지구과학",
    level: "middle",
    summary: "화성암·퇴적암·변성암이 풍화·용융·변성으로 서로 바뀝니다.",
    steps: ["마그마가 식으면 화성암이 됩니다.","부서진 알갱이가 쌓이고 굳으면 퇴적암, 열·압력을 받으면 변성암이 됩니다.","다시 녹으면 마그마로 돌아가 순환이 이어집니다."],
    everydayLink: "레고를 조립·분해·다시 조립하듯, 암석도 형태를 바꾸며 순환합니다.",
    figure: "rockcycle",
    captions: ["용융·응결","풍화·퇴적","변성·재용융"],
    quiz: [
      {
        question: "마그마가 식어 되는 암석은?",
        options: ["화성암","구름","얼음만","토탄만"],
        answerIndex: 0,
        explanation: "화성암입니다.",
      },
      {
        question: "퇴적암의 시작은?",
        options: ["입자 퇴적","즉시 마그마만","금속 제련","광합성"],
        answerIndex: 0,
        explanation: "퇴적물이 다져지고 굳습니다.",
      },
      {
        question: "변성암은?",
        options: ["열·압력으로 성질이 변한 암석","항상 액체","기체만","생물"],
        answerIndex: 0,
        explanation: "고체 상태에서 변성됩니다.",
      }
    ],
  },
  {
    slug: "atmosphere",
    name: "대기 구조",
    category: "지구과학",
    level: "middle",
    summary: "지구를 감싼 공기층이 고도에 따라 성질이 다른 층으로 나뉩니다.",
    steps: ["대류권에서 날씨가 만들어지고 우리가 숨 쉽니다.","성층권에는 오존층이 있어 해로운 자외선을 많이 막아 줍니다.","더 위층으로 갈수록 공기가 희박해지고 온도 변화가 달라집니다."],
    everydayLink: "산에 오르면 숨이 가쁜 것은 공기가 얇아지기 때문입니다.",
    figure: "atmosphere",
    captions: ["대류권·날씨","성층권·오존","고도↑ 밀도↓"],
    quiz: [
      {
        question: "날씨가 생기는 층은?",
        options: ["대류권","핵","맨틀만","외핵만"],
        answerIndex: 0,
        explanation: "대류권에서 기상 현상이 활발합니다.",
      },
      {
        question: "오존층의 이점은?",
        options: ["자외선 차단","산소 제거","지진 유발","조석"],
        answerIndex: 0,
        explanation: "유해 자외선을 흡수합니다.",
      },
      {
        question: "고도가 높아지면 공기는?",
        options: ["보통 더 희박","항상 더 진함","물로 변함","돌이 됨"],
        answerIndex: 0,
        explanation: "밀도가 감소합니다.",
      }
    ],
  },
  {
    slug: "weather-front",
    name: "전선과 날씨",
    category: "지구과학",
    level: "middle",
    summary: "성질이 다른 공기 덩어리가 만나 구름·비·바람 변화가 생깁니다.",
    steps: ["따뜻한 공기와 찬 공기가 만나면 경계를 전선이라 합니다.","따뜻한 공기가 밀려 올라가면 냉각·응결로 구름과 강수가 생깁니다.","한랭전선·온난전선에 따라 비의 형태와 기온 변화가 달라집니다."],
    everydayLink: "뜨거운 방과 추운 복도 사이 문이 열리면 바람이 생기듯, 공기 덩어리가 충돌합니다.",
    figure: "front",
    captions: ["기단 충돌","강제 상승·응결","강수·기온 변화"],
    quiz: [
      {
        question: "전선이란?",
        options: ["기단의 경계","해저 단층만","세포막","전선(電線)만"],
        answerIndex: 0,
        explanation: "성질이 다른 공기의 경계면입니다.",
      },
      {
        question: "상승한 공기가 비를 만드는 이유는?",
        options: ["냉각·응결","가열만","산화","광합성"],
        answerIndex: 0,
        explanation: "수증기가 응결해 구름·강수가 됩니다.",
      },
      {
        question: "한랭전선이 지나가면 흔히?",
        options: ["기온 하강 등","항상 무풍 무변화","지진","만조만"],
        answerIndex: 0,
        explanation: "찬 공기로 교체되며 날씨가 급변할 수 있습니다.",
      }
    ],
  },
  {
    slug: "earth-magnetic-field",
    name: "지구 자기장",
    category: "지구과학",
    level: "middle",
    summary: "외핵의 움직이는 철 성분이 만드는 자기장이 지구를 감쌉니다.",
    steps: ["액체 외핵의 전도성 물질이 흐르며 자기장을 생성합니다.","자기장은 나침반이 북쪽을 가리키게 합니다.","태양풍의 하전 입자를 막아 대기를 보호하는 데 도움을 줍니다."],
    everydayLink: "나침반이 북쪽을 찾는 이유가 바로 지구 자기장입니다.",
    figure: "geomagnetic",
    captions: ["외핵 대류","자기권","태양풍 차폐"],
    quiz: [
      {
        question: "지구 자기장의 원천으로 꼽히는 곳은?",
        options: ["외핵","성층권만","달 표면","해수면만"],
        answerIndex: 0,
        explanation: "외핵의 역학이 중요합니다.",
      },
      {
        question: "나침반과의 관계는?",
        options: ["자침이 자기장에 정렬","무관","온도만","습도만"],
        answerIndex: 0,
        explanation: "지구 자기장이 방향을 줍니다.",
      },
      {
        question: "자기권의 이점은?",
        options: ["하전 입자 유입 완화","광합성 차단","조석 제거","판 정지"],
        answerIndex: 0,
        explanation: "태양풍으로부터 보호에 기여합니다.",
      }
    ],
  },
  {
    slug: "state-change",
    name: "상태 변화",
    category: "화학",
    level: "elementary",
    summary: "열이 오가면 고체가 액체·기체로, 또는 그 반대로 모습이 바뀝니다.",
    steps: ["얼음에 열을 주면 분자 움직임이 활발해져 녹아 물이 됩니다. 반대로 열을 빼앗기면 다시 굳어요.","물이 더 많은 열을 받으면 수증기가 되고, 식으면 다시 물방울이 됩니다. 물질 자체(H₂O)는 같고 ‘배열과 움직임’만 달라요.","압력솥처럼 압력을 바꾸면 끓는점도 달라집니다. 산꼭대기에서 밥이 설익는 이유도 이와 연결돼요."],
    everydayLink: "아이스크림이 녹고, 거울에 김이 서리는 모든 일이 상태 변화예요.",
    figure: "state-change",
    captions: ["열을 받으면 입자 운동↑","고체↔액체↔기체","물질은 같고 상태만 달라요"],
    quiz: [
      {
        question: "상태 변화에서 보통 변하지 않는 것은?",
        options: ["입자 운동","물질의 종류(분자)","부피","모양"],
        answerIndex: 1,
        explanation: "같은 물질이 모습만 바꿉니다.",
      },
      {
        question: "얼음→물 변화의 이름은?",
        options: ["응결","융해(녹음)","승화만","연소"],
        answerIndex: 1,
        explanation: "고체가 액체로 녹는 것이 융해입니다.",
      },
      {
        question: "수증기가 물방울 되는 것은?",
        options: ["증발","응결","승화","승온만"],
        answerIndex: 1,
        explanation: "기체가 액체로 바뀌는 응결입니다.",
      }
    ],
  },
  {
    slug: "friction",
    name: "마찰",
    category: "기계·물리",
    level: "elementary",
    summary: "맞닿은 표면이 미끄러짐을 가로막아 열을 만들고 속력을 줄입니다.",
    steps: ["손으로 책상을 문지르면 따뜻해지듯, 마찰은 운동 에너지를 열로 바꿔요.","신발 바닥의 울퉁불퉁한 무늬는 마찰을 키워 미끄러지지 않게 돕습니다.","너무 큰 마찰은 기계를 닳게 해서, 기름으로 마찰을 줄이기도 해요."],
    everydayLink: "브레이크가 차를 멈추게 하는 핵심이 바로 마찰입니다.",
    figure: "friction",
    captions: ["맞닿은 면","미끄럼을 방해하는 힘","열·마모 발생"],
    quiz: [
      {
        question: "마찰의 흔한 결과는?",
        options: ["항상 냉각","감속과 열","중력 소멸","질량 증가"],
        answerIndex: 1,
        explanation: "운동을 방해하며 열이 납니다.",
      },
      {
        question: "마찰을 줄이는 방법의 예는?",
        options: ["윤활유","사포질만","더 세게 누르기만","물 제거만"],
        answerIndex: 0,
        explanation: "윤활이 표면 마찰을 줄입니다.",
      },
      {
        question: "신발 무늬의 역할은?",
        options: ["장식만","마찰 증가로 미끄럼 방지","무게 감소만","방수만"],
        answerIndex: 1,
        explanation: "접지력을 높입니다.",
      }
    ],
  },
  {
    slug: "inertia",
    name: "관성",
    category: "기계·물리",
    level: "middle",
    summary: "힘없이 그냥 두면, 정지한 것은 멈추고 움직이는 것은 계속 가려 합니다.",
    steps: ["버스가 갑자기 출발하면 몸이 뒤로 쏠리는 느낌—그게 관성이에요. 몸은 아직 ‘멈춰 있으려’ 하거든요.","반대로 급정거하면 몸이 앞으로 쏠립니다. 계속 앞으로 가려는 성질 때문이에요.","안전벨트는 이 관성을 막아 충돌 때 몸을 좌석에 붙잡아 줍니다."],
    everydayLink: "테이블보를 재빨리 뽑아내도 접시가 남는 실험도 관성의 예예요.",
    figure: "inertia",
    captions: ["정지 유지 경향","운동 유지 경향","힘이 상태를 바꿈"],
    quiz: [
      {
        question: "급정거 때 몸이 앞으로 가는 이유는?",
        options: ["자석","관성","부력","광합성"],
        answerIndex: 1,
        explanation: "계속 운동하려는 성질입니다.",
      },
      {
        question: "관성을 바꾸는 것은?",
        options: ["힘(알짜힘)","이름","색깔","냄새"],
        answerIndex: 0,
        explanation: "힘이 운동 상태를 바꿉니다.",
      },
      {
        question: "안전벨트와 관성의 관계는?",
        options: ["무관","몸이 튀어나가려는 관성을 억제","가속만","냉각"],
        answerIndex: 1,
        explanation: "구속으로 충격을 줄입니다.",
      }
    ],
  },
  {
    slug: "density",
    name: "밀도",
    category: "기계·물리",
    level: "middle",
    summary: "같은 부피에 질량이 얼마나 빽빽한지를 나타내며, 뜨고 가라앉음을 설명합니다.",
    steps: ["같은 크기의 스티로폼과 돌 중 돌이 더 무거운 이유가 밀도예요. 입자가 더 빽빽하거나 무겁습니다.","물보다 밀도가 작은 나무는 뜨고, 큰 배는 겉보기 평균 밀도를 낮춰 떠요.","온도가 올라 팽창하면 같은 질량의 부피가 커져 밀도가 작아지기도 합니다."],
    everydayLink: "오일보다 물이 아래로 가는 드레싱 병도 밀도 차이예요.",
    figure: "density",
    captions: ["질량÷부피","밀도 크면 가라앉기 쉬움","평균 밀도로 부력 설명"],
    quiz: [
      {
        question: "밀도의 뜻에 가까운 것은?",
        options: ["색깔 진하기","단위 부피당 질량","높이","소리"],
        answerIndex: 1,
        explanation: "ρ = m/V 개념입니다.",
      },
      {
        question: "물에 뜨는 조건(단순화)은?",
        options: ["밀도가 물보다 작음","항상 금속","항상 무거움","투명"],
        answerIndex: 0,
        explanation: "평균 밀도가 작으면 뜹니다.",
      },
      {
        question: "배가 뜨는 쉬운 설명은?",
        options: ["평균 밀도를 낮춤","물이 싫어서","자석","GPS"],
        answerIndex: 0,
        explanation: "공기 공간을 포함해 평균 밀도가 작습니다.",
      }
    ],
  },
  {
    slug: "pressure",
    name: "압력",
    category: "기계·물리",
    level: "middle",
    summary: "힘을 면적으로 나눈 값으로, 뾰족할수록 같은 힘이 더 아프게 느껴집니다.",
    steps: ["눈 위에서 스키가 덜 빠지는 이유는 넓은 면적으로 힘을 나눠 압력이 작아지기 때문이에요.","주사 바늘이 가는 이유는 작은 면적에 힘을 모아 압력을 키우기 위함입니다.","유압 기계는 액체 압력을 전달해 작은 힘으로 큰 일을 하게 도와요."],
    everydayLink: "압정 끝이 뾰족한 이유도 압력 때문입니다.",
    figure: "pressure",
    captions: ["힘÷면적","면적 작으면 압력↑","유체에도 압력 전달"],
    quiz: [
      {
        question: "압력의 쉬운 식은?",
        options: ["힘×면적","힘÷면적","질량÷시간","거리÷시간"],
        answerIndex: 1,
        explanation: "P = F/A 입니다.",
      },
      {
        question: "넓은 스키가 덜 빠지는 이유?",
        options: ["압력 감소","압력 증가","중력 소멸","마찰 0"],
        answerIndex: 0,
        explanation: "면적이 커 압력이 줄어듭니다.",
      },
      {
        question: "유압과 압력의 관계는?",
        options: ["압력 전달로 힘 증폭 가능","무관","빛만","소리만"],
        answerIndex: 0,
        explanation: "닫힌 유체가 압력을 전달합니다.",
      }
    ],
  },
  {
    slug: "eye-vision",
    name: "눈의 시각",
    category: "생물",
    level: "elementary",
    summary: "각막·수정체가 빛을 꺾어 망막에 상을 맺히게 하고, 뇌가 해석합니다.",
    steps: ["카메라처럼 눈 앞쪽 렌즈(각막·수정체)가 빛을 모아 뒤쪽 스크린(망막)에 그림을 그려요.","망막의 세포가 빛 세기를 전기 신호로 바꿔 시신경을 통해 뇌로 보냅니다.","근시·원시는 상이 망막 앞뒤에 맺혀 초점이 안 맞는 상태라, 안경 렌즈로 보정합니다."],
    everydayLink: "카메라 초점 맞추기와 안경 도수가 바로 이 원리예요.",
    figure: "eye",
    captions: ["각막·수정체 굴절","망막에 결상","신경→뇌 해석"],
    quiz: [
      {
        question: "상이 맺히는 곳은?",
        options: ["각막만","망막","홍채만","속눈썹"],
        answerIndex: 1,
        explanation: "망막에 상이 맺힙니다.",
      },
      {
        question: "수정체의 역할은?",
        options: ["초점 조절(굴절)","피만 만듦","뼈 생성","청각"],
        answerIndex: 0,
        explanation: "두께를 바꿔 초점을 맞춥니다.",
      },
      {
        question: "안경이 돕는 것은?",
        options: ["빛의 경로 보정","냄새","중력","자기장만"],
        answerIndex: 0,
        explanation: "추가 굴절로 망막에 맞춥니다.",
      }
    ],
  },
  {
    slug: "mitosis",
    name: "체세포 분열",
    category: "생물",
    level: "middle",
    summary: "한 세포가 DNA를 복사한 뒤 둘로 나뉘어 몸이 자라고 재생됩니다.",
    steps: ["먼저 DNA를 꼭 복사해 ‘설계도’를 두 벌 만듭니다.","염색체들이 정렬된 뒤 양쪽으로 나뉘고, 세포질도 둘로 갈라져요.","상처가 아물거나 키가 클 때 수많은 세포가 이렇게 늘어납니다."],
    everydayLink: "피부의 낡은 세포가 새 세포로 바뀌는 과정도 분열 덕분이에요.",
    figure: "mitosis",
    captions: ["DNA 복제","염색체 분리","두 딸세포 형성"],
    quiz: [
      {
        question: "분열 전 꼭 하는 일은?",
        options: ["DNA 복제","뼈 제거","광합성만","증발"],
        answerIndex: 0,
        explanation: "유전 정보를 두 벌로 만듭니다.",
      },
      {
        question: "결과로 생기는 것은?",
        options: ["보통 유전적으로 비슷한 두 세포","항상 다른 종","기체만","암석"],
        answerIndex: 0,
        explanation: "체세포 분열은 동일한 정보 전달이 기본입니다.",
      },
      {
        question: "일상 예는?",
        options: ["피부 재생·성장","지진","조석만","연소만"],
        answerIndex: 0,
        explanation: "성장과 재생에 필요합니다.",
      }
    ],
  },
  {
    slug: "transpiration",
    name: "증산",
    category: "생물",
    level: "middle",
    summary: "잎의 기공으로 수증기가 나가며, 뿌리에서 물을 끌어올리는 힘이 생깁니다.",
    steps: ["잎 뒷면 기공이 열리면 수증기가 빠져나가요. 땀이 옷이 마르는 것과 비슷합니다.","잎에서 물이 빠지면 ‘빨대’처럼 줄기·뿌리 쪽으로 물이 연속해서 올라와요.","더운 날 식물이 시들어 보이는 것도 물 공급보다 증산이 클 때 생깁니다."],
    everydayLink: "화분에 물을 주는 이유 중 하나가 증산으로 빠진 물을 채우기 위해서예요.",
    figure: "transpiration",
    captions: ["기공으로 수증기 방출","줄기 물관 상승","뿌리 물 흡수"],
    quiz: [
      {
        question: "증산이 일어나는 주요 장소는?",
        options: ["잎 기공","씨앗만","꽃가루만","뿌리털만"],
        answerIndex: 0,
        explanation: "기공으로 수증기가 나갑니다.",
      },
      {
        question: "증산의 부수 효과는?",
        options: ["물·무기질 상승 도움","지진","발전","자석"],
        answerIndex: 0,
        explanation: "수분 기둥을 끌어올립니다.",
      },
      {
        question: "관련 지구과학 주제는?",
        options: ["물의 순환","핵융합","트랜지스터","QR"],
        answerIndex: 0,
        explanation: "증발·증산이 순환에 기여합니다.",
      }
    ],
  },
  {
    slug: "fermentation",
    name: "발효",
    category: "생물",
    level: "middle",
    summary: "미생물이 산소 없이도 당을 분해해 에너지와 맛·향 물질을 만듭니다.",
    steps: ["효모가 포도당을 분해하면 이산화탄소와 알코올이 생겨 빵이 부풀고 술이 돼요.","유산균은 젖산을 만들어 요거트·김치를 시큼하게 합니다.","산소가 충분할 때의 세포 호흡과 달리, 발효는 에너지를 더 적게 얻지만 특유의 산물을 만들어요."],
    everydayLink: "빵 반죽이 부푸는 구멍이 효모 발효의 이산화탄소예요.",
    figure: "fermentation",
    captions: ["미생물+당","산소 없이 분해","CO₂·산·향 생성"],
    quiz: [
      {
        question: "빵이 부푸는 기체는 주로?",
        options: ["산소","이산화탄소","헬륨","네온"],
        answerIndex: 1,
        explanation: "효모 발효로 CO₂가 납니다.",
      },
      {
        question: "발효의 특징은?",
        options: ["산소 없이도 가능(종류에 따라)","항상 광합성","항상 연소","자기장"],
        answerIndex: 0,
        explanation: "혐기적 대사의 한 형태입니다.",
      },
      {
        question: "김치와 관련 깊은 미생물은?",
        options: ["유산균","철광석","모래","유리"],
        answerIndex: 0,
        explanation: "젖산 발효가 풍미를 만듭니다.",
      }
    ],
  },
  {
    slug: "vaccine",
    name: "백신",
    category: "생물",
    level: "middle",
    summary: "약한 항원을 미리 보여 주어 면역이 ‘연습’하게 만드는 예방 방법입니다.",
    steps: ["백신은 병의 일부 성분이나 약하게 만든 형태를 몸에 알려 줍니다.","면역세포가 기억 세포를 만들어, 나중에 진짜 병원체가 오면 빠르게 대응해요.","개인 보호와 함께 집단 전파를 줄이는 데도 도움을 줄 수 있습니다."],
    everydayLink: "소방 훈련처럼, 실제 화재 전에 대피 연습을 하는 것과 비슷해요.",
    figure: "vaccine",
    captions: ["항원 제시","면역 기억 형성","재감염 시 빠른 대응"],
    quiz: [
      {
        question: "백신의 목적은?",
        options: ["면역 사전 훈련","뼈 강화만","발전","조석"],
        answerIndex: 0,
        explanation: "면역 기억을 만듭니다.",
      },
      {
        question: "기억 세포의 역할은?",
        options: ["재출현 시 신속 반응","소화만","광합성","마찰"],
        answerIndex: 0,
        explanation: "같은 항원에 빠르게 대응합니다.",
      },
      {
        question: "백신과 가장 가까운 비유는?",
        options: ["소방 훈련","로켓 발사","세탁","인쇄"],
        answerIndex: 0,
        explanation: "미리 연습해 대비합니다.",
      }
    ],
  },
  {
    slug: "neutralization",
    name: "중화 반응",
    category: "화학",
    level: "middle",
    summary: "산과 염기가 만나 서로의 성질을 줄이고 물과 염을 만듭니다.",
    steps: ["신 맛이 강한 산과, 미끄러운 염기(알칼리)를 적당히 섞으면 덜 자극적으로 변해요.","수소이온과 수산화이온이 만나 물이 되고, 남은 이온이 염을 이룹니다.","제산제가 위산을 달래거나, 토양 산도를 조절할 때 중화가 쓰입니다."],
    everydayLink: "벌에 쏘인 뒤 쓰는 약이나 속 쓰림 약이 중화와 관련되기도 해요.",
    figure: "acidbase",
    captions: ["산의 H⁺","염기의 OH⁻","물+염 생성"],
    quiz: [
      {
        question: "중화의 대표 생성물은?",
        options: ["물과 염","산소만","철만","오존만"],
        answerIndex: 0,
        explanation: "흔히 물과 염이 생깁니다.",
      },
      {
        question: "중화가 일어나려면?",
        options: ["산과 염기","돌과 나무만","자석만","전파만"],
        answerIndex: 0,
        explanation: "산·염기가 만납니다.",
      },
      {
        question: "일상 예는?",
        options: ["제산제와 위산","광합성만","지진만","와이파이"],
        answerIndex: 0,
        explanation: "산을 염기성 약으로 달랠 수 있습니다.",
      }
    ],
  },
  {
    slug: "rainbow",
    name: "무지개",
    category: "지구과학",
    level: "elementary",
    summary: "빗방울이 햇빛을 굴절·반사하며 색깔별로 나눠 보여 줍니다.",
    steps: ["햇빛은 여러 색이 섞인 빛이에요. 프리즘처럼 물방울 속에서 색마다 꺾이는 정도가 달라요.","물방울 안에서 반사된 빛이 다시 나와 우리 눈에 무지개 띠로 보입니다.","해가 등 뒤에 있고 앞에 비가 있을 때 잘 보여요."],
    everydayLink: "정원 호스 물보라에 작은 무지개가 생기는 것과 같아요.",
    figure: "prism",
    captions: ["백색광 입사","물방울에서 분산","색띠로 관측"],
    quiz: [
      {
        question: "무지개의 핵심 과정은?",
        options: ["빛의 분산","연소","발효","관성"],
        answerIndex: 0,
        explanation: "파장별 굴절 차이로 색이 갈라집니다.",
      },
      {
        question: "필요한 조건에 가까운 것은?",
        options: ["물방울+햇빛+각도","진공만","자석만","배터리"],
        answerIndex: 0,
        explanation: "광학 기하와 물방울이 필요합니다.",
      },
      {
        question: "관련 광학 도구는?",
        options: ["프리즘","망치","퓨즈","벨트"],
        answerIndex: 0,
        explanation: "프리즘도 빛을 분산시킵니다.",
      }
    ],
  },
  {
    slug: "aurora",
    name: "오로라",
    category: "지구과학",
    level: "middle",
    summary: "태양풍 입자가 지구 자기장에 유도되어 대기 분자와 부딪히며 빛을 냅니다.",
    steps: ["태양에서 날아온 하전 입자가 지구 근처에 도착합니다.","자기장이 입자들을 극지방 쪽으로 안내해요.","대기 산소·질소와 충돌하며 에너지가 빛(초록·붉은 장관)으로 나타납니다."],
    everydayLink: "형광등 안에서 기체가 빛나듯, 대기 입자가 들떴다가 빛을 내요.",
    figure: "geomagnetic",
    captions: ["태양풍 입자","자기권 유도","대기 충돌 발광"],
    quiz: [
      {
        question: "오로라와 직접 관련된 것은?",
        options: ["지구 자기장·태양풍","광합성만","세탁","QR"],
        answerIndex: 0,
        explanation: "자기권과 대기 발광입니다.",
      },
      {
        question: "잘 보이는 지역은?",
        options: ["극지방 근처","적도만 항상","해저만","사막만"],
        answerIndex: 0,
        explanation: "자기장 열린 극 근처에서 활발합니다.",
      },
      {
        question: "빛의 원인은?",
        options: ["대기 입자 들뜸 후 방출","달 반사만","자동차 헤드라이트","화산재만"],
        answerIndex: 0,
        explanation: "충돌로 들뜬 원자가 빛을 냅니다.",
      }
    ],
  },
  {
    slug: "typhoon",
    name: "태풍",
    category: "지구과학",
    level: "middle",
    summary: "따뜻한 바다에서 증발한 수증기의 에너지로 강하게 회전하는 폭풍입니다.",
    steps: ["바다에서 많은 수증기가 올라와 응결하며 열을 내놓아 공기가 상승합니다.","주위에서 공기가 빨려 들어오며 지구 자전의 영향으로 회전이 커져요.","육지에 오르거나 찬 바다를 만나 에너지원(수증기)이 줄면 약해집니다."],
    everydayLink: "목욕탕 수증기가 천장에서 물방울 되며 주변을 데우는 일과 비슷한 ‘응결열’이 엔진이에요.",
    figure: "typhoon",
    captions: ["따뜻한 바다·증발","응결·상승 기류","회전하는 폭풍 구조"],
    quiz: [
      {
        question: "태풍 에너지의 주요 원천은?",
        options: ["바다 수증기·응결열","지진만","달","배터리"],
        answerIndex: 0,
        explanation: "잠열이 폭풍을 키웁니다.",
      },
      {
        question: "육지에서 약해지는 이유?",
        options: ["수증기 공급 감소 등","항상 강해짐","자석","마찰 0"],
        answerIndex: 0,
        explanation: "에너지원이 줄고 마찰이 커집니다.",
      },
      {
        question: "관련 개념은?",
        options: ["물의 순환·전선·대기","트랜지스터만","효소만","QR만"],
        answerIndex: 0,
        explanation: "대기·물 순환과 연결됩니다.",
      }
    ],
  },
  {
    slug: "fossil",
    name: "화석",
    category: "지구과학",
    level: "elementary",
    summary: "옛날 생물의 흔적이 암석에 남아 과거의 환경과 진화를 알려 줍니다.",
    steps: ["죽은 생물이 빠르게 덮이면 부패가 느려져 형태가 암석화될 수 있어요.","지층 속 화석의 종류와 순서로 상대적인 나이를 비교합니다.","판이 움직여 화석이 멀리 떨어진 대륙에서 비슷하게 나오기도 해요."],
    everydayLink: "공룡 뼈 전시는 화석이 과거 생명을 복원하는 ‘시간 캡슐’임을 보여 줘요.",
    figure: "fossil",
    captions: ["생물 매몰","암석화·보존","지층으로 시대 읽기"],
    quiz: [
      {
        question: "화석이 알려 주는 것은?",
        options: ["과거 생물·환경","내일 날씨만","와이파이 비번","요리법"],
        answerIndex: 0,
        explanation: "고기후·진화 단서입니다.",
      },
      {
        question: "잘 만들어지려면?",
        options: ["빠른 매몰 등이 유리","항상 지상 방치","즉시 연소","증발만"],
        answerIndex: 0,
        explanation: "보존 조건이 중요합니다.",
      },
      {
        question: "판구조와 연결점은?",
        options: ["대륙 이동 증거","무관","소화만","LED"],
        answerIndex: 0,
        explanation: "유사 화석 분포가 이동을 시사합니다.",
      }
    ],
  },
  {
    slug: "erosion",
    name: "침식과 풍화",
    category: "지구과학",
    level: "elementary",
    summary: "물·바람·얼음·온도 변화가 암석을 부수고 옮겨 지형을 바꿉니다.",
    steps: ["풍화는 암석을 제자리에서 부수는 일, 침식은 그 조각을 옮기는 일에 가깝게 구분해요.","강물은 골짜기를 파고, 파도는 해안 절벽을 깎습니다.","옮겨진 퇴적물이 쌓이면 퇴적암이 되어 암석 순환으로 이어져요."],
    everydayLink: "모래사장·협곡의 모양이 오랜 침식의 결과입니다.",
    figure: "erosion",
    captions: ["풍화로 부서짐","물·바람 운반","퇴적·지형 변화"],
    quiz: [
      {
        question: "침식의 쉬운 설명은?",
        options: ["물질을 깎아 옮김","광합성","발효","충전"],
        answerIndex: 0,
        explanation: "운반을 포함한 깎임입니다.",
      },
      {
        question: "강이 만드는 지형의 예는?",
        options: ["골짜기·삼각주 등","오로라","트랜지스터","백신"],
        answerIndex: 0,
        explanation: "유수 작용의 결과입니다.",
      },
      {
        question: "이어지는 주제는?",
        options: ["암석의 순환","스피커","QR","퓨즈"],
        answerIndex: 0,
        explanation: "퇴적·변성으로 순환합니다.",
      }
    ],
  },
  {
    slug: "heat-transfer",
    name: "열의 이동",
    category: "기계·물리",
    level: "elementary",
    summary: "전도·대류·복사 세 가지 방식으로 열이 뜨거운 곳에서 차가운 곳으로 흘러갑니다.",
    steps: ["전도: 금속 냄비 손잡이가 뜨거워지듯, 맞닿은 입자끼리 진동을 전달해요.","대류: 따뜻한 공기가 올라가고 찬 공기가 내려오며 순환합니다.","복사: 햇빛이 우주 진공을 지나 얼굴을 데우듯, 전자기파로 열이 전달돼요."],
    everydayLink: "보온병은 전도·대류·복사를 막아 음료 온도를 지켜 줘요.",
    figure: "heat-transfer",
    captions: ["전도(접촉)","대류(유체 이동)","복사(전자기파)"],
    quiz: [
      {
        question: "햇빛이 피부를 데우는 주된 방식은?",
        options: ["복사","전도만","발효","삼투"],
        answerIndex: 0,
        explanation: "복사 열전달입니다.",
      },
      {
        question: "금속이 빨리 뜨거운 이유는?",
        options: ["전도가 잘됨","항상 대류만","자석","밀도 0"],
        answerIndex: 0,
        explanation: "열전도율이 높습니다.",
      },
      {
        question: "난방 때 천장 근처가 더 따뜻한 이유?",
        options: ["따뜻한 공기 상승(대류)","중력 소멸","마찰력","DNA"],
        answerIndex: 0,
        explanation: "대류 순환입니다.",
      }
    ],
  },
  {
    slug: "reflection",
    name: "빛의 반사",
    category: "기계·물리",
    level: "elementary",
    summary: "빛이 표면에 부딪혀 되돌아오며, 입사각과 반사각이 같아집니다.",
    steps: ["거울처럼 매끈한 면에서는 빛이 규칙적으로 반사되어 또렷한 상이 보여요."," rough한 벽에서는 난반사가 일어나 여러 방향으로 흩어 방이 밝아집니다.","입사각=반사각 규칙은 당구공 궤적처럼 예측 가능해요."],
    everydayLink: "셀카 카메라와 교통 거울이 반사를 이용합니다.",
    figure: "reflection",
    captions: ["입사광","반사광","입사각=반사각"],
    quiz: [
      {
        question: "반사의 기본 규칙은?",
        options: ["입사각=반사각","항상 흡수","질량 보존만","중화"],
        answerIndex: 0,
        explanation: "반사의 법칙입니다.",
      },
      {
        question: "거울 상이 또렷한 이유?",
        options: ["정반사","발효","지진","밀도만"],
        answerIndex: 0,
        explanation: "규칙 반사로 상이 유지됩니다.",
      },
      {
        question: "방이 고르게 밝은 데 도움 되는 것은?",
        options: ["난반사","진공만","퓨즈","벨트"],
        answerIndex: 0,
        explanation: "빛이 여러 방향으로 퍼집니다.",
      }
    ],
  },
  {
    slug: "buoyancy",
    name: "부력",
    category: "기계·물리",
    level: "elementary",
    summary: "유체가 물체를 밀어 올리는 힘으로, 밀어낸 유체의 무게와 같습니다.",
    steps: ["물속에 공을 누르면 위로 떠오르려는 느낌을 받아요. 그게 부력입니다.","물체가 밀어낸 물의 무게만큼 위로 힘이 생깁니다(아르키메데스).","잠수함은 물을 넣거나 빼 무게를 바꿔 부력과 균형을 조절해요."],
    everydayLink: "수영장에서 몸이 가벼워지는 느낌이 부력입니다.",
    figure: "buoyancy",
    captions: ["유체에 잠김","밀어낸 유체 무게=부력","뜨고 가라앉음 결정"],
    quiz: [
      {
        question: "부력의 크기는?",
        options: ["밀어낸 유체 무게","항상 0","물체 색","소리"],
        answerIndex: 0,
        explanation: "아르키메데스 원리입니다.",
      },
      {
        question: "뜨는 조건(단순화)?",
        options: ["부력 ≥ 무게","항상 가라앉음","자석","온도만"],
        answerIndex: 0,
        explanation: "알짜힘이 위 또는 0이면 뜹니다.",
      },
      {
        question: "관련 주제는?",
        options: ["밀도·잠수함","백신만","QR만","LED만"],
        answerIndex: 0,
        explanation: "밀도와 직결됩니다.",
      }
    ],
  },
  {
    slug: "sound-wave",
    name: "소리(음파)",
    category: "기계·물리",
    level: "elementary",
    summary: "물체 진동이 공기 밀도 변화를 만들며 귀로 전달되는 파동입니다.",
    steps: ["북을 치면 북면이 앞뒤로 흔들리며 공기를 밀고 당겨요.","공기의 촘촘·성김이 파도처럼 퍼져 귀의 고막을 울립니다.","진공에서는 전달할 매질이 없어 소리가 들리지 않아요."],
    everydayLink: "스피커 진동판이 바로 이 음파를 의도적으로 만듭니다.",
    figure: "sound",
    captions: ["진동원","공기 밀도 파동","고막 진동"],
    quiz: [
      {
        question: "소리의 본질은?",
        options: ["매질 진동 파동","빛만","정적 자기만","냄새"],
        answerIndex: 0,
        explanation: "역학적 파동입니다.",
      },
      {
        question: "진공에서 소리가?",
        options: ["전달 어려움","더 큼","항상 음악","색깔"],
        answerIndex: 0,
        explanation: "매질이 필요합니다.",
      },
      {
        question: "관련 기기?",
        options: ["스피커","화산만","판만","화석만"],
        answerIndex: 0,
        explanation: "진동판으로 음파를 만듭니다.",
      }
    ],
  },
  {
    slug: "ecosystem",
    name: "생태계",
    category: "생물",
    level: "elementary",
    summary: "생물과 환경이 물질·에너지를 주고받으며 이루는 전체 시스템입니다.",
    steps: ["생산자가 빛으로 양분을 만들고, 소비자가 먹고, 분해자가 되돌려요.","물·탄소·질소 같은 물질은 순환하고, 에너지는 흘러가며 일부가 열로 빠져나갑니다.","한 종이 사라지면 먹이그물 전체가 흔들릴 수 있어요."],
    everydayLink: "공원·논·바다가 모두 서로 다른 생태계예요.",
    figure: "foodchain",
    captions: ["생물 구성원","물질 순환","에너지 흐름"],
    quiz: [
      {
        question: "생태계에 포함되는 것은?",
        options: ["생물+환경","기계만","전파만","퓨즈만"],
        answerIndex: 0,
        explanation: "상호작용하는 전체입니다.",
      },
      {
        question: "분해자의 역할은?",
        options: ["물질 되돌리기","태양 생성","지진","인쇄"],
        answerIndex: 0,
        explanation: "유기물을 분해합니다.",
      },
      {
        question: "관련 주제는?",
        options: ["먹이그물·광합성","브레이크만","NFC만","나침반만"],
        answerIndex: 0,
        explanation: "에너지·물질 흐름과 연결됩니다.",
      }
    ],
  },
  {
    slug: "pH-scale",
    name: "pH",
    category: "화학",
    level: "elementary",
    summary: "용액이 얼마나 산성·염기성인지 나타내는 척도로, 7 근처가 중성입니다.",
    steps: ["pH가 작을수록 산성이 강하고, 클수록 염기성이 강해요.","지시약이나 pH 시험지가 색으로 대략적인 값을 알려 줍니다.","우리 몸·토양·바닷물의 pH가 조금만 바뀌어도 생명 활동에 큰 영향을 줄 수 있어요."],
    everydayLink: "수영장 물 관리나 화장품 성분 표시에도 pH가 나와요.",
    figure: "acidbase",
    captions: ["산성(낮은 pH)","중성(~7)","염기성(높은 pH)"],
    quiz: [
      {
        question: "pH 7에 가까운 것은?",
        options: ["중성","강한 산만","항상 염기","고체만"],
        answerIndex: 0,
        explanation: "순수 물에 가깝게 중성으로 둡니다.",
      },
      {
        question: "식초에 가까운 쪽은?",
        options: ["낮은 pH(산성)","높은 pH만","pH 14만","pH 없음"],
        answerIndex: 0,
        explanation: "산성입니다.",
      },
      {
        question: "관련 반응은?",
        options: ["산·염기·중화","양력만","관성만","조석만"],
        answerIndex: 0,
        explanation: "산도 개념과 직결됩니다.",
      }
    ],
  },
  {
    slug: "diffusion",
    name: "확산",
    category: "화학",
    level: "middle",
    summary: "입자가 스스로 퍼져 농도가 고르게 되려는 현상입니다.",
    steps: ["향수를 뿌리면 방 전체에 냄새가 퍼지는 게 확산이에요.","입자는 무작위로 움직이며 빽빽한 곳에서 성긴 곳으로 순이동이 나타납니다.","온도가 높을수록 움직임이 활발해 확산이 빨라져요."],
    everydayLink: "차 티백을 물에 넣으면 색깔이 퍼지는 것도 확산입니다.",
    figure: "dissolve",
    captions: ["높은 농도","입자 운동","농도 평형으로 퍼짐"],
    quiz: [
      {
        question: "확산의 방향 경향은?",
        options: ["고농도→저농도","항상 위로만","자석 방향만","중력 반대만"],
        answerIndex: 0,
        explanation: "농도 차를 줄이는 방향입니다.",
      },
      {
        question: "빨라지는 조건은?",
        options: ["온도↑ 등","항상 절대영도","진공 금지","빛 차단만"],
        answerIndex: 0,
        explanation: "분자 운동이 활발해집니다.",
      },
      {
        question: "관련 개념은?",
        options: ["용해·삼투","로켓만","기어만","차단기만"],
        answerIndex: 0,
        explanation: "입자 이동 현상과 연결됩니다.",
      }
    ],
  },
  {
    slug: "carbon-cycle",
    name: "탄소 순환",
    category: "지구과학",
    level: "middle",
    summary: "탄소가 대기·생물·바다·암석을 오가며 지구 시스템을 연결합니다.",
    steps: ["식물은 광합성으로 공기 중 탄소를 몸에 가두고, 호흡·연소로 다시 내보내요.","바다도 많은 이산화탄소를 녹여 저장합니다.","화석연료를 쓰면 오래 땅속에 있던 탄소가 대기로 빠르게 돌아와 온실효과에 영향을 줍니다."],
    everydayLink: "나무를 심는 활동이 탄소를 ‘잠시 보관’하는 일과 연결됩니다.",
    figure: "carbon-cycle",
    captions: ["대기 CO₂","생물·바다 저장","연소·호흡으로 회귀"],
    quiz: [
      {
        question: "광합성과 탄소의 관계는?",
        options: ["CO₂를 유기물로","산소만 흡수","질소 고정만","철 생성"],
        answerIndex: 0,
        explanation: "탄소를 고정합니다.",
      },
      {
        question: "화석연료 연소의 영향은?",
        options: ["대기 탄소 증가 가능","항상 감소","무관","자기장 증가"],
        answerIndex: 0,
        explanation: "저장된 탄소를 방출합니다.",
      },
      {
        question: "관련 주제는?",
        options: ["광합성·온실효과","스피커만","QR만","퓨즈만"],
        answerIndex: 0,
        explanation: "탄소·기후와 연결됩니다.",
      }
    ],
  },
  {
    slug: "lever",
    name: "지레와 수평",
    category: "기계·물리",
    level: "elementary",
    summary: "받침점을 중심으로 힘을 나누면, 작은 힘으로도 무거운 것을 들어 올릴 수 있어요.",
    steps: ["시소처럼 가운데를 받침점으로 두면, 양쪽 무게와 거리의 균형이 맞을 때 수평을 유지합니다.","받침점에서 멀리 힘을 주면 같은 무게도 더 쉽게 들어 올릴 수 있어요. 힘×거리가 같아지는 원리입니다.","가위·병따개·집게도 모두 지레예요. 어디에 받침점이 있는지만 찾아보면 원리가 보여요."],
    everydayLink: "놀이터 시소에서 무거운 쪽이 아래로 내려가는 이유가 바로 지레의 균형입니다.",
    figure: "generic",
    captions: ["받침점·힘점·작용점","거리와 힘의 균형","생활 속 지레 도구"],
    quiz: [
      {
        question: "지레에서 중심이 되는 점은?",
        options: ["받침점","날개","전원","렌즈"],
        answerIndex: 0,
        explanation: "받침점을 기준으로 힘이 나뉩니다.",
      },
      {
        question: "받침점에서 멀어지면?",
        options: ["힘이 더 필요","같은 힘이 더 잘 전달","무게가 사라짐","항상 위험"],
        answerIndex: 1,
        explanation: "모멘트(힘×거리)가 커집니다.",
      },
      {
        question: "시소가 수평인 이유는?",
        options: ["색이 같아서","양쪽 모멘트가 같아서","바람이 없어서","자석 때문"],
        answerIndex: 1,
        explanation: "양쪽의 힘×거리가 같으면 평형을 이룹니다.",
      }
    ],
  },
  {
    slug: "moon-phases",
    name: "달의 위상",
    category: "지구과학",
    level: "elementary",
    summary: "달이 스스로 빛나는 게 아니라, 태양 빛을 받는 면이 지구에서 보이는 각도가 바뀌어요.",
    steps: ["달은 태양 빛을 반사해 보입니다. 지구·달·태양의 위치가 바뀌면 밝은 면의 모양이 달라져요.","삭(새달)→상현→보름→하현→다시 삭 순서로 약 한 달에 한 바퀴 돌아요.","일식·월식은 그림자가 가릴 때 생기고, 위상이 바뀌는 것과는 다른 현상입니다."],
    everydayLink: "달력의 보름날 밤하늘을 보면 둥근 보름달이 같은 원리로 빛납니다.",
    figure: "generic",
    captions: ["태양 빛 반사","지구에서 본 밝은 면","삭·상현·보름·하현"],
    quiz: [
      {
        question: "달이 빛나는 이유는?",
        options: ["자체 핵융합","태양 빛 반사","지구 열","바람"],
        answerIndex: 1,
        explanation: "달은 태양 빛을 반사합니다.",
      },
      {
        question: "보름달일 때 대략 배치는?",
        options: ["지구가 달·태양 사이","달이 지구·태양 사이","셋이 겹침만","무관"],
        answerIndex: 0,
        explanation: "태양-지구-달 순으로 거의 일직선일 때 보름입니다.",
      },
      {
        question: "위상 변화 주기는 대략?",
        options: ["하루","한 달","일 년","십 년"],
        answerIndex: 1,
        explanation: "약 29.5일입니다.",
      }
    ],
  },
  {
    slug: "constellations",
    name: "별자리",
    category: "지구과학",
    level: "elementary",
    summary: "밤하늘의 밝은 별들을 이야기로 묶어 위치를 기억하기 쉽게 만든 지도예요.",
    steps: ["별자리는 실제로 붙어 있는 별 무리가 아니라, 지구에서 비슷한 방향에 보이는 별들입니다.","계절이 바뀌면 지구가 공전해서 밤에 보이는 별자리도 달라져요.","북극성은 북반구에서 방향 잡기에 쓰이고, 현대 천문학은 별자리를 좌표 구역으로도 씁니다."],
    everydayLink: "여름철 밤하늘에서 견우·직녀 이야기를 떠올리는 것이 별자리 문화예요.",
    figure: "generic",
    captions: ["시선 방향의 별 묶음","공전과 계절 별자리","길잡이 별·좌표"],
    quiz: [
      {
        question: "별자리의 별들은?",
        options: ["항상 물리적으로 한 무리","지구에서 비슷한 방향","모두 같은 거리","행성만"],
        answerIndex: 1,
        explanation: "거리는 달라도 방향이 비슷해 보입니다.",
      },
      {
        question: "계절마다 별자리가 다른 까닭은?",
        options: ["별이 이동","지구 공전","달 위상만","구름"],
        answerIndex: 1,
        explanation: "공전으로 밤하늘 배경이 바뀝니다.",
      },
      {
        question: "북극성의 쓰임은?",
        options: ["날씨 예보","대략 북쪽 방향","지진 예측","조류"],
        answerIndex: 1,
        explanation: "북반구에서 북쪽을 가리킵니다.",
      }
    ],
  },
  {
    slug: "life-cycle-insect",
    name: "곤충의 한살이",
    category: "생물",
    level: "elementary",
    summary: "알에서 시작해 성장·변태를 거쳐 어른 곤충이 되고, 다시 알을 낳는 순환입니다.",
    steps: ["완전변태(나비)는 알→애벌레→번데기→성충, 불완전변태(메뚜기)는 알→약충→성충처럼 단계가 달라요.","애벌레 때는 많이 먹고 자라고, 성충이 되면 이동·번식에 유리한 몸으로 바뀝니다.","한살이를 알면 농작물 해충 관리나 생태계 먹이그물을 이해하는 데 도움이 됩니다."],
    everydayLink: "배추흰나비 애벌레가 번데기를 거쳐 나비가 되는 모습이 대표 사례예요.",
    figure: "generic",
    captions: ["알에서 시작","변태로 모습 변화","성충·번식·순환"],
    quiz: [
      {
        question: "나비의 한살이에 있는 단계는?",
        options: ["번데기","씨앗만","화산","퓨즈"],
        answerIndex: 0,
        explanation: "완전변태에는 번데기가 있습니다.",
      },
      {
        question: "불완전변태의 예는?",
        options: ["메뚜기","나비만","개구리만","독수리"],
        answerIndex: 0,
        explanation: "메뚜기는 약충 단계를 거칩니다.",
      },
      {
        question: "한살이의 끝과 시작을 잇는 것은?",
        options: ["번식(알)","광합성만","지진","마찰"],
        answerIndex: 0,
        explanation: "성충이 알을 낳아 순환합니다.",
      }
    ],
  },
  {
    slug: "plant-life-cycle",
    name: "식물의 한살이",
    category: "생물",
    level: "elementary",
    summary: "씨가 싹트고 자라 꽃을 피운 뒤 열매·씨로 이어지는 식물의 인생 주기예요.",
    steps: ["적당한 물·온도·공기가 있으면 씨가 싹을 틔웁니다. 떡잎이 잠시 양분을 돕기도 해요.","뿌리·줄기·잎이 자라고, 꽃이 피면 수분·수정으로 열매와 씨가 만들어집니다.","씨가 멀리 퍼지는 방법(바람·동물·물)도 한살이의 중요한 부분입니다."],
    everydayLink: "화분에 콩을 심어 싹이 트는 관찰이 바로 식물 한살이의 시작입니다.",
    figure: "generic",
    captions: ["발아 조건","생장·개화","열매·씨 산포"],
    quiz: [
      {
        question: "발아에 보통 필요한 것은?",
        options: ["물·온도·공기","모래만","자석","마이크로파"],
        answerIndex: 0,
        explanation: "기본 환경 조건이 맞아야 싹이 틉니다.",
      },
      {
        question: "꽃의 역할에 가까운 것은?",
        options: ["번식","광합성만","지진 완충","발전"],
        answerIndex: 0,
        explanation: "수분·수정으로 씨를 만듭니다.",
      },
      {
        question: "씨가 멀리 가는 예는?",
        options: ["바람에 날림","항상 제자리","녹지 않음","소리만"],
        answerIndex: 0,
        explanation: "산포 전략이 다양합니다.",
      }
    ],
  },
  {
    slug: "electric-circuit",
    name: "전기 회로",
    category: "전자·반도체",
    level: "elementary",
    summary: "전지·전선·전구가 끊기지 않는 길로 이어져야 전류가 흘러 불이 켜집니다.",
    steps: ["회로는 ‘닫힌 길’이에요. 한 곳이라도 끊어지면 전류가 흐르지 않습니다.","직렬은 한 줄로 이어지고, 병렬은 갈라져 각 기기가 비교적 독립적으로 동작해요.","스위치는 길을 열거나 닫아 전류를 켜고 끕니다. 합선은 저항이 너무 작아 위험합니다."],
    everydayLink: "손전등 스위치를 누르면 회로가 닫혀 전구에 불이 들어옵니다.",
    figure: "generic",
    captions: ["닫힌 회로","직렬·병렬","스위치와 안전"],
    quiz: [
      {
        question: "전구가 켜지려면?",
        options: ["회로가 닫혀야","항상 열린 채","자석만","물만"],
        answerIndex: 0,
        explanation: "전류가 흐를 닫힌 길이 필요합니다.",
      },
      {
        question: "직렬 연결의 특징은?",
        options: ["한 줄로 이어짐","항상 독립","빛만","소리만"],
        answerIndex: 0,
        explanation: "한 경로를 공유합니다.",
      },
      {
        question: "스위치 역할은?",
        options: ["회로 개폐","무게 측정","광합성","침식"],
        answerIndex: 0,
        explanation: "전류 길을 열거나 닫습니다.",
      }
    ],
  },
  {
    slug: "electromagnet",
    name: "전자석",
    category: "전자·반도체",
    level: "elementary",
    summary: "전선을 감고 전류를 흘리면 자석처럼 물체를 끌어당기는 힘이 생깁니다.",
    steps: ["코일에 전류가 흐르면 자기장이 생겨 철심을 자석처럼 만듭니다.","전류를 끄면 자성이 거의 사라져, 필요할 때만 자석으로 쓸 수 있어요.","크레인·초인종·전동기 등에서 전자석이 움직임을 만듭니다."],
    everydayLink: "폐차장 크레인이 고철을 집었다 놓는 장면이 전자석의 대표 활용입니다.",
    figure: "generic",
    captions: ["코일·전류·자기장","켜고 끄는 자석","생활·산업 활용"],
    quiz: [
      {
        question: "전자석을 켜는 조건은?",
        options: ["전류를 흘림","물만 붓기","소리","바람"],
        answerIndex: 0,
        explanation: "전류가 자기장을 만듭니다.",
      },
      {
        question: "전류를 끄면?",
        options: ["자성이 크게 줄어듦","영원히 자석","폭발","광합성"],
        answerIndex: 0,
        explanation: "필요 시에만 자석처럼 씁니다.",
      },
      {
        question: "활용 예는?",
        options: ["고철 크레인","씨앗 발아만","달 위상","침식만"],
        answerIndex: 0,
        explanation: "전자석 크레인이 대표적입니다.",
      }
    ],
  },
  {
    slug: "insulation",
    name: "단열",
    category: "기계·물리",
    level: "elementary",
    summary: "열이 빠르게 지나가지 못하게 막아, 안을 따뜻하거나 시원하게 오래 유지합니다.",
    steps: ["열은 전도·대류·복사로 이동합니다. 단열재는 이 이동을 늦춰요.","공기층·스티로폼·옷의 솜처럼 ‘가둔 공기’가 전도를 줄이는 데 도움이 됩니다.","겨울 외투·보온병·건물 벽의 단열재가 같은 생각을 담고 있어요."],
    everydayLink: "패딩 점퍼가 따뜻한 이유는 솜 사이 공기가 몸의 열을 빼앗기지 않게 돕기 때문입니다.",
    figure: "generic",
    captions: ["열 이동 경로","공기층·단열재","옷·건물·보온병"],
    quiz: [
      {
        question: "단열의 목적은?",
        options: ["열 이동을 늦춤","무게만 늘림","소리만","자석"],
        answerIndex: 0,
        explanation: "열 출입을 줄입니다.",
      },
      {
        question: "단열에 유리한 것은?",
        options: ["가둔 공기층","금속만 두껍게","열린 창문만","물 분무만"],
        answerIndex: 0,
        explanation: "공기는 전도가 작습니다.",
      },
      {
        question: "보온병의 아이디어는?",
        options: ["열 이동 차단","음식 색깔 변경","진동만","GPS"],
        answerIndex: 0,
        explanation: "진공·반사로 열 이동을 줄입니다.",
      }
    ],
  },
  {
    slug: "light-refraction",
    name: "빛의 굴절",
    category: "기계·물리",
    level: "elementary",
    summary: "빛이 공기에서 물·유리처럼 다른 물질로 들어갈 때 진행 방향이 꺾입니다.",
    steps: ["매질이 바뀌면 빛의 속력이 달라져 경계에서 방향이 꺾입니다. 이것이 굴절이에요.","물속 젓가락이 꺾여 보이는 까닭도 굴절입니다. 렌즈는 굴절을 모아 상을 만들어요.","볼록렌즈·오목렌즈는 굴절 정도를 이용해 돋보기·안경·카메라에 쓰입니다."],
    everydayLink: "수영장 바닥이 실제보다 얕아 보이는 것도 빛의 굴절 때문입니다.",
    figure: "generic",
    captions: ["매질 변화·속력","경계에서 꺾임","렌즈와 상"],
    quiz: [
      {
        question: "굴절이 일어나는 때는?",
        options: ["매질이 바뀔 때","항상 진공만","소리만","지진만"],
        answerIndex: 0,
        explanation: "다른 물질로 들어갈 때 꺾입니다.",
      },
      {
        question: "물속 젓가락이 꺾여 보이는 이유?",
        options: ["굴절","자석","부력만","마찰만"],
        answerIndex: 0,
        explanation: "빛 경로가 꺾여 보입니다.",
      },
      {
        question: "돋보기의 원리에 가까운 것은?",
        options: ["렌즈 굴절","전지","화산","소화기"],
        answerIndex: 0,
        explanation: "볼록렌즈가 빛을 모읍니다.",
      }
    ],
  },
  {
    slug: "mixture-separation",
    name: "혼합물의 분리",
    category: "화학",
    level: "elementary",
    summary: "크기·녹는 정도·끓는점 등 성질 차이를 이용해 섞인 물질을 나눠 냅니다.",
    steps: ["모래와 물은 거름장치로, 철가루는 자석으로 나눌 수 있어요.","소금물은 증발·증류처럼 끓는점·용해 성질을 이용합니다.","생활에서는 커피 필터, 정수기, 재활용 선별도 분리의 응용입니다."],
    everydayLink: "티백이 찻잎과 물을 나누는 것도 거름(여과)의 한 모습이에요.",
    figure: "generic",
    captions: ["성질 차이 이용","여과·증발·자석","생활 속 분리"],
    quiz: [
      {
        question: "모래와 물을 나누는 쉬운 방법은?",
        options: ["거름(여과)","자석만","광합성","로켓"],
        answerIndex: 0,
        explanation: "입자 크기 차이로 거릅니다.",
      },
      {
        question: "소금물에서 소금을 얻는 방법 예는?",
        options: ["증발","증폭","굴절만","단열만"],
        answerIndex: 0,
        explanation: "물을 날리면 소금이 남습니다.",
      },
      {
        question: "분리의 핵심은?",
        options: ["성질 차이","이름만","색맹","계절"],
        answerIndex: 0,
        explanation: "서로 다른 성질을 이용합니다.",
      }
    ],
  },
  {
    slug: "gas-properties",
    name: "기체의 성질",
    category: "화학",
    level: "elementary",
    summary: "기체는 부피가 쉽게 변하고, 온도와 압력에 따라 팽창·수축합니다.",
    steps: ["기체 입자는 멀리 떨어져 빠르게 움직여 공간을 가득 채우려 합니다.","온도를 높이면 입자가 더 활발해져 같은 압력에서 부피가 커져요.","풍선·공·기압계처럼 일상에서 기체의 압력과 부피 변화를 느낄 수 있습니다."],
    everydayLink: "따뜻한 날 자전거 타이어 공기가 빵빵해지는 느낌이 기체 팽창과 닿아 있어요.",
    figure: "generic",
    captions: ["입자 운동·퍼짐","온도·부피","압력과 생활"],
    quiz: [
      {
        question: "기체 입자의 특징은?",
        options: ["멀리 떨어져 운동","고정 격자만","항상 고체","빛만"],
        answerIndex: 0,
        explanation: "자유롭게 퍼집니다.",
      },
      {
        question: "온도가 오르면 보통?",
        options: ["부피 증가(같은 압력)","항상 감소","질량 소멸","색만 변함"],
        answerIndex: 0,
        explanation: "입자 운동이 활발해집니다.",
      },
      {
        question: "기체가 그릇 모양을 따르는 까닭은?",
        options: ["퍼지려는 성질","자석","마찰만","광합성"],
        answerIndex: 0,
        explanation: "공간을 채우려 합니다.",
      }
    ],
  },
  {
    slug: "sedimentary-layers",
    name: "지층과 퇴적",
    category: "지구과학",
    level: "elementary",
    summary: "모래·진흙·생물 유해가 쌓이고 굳어져 층층이 암석이 됩니다.",
    steps: ["강과 바다가 운반한 퇴적물이 쌓이면 아래에 있는 층이 더 오래된 경우가 많아요.","압력과 시간이 지나며 퇴적암이 되고, 화석이 남기도 합니다.","지층을 읽으면 과거 환경·기후·생물의 기록을 추정할 수 있습니다."],
    everydayLink: "절벽에 줄무늬처럼 보이는 돌층이 바로 지층의 모습입니다.",
    figure: "generic",
    captions: ["퇴적물 운반·퇴적","다져짐·암석화","과거 환경 기록"],
    quiz: [
      {
        question: "보통 아래층이 더 오래된 까닭은?",
        options: ["먼저 쌓여서","항상 뒤집혀서","자석","로켓"],
        answerIndex: 0,
        explanation: "퇴적 순서를 반영합니다.",
      },
      {
        question: "퇴적암과 가까운 것은?",
        options: ["쌓인 물질이 굳음","용암만","별 폭발만","전지"],
        answerIndex: 0,
        explanation: "퇴적물이 암석화됩니다.",
      },
      {
        question: "지층에서 얻을 수 있는 정보는?",
        options: ["과거 환경","내일 로또","Wi-Fi 비번","CPU"],
        answerIndex: 0,
        explanation: "지질·생물 기록을 담습니다.",
      }
    ],
  },
  {
    slug: "bones-muscles",
    name: "뼈와 근육",
    category: "생물",
    level: "elementary",
    summary: "뼈는 몸을 지탱하고, 근육이 수축하며 뼈를 당겨 움직임을 만듭니다.",
    steps: ["뼈대는 몸을 세우고 내장을 보호하며, 관절에서 뼈가 만납니다.","골격근이 수축하면 힘줄이 뼈를 끌어 관절이 굽히거나 펴집니다.","운동·칼슘·비타민 D는 뼈와 근육 건강과 연결되어 있어요."],
    everydayLink: "팔굽혀펴기를 할 때 팔 근육이 단단해지는 느낌이 수축입니다.",
    figure: "generic",
    captions: ["뼈대·보호","근육 수축·관절","건강과 운동"],
    quiz: [
      {
        question: "움직임의 직접 동력은?",
        options: ["근육 수축","뼈가 스스로 휨","피부색","머리카락"],
        answerIndex: 0,
        explanation: "근육이 뼈를 당깁니다.",
      },
      {
        question: "뼈가 만나는 곳은?",
        options: ["관절","엽록체","마그네트론","단층만"],
        answerIndex: 0,
        explanation: "관절에서 움직임이 일어납니다.",
      },
      {
        question: "뼈의 역할 중 하나는?",
        options: ["몸 지탱·보호","광합성","전파 송신","증류"],
        answerIndex: 0,
        explanation: "지지와 보호가 핵심입니다.",
      }
    ],
  },
  {
    slug: "plant-organs",
    name: "뿌리·줄기·잎",
    category: "생물",
    level: "elementary",
    summary: "뿌리는 물과 양분을 흡수하고, 줄기는 운반·지지, 잎은 광합성을 맡습니다.",
    steps: ["뿌리는 물을 빨아 올리고 식물을 땅에 고정합니다.","줄기의 물관·체관이 물과 양분을 잎과 뿌리 사이로 나릅니다.","잎의 엽록체에서 광합성이 일어나 양분과 산소가 만들어져요."],
    everydayLink: "芹菜 줄기를 붉은 물에 꽂으면 물관을 따라 물이 올라가는 모습을 볼 수 있어요.",
    figure: "generic",
    captions: ["뿌리 흡수·고정","줄기 운반","잎 광합성"],
    quiz: [
      {
        question: "물을 주로 흡수하는 기관은?",
        options: ["뿌리","꽃잎만","가시만","씨앗 껍질만"],
        answerIndex: 0,
        explanation: "뿌리가 물·무기양분을 흡수합니다.",
      },
      {
        question: "광합성이 주로 일어나는 곳은?",
        options: ["잎","뿌리 끝만","나무껍질만","열매 씨만"],
        answerIndex: 0,
        explanation: "엽록체가 많은 잎입니다.",
      },
      {
        question: "줄기 역할에 가까운 것은?",
        options: ["운반·지지","청력","전파","제동"],
        answerIndex: 0,
        explanation: "물·양분 이동과 지탱입니다.",
      }
    ],
  },
  {
    slug: "solar-system",
    name: "태양계",
    category: "지구과학",
    level: "elementary",
    summary: "태양을 중심으로 행성·위성·소천체가 중력에 이끌려 도는 우리 동네 우주입니다.",
    steps: ["태양이 질량의 대부분을 차지하고, 행성은 타원에 가까운 궤도로 공전합니다.","지구형 행성(수금지화)과 거대 가스·얼음 행성(목토천해)의 특징이 달라요.","달·소행성·혜성도 태양계 구성원이며, 탐사는 로봇·망원경으로 이어집니다."],
    everydayLink: "아침에 해가 뜨는 것은 지구 자전 때문이고, 계절은 공전·기울기와 연결됩니다.",
    figure: "generic",
    captions: ["태양 중심 중력","행성 궤도·종류","위성·소천체"],
    quiz: [
      {
        question: "태양계의 중심은?",
        options: ["태양","목성","북극성","달"],
        answerIndex: 0,
        explanation: "태양의 중력이 지배적입니다.",
      },
      {
        question: "지구형 행성의 특징에 가까운 것은?",
        options: ["암석질 표면","항상 고리만","별핵융합","기체 없음 절대"],
        answerIndex: 0,
        explanation: "상대적으로 작고 밀도가 큽니다.",
      },
      {
        question: "행성이 태양 주위를 도는 운동은?",
        options: ["공전","증발","여과","단열"],
        answerIndex: 0,
        explanation: "공전 궤도 운동입니다.",
      }
    ],
  },
  {
    slug: "periodic-table",
    name: "주기율표",
    category: "화학",
    level: "middle",
    summary: "원소를 원자번호 순으로 배열해, 비슷한 성질이 주기적으로 나타나게 한 표입니다.",
    steps: ["원자번호(양성자 수) 순으로 원소를 늘어놓으면 성질이 비슷한 족이 세로로 모여요.","같은 족은 바깥 전자 배치가 비슷해 반응성이 닮습니다.","금속·비금속·준금속의 위치와 주기 경향(반지름·이온화 등)을 읽는 지도예요."],
    everydayLink: "나트륨과 칼륨이 비슷하게 반응하는 이유가 같은 족(알칼리 금속)이기 때문입니다.",
    figure: "generic",
    captions: ["원자번호 배열","족·주기","성질의 규칙성"],
    quiz: [
      {
        question: "주기율표 배열의 기본은?",
        options: ["원자번호","이름 가나다","발견 연도만","색깔"],
        answerIndex: 0,
        explanation: "양성자 수 순입니다.",
      },
      {
        question: "같은 족의 특징은?",
        options: ["성질이 비슷","항상 기체","같은 질량 필수","빛만"],
        answerIndex: 0,
        explanation: "바깥 전자 배치가 유사합니다.",
      },
      {
        question: "주기율표의 쓰임은?",
        options: ["원소 성질 예측","날씨만","지진만","Wi-Fi"],
        answerIndex: 0,
        explanation: "화학 반응 경향을 읽는 도구입니다.",
      }
    ],
  },
  {
    slug: "newton-laws",
    name: "뉴턴의 운동 법칙",
    category: "기계·물리",
    level: "middle",
    summary: "힘과 운동의 관계를 ‘관성·가속·작용·반작용’ 세 규칙으로 정리한 기본 법칙입니다.",
    steps: ["1법칙: 힘이 없으면 멈춘 물체는 멈추고, 움직이는 물체는 등속 직선 운동을 유지하려 합니다(관성).","2법칙: 힘의 합이 클수록, 질량이 작을수록 가속도가 커집니다(F=ma).","3법칙: 밀면 되밀립니다. 작용과 반작용은 크기 같고 방향이 반대예요."],
    everydayLink: "버스가 갑자기 출발할 때 몸이 뒤로 쏠리는 느낌이 관성(1법칙)입니다.",
    figure: "generic",
    captions: ["관성","힘과 가속도","작용·반작용"],
    quiz: [
      {
        question: "관성 법칙에 가까운 것은?",
        options: ["힘 없으면 운동 상태 유지","항상 멈춤","항상 가속","빛만"],
        answerIndex: 0,
        explanation: "1법칙입니다.",
      },
      {
        question: "같은 힘이면 질량이 클수록?",
        options: ["가속도 작음","가속도 커짐","질량 소멸","색 변화"],
        answerIndex: 0,
        explanation: "a=F/m입니다.",
      },
      {
        question: "벽을 밀면 벽도 나를 미는 것은?",
        options: ["작용·반작용","굴절만","증발","유전"],
        answerIndex: 0,
        explanation: "3법칙입니다.",
      }
    ],
  },
  {
    slug: "work-energy",
    name: "일과 에너지",
    category: "기계·물리",
    level: "middle",
    summary: "힘이 물체를 이동시키면 ‘일’을 한 것이고, 그 결과는 에너지의 형태로 남거나 바뀝니다.",
    steps: ["물리학에서 일은 힘과 이동 거리(힘 방향 성분)의 곱으로 생각합니다.","위치에너지·운동에너지처럼 에너지가 형태를 바꾸며 전달됩니다.","마찰이 있으면 일부는 열로 바뀌어, 기계 효율과 연결됩니다."],
    everydayLink: "자전거를 언덕 위로 밀어 올리면 한 일이 위치에너지로 저장됩니다.",
    figure: "generic",
    captions: ["힘×거리로서의 일","에너지 형태 전환","열·효율"],
    quiz: [
      {
        question: "일의 개념에 가까운 것은?",
        options: ["힘이 이동을 만듦","생각만","색칠","검색"],
        answerIndex: 0,
        explanation: "힘과 변위가 관련됩니다.",
      },
      {
        question: "언덕 위 자전거의 예는?",
        options: ["위치에너지","맛에너지","소리만","향기"],
        answerIndex: 0,
        explanation: "높이에 따른 위치에너지입니다.",
      },
      {
        question: "마찰이 있으면?",
        options: ["일부가 열로","에너지 생성 무한","질량 증가 필수","빛 소멸"],
        answerIndex: 0,
        explanation: "역학적 에너지 일부가 열로 갑니다.",
      }
    ],
  },
  {
    slug: "genetics-mendel",
    name: "유전의 기본",
    category: "생물",
    level: "middle",
    summary: "부모의 형질 정보는 유전자로 전달되며, 우성·열성과 조합으로 자손 형질이 나타납니다.",
    steps: ["멘델은 완두 교배 실험으로 형질이 일정한 비율로 나타나는 규칙을 찾았습니다.","대립유전자 조합(유전자형)이 겉모습(표현형)을 결정하는 데 영향을 줍니다.","사람의 가계도와 유전병 상담도 같은 사고방식을 씁니다."],
    everydayLink: "부모와 자녀의 눈 색깔이 닮은 것도 유전 정보 전달의 한 예입니다.",
    figure: "generic",
    captions: ["형질 전달","대립유전자·비율","가계도 읽기"],
    quiz: [
      {
        question: "멘델 실험 재료로 유명한 것은?",
        options: ["완두","철광석","실리콘","로켓"],
        answerIndex: 0,
        explanation: "완두 교배 실험입니다.",
      },
      {
        question: "유전자형과 가까운 것은?",
        options: ["대립유전자 조합","머리 길이만","옷 색","날씨"],
        answerIndex: 0,
        explanation: "유전 구성입니다.",
      },
      {
        question: "표현형은?",
        options: ["겉으로 나타난 형질","원자번호","전압","궤도"],
        answerIndex: 0,
        explanation: "관찰되는 특성입니다.",
      }
    ],
  },
  {
    slug: "stimulus-response",
    name: "자극과 반응",
    category: "생물",
    level: "middle",
    summary: "감각 기관이 자극을 받아들이고, 신경계가 전달해 근육·샘이 반응합니다.",
    steps: ["빛·소리·온도·화학 물질 같은 자극을 감각기가 감지합니다.","신경 신호가 뇌·척수로 전달되고, 명령이 근육이나 호르몬 분비로 이어져요.","반사처럼 빠른 반응도 있고, 학습된 복잡한 행동도 있습니다."],
    everydayLink: "뜨거운 냄비를 만지면 손을 재빨리 떼는 것이 반사 반응입니다.",
    figure: "generic",
    captions: ["감각기 감지","신경 전달","반응 기관"],
    quiz: [
      {
        question: "자극을 처음 받아들이는 곳은?",
        options: ["감각 기관","발톱만","머리카락만","뼈 속 공기"],
        answerIndex: 0,
        explanation: "감각기가 자극을 감지합니다.",
      },
      {
        question: "명령을 전달하는 통로는?",
        options: ["신경계","물관만","화산 통로","USB만"],
        answerIndex: 0,
        explanation: "신경 신호로 전달됩니다.",
      },
      {
        question: "뜨거운 것에 손 떼기는?",
        options: ["반사","광합성","증류","공전"],
        answerIndex: 0,
        explanation: "빠른 반사 경로입니다.",
      }
    ],
  },
  {
    slug: "reaction-stoichiometry",
    name: "화학 반응의 규칙성",
    category: "화학",
    level: "middle",
    summary: "반응 전후 원자는 새로 생기거나 사라지지 않고, 일정한 질량 관계로 결합합니다.",
    steps: ["화학 변화에서는 원자가 재배열되어 새 물질이 생깁니다.","질량 보존: 닫힌계에서 반응 전후 총질량은 같아요.","일정 성분비·배수 비례 같은 규칙이 화학식과 계수로 표현됩니다."],
    everydayLink: "양초가 타면 ‘사라진’ 것처럼 보여도, 기체 생성물까지 모으면 질량이 보존됩니다.",
    figure: "generic",
    captions: ["원자 재배열","질량 보존","비와 계수"],
    quiz: [
      {
        question: "화학 반응에서 원자는?",
        options: ["재배열","무에서 생성","항상 소멸","빛으로만 변함"],
        answerIndex: 0,
        explanation: "원자는 보존되며 결합이 바뀝니다.",
      },
      {
        question: "질량 보존의 뜻은?",
        options: ["전후 총질량 같음","부피 불변 필수","온도 불변","색 불변"],
        answerIndex: 0,
        explanation: "닫힌계 기준입니다.",
      },
      {
        question: "화학반응식 계수의 역할은?",
        options: ["입자 수 비","맛","향","가격"],
        answerIndex: 0,
        explanation: "반응·생성 물질의 비를 나타냅니다.",
      }
    ],
  },
  {
    slug: "ocean-circulation",
    name: "해수의 순환",
    category: "지구과학",
    level: "middle",
    summary: "바람·밀도 차이로 바닷물이 표층과 심층을 오가며 열과 물질을 나릅니다.",
    steps: ["표층 해류는 바람과 지구 자전의 영향을 크게 받습니다.","차갑고 짠 물은 밀도가 커 가라앉아 심층 순환을 만듭니다.","해수 순환은 기후·어장·이산화탄소 분배에 영향을 줍니다."],
    everydayLink: "따뜻한 해류가 지나는 해안은 같은 위도라도 겨울이 더 포근한 경우가 있습니다.",
    figure: "generic",
    captions: ["바람과 표층 해류","밀도·심층수","기후 연결"],
    quiz: [
      {
        question: "표층 해류에 큰 영향을 주는 것은?",
        options: ["바람","화산재만","Wi-Fi","렌즈"],
        answerIndex: 0,
        explanation: "바람이 표층을 밀어 줍니다.",
      },
      {
        question: "심층 순환의 동력에 가까운 것은?",
        options: ["밀도 차이","형광등","QR","도르래"],
        answerIndex: 0,
        explanation: "온도·염분에 따른 밀도입니다.",
      },
      {
        question: "해수 순환의 영향은?",
        options: ["열·물질 운반","달 위상만","CPU 클럭","페인트"],
        answerIndex: 0,
        explanation: "지구 기후 시스템에 연결됩니다.",
      }
    ],
  },
  {
    slug: "star-universe",
    name: "별과 우주",
    category: "지구과학",
    level: "middle",
    summary: "별은 핵융합으로 빛나고, 거리·밝기·스펙트럼으로 우주 구조를 읽습니다.",
    steps: ["별의 색과 스펙트럼은 표면 온도·성분 정보를 담습니다.","시차·표준촉광 등으로 거리를 가늠하고, 은하 구조를 이해합니다.","우주팽창 관측은 은하 후퇴와 우주배경복사로 뒷받침됩니다."],
    everydayLink: "망원경 앱으로 별 이름을 찾는 일도, 별의 위치·밝기 데이터를 쓰는 것입니다.",
    figure: "generic",
    captions: ["핵융합·빛","거리·스펙트럼","은하·우주 팽창"],
    quiz: [
      {
        question: "별이 빛나는 주된 에너지는?",
        options: ["핵융합","연소만","배터리","마찰"],
        answerIndex: 0,
        explanation: "중심부 핵융합입니다.",
      },
      {
        question: "별 색이 온도를 암시하는 까닭은?",
        options: ["스펙트럼·흑체복사","페인트","바람","조석"],
        answerIndex: 0,
        explanation: "온도에 따라 방출 파장이 달라집니다.",
      },
      {
        question: "은하가 멀어지는 관측은?",
        options: ["우주팽창 근거","지구 평평","달 소멸","대기 없음"],
        answerIndex: 0,
        explanation: "적색편이 등과 연결됩니다.",
      }
    ],
  },
  {
    slug: "heat-equilibrium",
    name: "열평형",
    category: "기계·물리",
    level: "middle",
    summary: "온도가 다른 물체가 닿으면 열이 이동해 결국 같은 온도로 다가갑니다.",
    steps: ["고온에서 저온으로 열이 흘러 온도 차가 줄어듭니다.","더 이상 알짜 열 이동이 없을 때 열평형 상태에 가깝습니다.","실내 난방·냉각·기상 현상에도 열평형 개념이 쓰입니다."],
    everydayLink: "뜨거운 코코아에 찬 우유를 넣으면 중간 온도로 맞춰지는 것이 열평형입니다.",
    figure: "generic",
    captions: ["고온→저온 열 이동","온도 차 감소","평형 상태"],
    quiz: [
      {
        question: "열의 이동 방향은 보통?",
        options: ["고온→저온","저온→고온만","항상 위로만","무작위 질량"],
        answerIndex: 0,
        explanation: "온도 차에 의해 이동합니다.",
      },
      {
        question: "열평형에 가까우면?",
        options: ["알짜 열 이동 거의 없음","항상 끓음","항상 결빙","진공 필수"],
        answerIndex: 0,
        explanation: "온도가 같아집니다.",
      },
      {
        question: "일상 예는?",
        options: ["뜨거운·찬 음료 섞기","별자리만","QR만","퓨즈만"],
        answerIndex: 0,
        explanation: "온도가 중간으로 맞춰집니다.",
      }
    ],
  },
  {
    slug: "force-equilibrium",
    name: "힘의 평형",
    category: "기계·물리",
    level: "middle",
    summary: "물체에 작용하는 힘의 합이 0이면 가속도가 없어 정지하거나 등속 운동합니다.",
    steps: ["힘을 화살표(벡터)로 나타내면 방향과 크기를 함께 볼 수 있어요.","알짜힘이 0이면 운동 상태가 바뀌지 않습니다(평형).","다리·건물·매달린 간판의 안정성도 힘의 평형으로 설명합니다."],
    everydayLink: "책상 위 책이 떨어지지 않는 것은 중력과 수직항력이 평형을 이루기 때문입니다.",
    figure: "generic",
    captions: ["힘의 화살표","알짜힘 0","구조물 안정"],
    quiz: [
      {
        question: "힘의 평형 조건은?",
        options: ["알짜힘 0","항상 최대 힘","질량 0","온도 0"],
        answerIndex: 0,
        explanation: "합력이 0입니다.",
      },
      {
        question: "정지한 책에 작용하는 힘 예는?",
        options: ["중력과 수직항력","추력만","양력만","핵력만"],
        answerIndex: 0,
        explanation: "서로 상쇄됩니다.",
      },
      {
        question: "힘을 화살표로 그리는 이유는?",
        options: ["크기·방향 표현","예쁘게만","색칠","소리"],
        answerIndex: 0,
        explanation: "벡터 표현입니다.",
      }
    ],
  },
  {
    slug: "electromagnetic-induction",
    name: "전자기 유도",
    category: "에너지",
    level: "high",
    summary: "자기장이 변하면 회로에 전류(기전력)가 유도됩니다. 발전기의 핵심 원리예요.",
    steps: ["코일을 지나는 자기 선속(자석 세기·면적·각도)이 변하면 유도 기전력이 생깁니다.","자석을 움직이거나 코일을 회전시켜 변화를 만들 수 있어요.","발전소 발전기·무선충전·변압기 동작과 깊게 연결됩니다."],
    everydayLink: "자전거 바퀴에 달린 라이트 발전기가 돌수록 밝아지는 이유가 유도입니다.",
    figure: "generic",
    captions: ["선속 변화","유도 기전력","발전기·변압기"],
    quiz: [
      {
        question: "유도의 조건에 가까운 것은?",
        options: ["자기 선속 변화","온도만 동일","색만 동일","질량만"],
        answerIndex: 0,
        explanation: "변화가 기전력을 만듭니다.",
      },
      {
        question: "발전기 원리와 가까운 것은?",
        options: ["전자기 유도","광합성","발효만","여과"],
        answerIndex: 0,
        explanation: "회전으로 선속을 바꿉니다.",
      },
      {
        question: "자석을 코일에서 빠르게 빼면?",
        options: ["유도 전류 커질 수 있음","항상 무반응","코일 용해","중력 소멸"],
        answerIndex: 0,
        explanation: "변화율이 큽니다.",
      }
    ],
  },
  {
    slug: "energy-conservation",
    name: "역학적 에너지 보존",
    category: "기계·물리",
    level: "high",
    summary: "마찰이 무시될 때 운동에너지와 위치에너지의 합은 일정하게 유지됩니다.",
    steps: ["높은 곳에서 떨어질수록 위치에너지가 운동에너지로 바뀝니다.","이상적인 롤러코스터처럼 마찰이 없으면 합이 보존됩니다.","실제로는 마찰·공기저항으로 일부가 열·소리로 새어 나갑니다."],
    everydayLink: "그네를 높이 올려 놓으면 내려오며 속도가 붙는 경험이 에너지 전환입니다.",
    figure: "generic",
    captions: ["위치↔운동","합의 보존","마찰과 손실"],
    quiz: [
      {
        question: "보존되는 합은?",
        options: ["역학적 에너지(이상)","온도만","부피만","향기"],
        answerIndex: 0,
        explanation: "운동+위치입니다.",
      },
      {
        question: "낙하 중 속도가 커지는 까닭은?",
        options: ["위치→운동 전환","질량 증가","색 변화","GPS"],
        answerIndex: 0,
        explanation: "에너지 형태가 바뀝니다.",
      },
      {
        question: "실제 세계에서 줄어드는 이유?",
        options: ["마찰 등 비역학적","법칙 위반","달 위상","검색"],
        answerIndex: 0,
        explanation: "열 등으로 빠져나갑니다.",
      }
    ],
  },
  {
    slug: "chemical-equilibrium",
    name: "화학 평형",
    category: "화학",
    level: "high",
    summary: "정반응과 역반응이 같은 속도로 일어나 농도가 더 이상 크게 변하지 않는 상태입니다.",
    steps: ["가역 반응에서는 양쪽 방향 반응이 동시에 일어납니다.","평형에서도 입자는 계속 반응하지만, 알짜 변화가 거의 없어요.","온도·압력·농도를 바꾸면 평형이 이동해 수율에 영향을 줍니다(르샤틀리에)."],
    everydayLink: "탄산음료 병 속 CO₂가 녹고 나오는 균형이 평형과 닮아 있습니다.",
    figure: "generic",
    captions: ["가역 반응","동적 평형","조건 변화·이동"],
    quiz: [
      {
        question: "평형의 특징은?",
        options: ["정·역반응 속도 같음","반응 완전 정지","원자 소멸","항상 폭발"],
        answerIndex: 0,
        explanation: "동적 평형입니다.",
      },
      {
        question: "조건을 바꾸면?",
        options: ["평형 이동 가능","항상 불변","질량 0","빛만"],
        answerIndex: 0,
        explanation: "르샤틀리에 원리입니다.",
      },
      {
        question: "평형에서도 일어나는 일은?",
        options: ["분자 수준 반응","우주 정지","시간 역행","색만 고정"],
        answerIndex: 0,
        explanation: "미시적으로는 계속 반응합니다.",
      }
    ],
  },
  {
    slug: "redox-battery",
    name: "산화환원과 전지",
    category: "화학",
    level: "high",
    summary: "전자를 주고받는 산화·환원 반응을 분리하면 전류를 만들 수 있습니다.",
    steps: ["산화는 전자를 잃고, 환원은 전자를 얻습니다.","전지에서는 두 전극에서 반응이 나뉘어 전자가 전선을 흐릅니다.","충전지는 외부 전원으로 반응을 되돌려 다시 쓸 수 있어요."],
    everydayLink: "리모컨 건전지가 전자기기를 켜는 힘이 바로 산화환원 전류입니다.",
    figure: "generic",
    captions: ["전자 이동","전극 반응","방전·충전"],
    quiz: [
      {
        question: "산화의 전자 관점은?",
        options: ["전자 손실","전자 획득만","중성자 증가","광자 질량"],
        answerIndex: 0,
        explanation: "전자를 잃습니다.",
      },
      {
        question: "전지가 전류를 만드는 까닭은?",
        options: ["산화환원 분리","자석만","부력","여과"],
        answerIndex: 0,
        explanation: "전자가 회로를 돕니다.",
      },
      {
        question: "충전지의 특징은?",
        options: ["반응을 되돌릴 수 있음","한 번만","물만","소리만"],
        answerIndex: 0,
        explanation: "외부 에너지로 재충전합니다.",
      }
    ],
  },
  {
    slug: "dna-replication",
    name: "DNA 복제",
    category: "생물",
    level: "high",
    summary: "세포 분열 전 DNA가 염기쌍 규칙으로 복사되어 유전 정보가 전달됩니다.",
    steps: ["이중나선이 열리면 각 가닥이 주형이 됩니다.","A-T, G-C 짝짓기로 새 가닥이 만들어져 반보존적 복제가 됩니다.","복제 실수 교정과 세포주기 조절이 유전 안정성에 중요합니다."],
    everydayLink: "상처가 낫며 새 세포가 생길 때도 DNA 복제가 일어납니다.",
    figure: "generic",
    captions: ["나선 개방","염기쌍 규칙","반보존적 복제"],
    quiz: [
      {
        question: "복제의 염기 짝은?",
        options: ["A-T, G-C","A-G만","T-C만","무작위"],
        answerIndex: 0,
        explanation: "상보적 염기쌍입니다.",
      },
      {
        question: "반보존적이라는 뜻은?",
        options: ["한쪽 가닥씩 보존","전부 폐기","단백질만 복사","지질만"],
        answerIndex: 0,
        explanation: "각 새 DNA에 옛 가닥 하나.",
      },
      {
        question: "복제가 필요한 때는?",
        options: ["세포 분열 전","항상 수면만","광합성만","지진만"],
        answerIndex: 0,
        explanation: "유전 정보 전달을 위함입니다.",
      }
    ],
  },
  {
    slug: "big-bang",
    name: "빅뱅과 우주",
    category: "지구과학",
    level: "high",
    summary: "우주는 뜨거운 고밀도 상태에서 팽창하며 식어 왔고, 관측으로 그 흔적을 확인합니다.",
    steps: ["은하 후퇴(적색편이)는 공간이 팽창함을 시사합니다.","우주배경복사는 초기 우주의 남은 빛으로 해석됩니다.","가벼운 원소 비율도 초기 핵합성과 잘 맞습니다."],
    everydayLink: "밤하늘의 은하 사진이 ‘지금’이 아니라 오래전 빛이라는 점도 팽창 우주와 연결됩니다.",
    figure: "generic",
    captions: ["팽창·적색편이","우주배경복사","원소 합성"],
    quiz: [
      {
        question: "빅뱅의 핵심 이미지는?",
        options: ["팽창하는 우주","지구 중심 고정","별 불변","바다 생성만"],
        answerIndex: 0,
        explanation: "시공간 팽창 모형입니다.",
      },
      {
        question: "주요 증거 하나는?",
        options: ["우주배경복사","리모컨","세탁기","지레"],
        answerIndex: 0,
        explanation: "초기 우주 잔광입니다.",
      },
      {
        question: "은하 스펙트럼 적색편이는?",
        options: ["멀어짐·팽창","항상 접근","온도 0","소리"],
        answerIndex: 0,
        explanation: "후퇴와 관련됩니다.",
      }
    ],
  },
  {
    slug: "stellar-evolution",
    name: "별의 진화",
    category: "지구과학",
    level: "high",
    summary: "별은 질량에 따라 수명과 최후(백색왜성·중성자별·블랙홀)가 달라집니다.",
    steps: ["성운에서 수축해 주계열성이 되면 수소 핵융합으로 안정됩니다.","연료가 바뀌면 적색거성 등으로 부풀어 외층을 잃기도 합니다.","질량이 크면 초신성 폭발 후 밀집성이 남고, 원소가 우주로 퍼집니다."],
    everydayLink: "우리 몸의 칼슘·철 같은 원소도 오래된 별의 핵합성·폭발과 이어져 있다는 이야기가 있습니다.",
    figure: "generic",
    captions: ["탄생·주계열","후기 단계","최후·원소 순환"],
    quiz: [
      {
        question: "주계열성의 에너지는?",
        options: ["수소 핵융합","석탄","풍력만","마찰"],
        answerIndex: 0,
        explanation: "중심부 수소 융합입니다.",
      },
      {
        question: "별의 운명을 크게 가르는 것은?",
        options: ["질량","이름","색깔 선호","발견자"],
        answerIndex: 0,
        explanation: "질량이 진화 경로를 좌우합니다.",
      },
      {
        question: "초신성과 가까운 결과는?",
        options: ["원소 방출·밀집성","항상 조용","행성만 생성","바다만"],
        answerIndex: 0,
        explanation: "무거운 원소가 퍼집니다.",
      }
    ],
  },
  {
    slug: "climate-change",
    name: "기후변화",
    category: "지구과학",
    level: "high",
    summary: "온실기체 증가 등으로 지구의 에너지 균형이 바뀌어 장기 기후가 달라집니다.",
    steps: ["대기가 적외선을 가두는 온실효과는 원래 지구를 살 만하게 합니다.","이산화탄소 등 농도가 빠르게 늘면 평균 기온·극한 기상 패턴이 바뀌어요.","에너지·교통·토지 이용을 바꾸면 배출을 줄이고 적응할 수 있습니다."],
    everydayLink: "폭염·호우 뉴스가 잦아지는 배경에 기후변화 논의가 있습니다.",
    figure: "generic",
    captions: ["온실효과","복사 균형 변화","완화·적응"],
    quiz: [
      {
        question: "온실효과의 기본은?",
        options: ["대기가 적외선 흡수","산소만 증가","달 소멸","자석"],
        answerIndex: 0,
        explanation: "열을 가둬 온도를 유지합니다.",
      },
      {
        question: "인간 활동과 연결된 기체 예는?",
        options: ["이산화탄소","헬륨만","네온만","아르곤만"],
        answerIndex: 0,
        explanation: "화석연료 연소 등이 기여합니다.",
      },
      {
        question: "대응의 두 축은?",
        options: ["완화와 적응","무시와 방치","굴절과 반사만","여과만"],
        answerIndex: 0,
        explanation: "배출 감축과 영향 대비입니다.",
      }
    ],
  },
  {
    slug: "special-relativity",
    name: "특수상대성",
    category: "기계·물리",
    level: "high",
    summary: "빛의 속력이 모든 관성계에서 같다면, 시간과 길이도 관측자에 따라 달라질 수 있습니다.",
    steps: ["광속 불변과 물리 법칙 불변이 출발점입니다.","빠른 운동계에서는 시간지연·길이수축이 나타납니다.","E=mc²는 질량과 에너지가 연결되어 있음을 보여 줍니다."],
    everydayLink: "GPS 위성 시계 보정에도 상대론적 효과가 고려됩니다.",
    figure: "generic",
    captions: ["광속 불변","시간·길이","질량·에너지"],
    quiz: [
      {
        question: "특수상대성의 전제는?",
        options: ["광속 불변 등","지구 정지","소리 속력 불변","물 밀도 0"],
        answerIndex: 0,
        explanation: "관성계에서 광속이 같습니다.",
      },
      {
        question: "빠른 우주선 시계는?",
        options: ["느리게 가는 것처럼","항상 빠름","멈춤","역행"],
        answerIndex: 0,
        explanation: "시간지연입니다.",
      },
      {
        question: "E=mc²가 말하는 것은?",
        options: ["질량·에너지 등가","부피=질량","온도=압력","색=소리"],
        answerIndex: 0,
        explanation: "질량도 에너지 형태입니다.",
      }
    ],
  },
  {
    slug: "semiconductor-physics",
    name: "반도체 물리",
    category: "전자·반도체",
    level: "high",
    summary: "밴드갭과 도핑으로 전류를 통제할 수 있는 고체 전자의 세계입니다.",
    steps: ["반도체는 도체와 절연체 중간으로, 온도·불순물에 민감합니다.","n형·p형 도핑으로 전하 운반자 종류를 바꿉니다.","p-n 접합이 다이오드·트랜지스터·태양전지의 뼈대입니다."],
    everydayLink: "스마트폰 CPU와 태양광 패널 모두 반도체 접합 기술 위에 있습니다.",
    figure: "generic",
    captions: ["밴드갭","도핑","p-n 접합"],
    quiz: [
      {
        question: "반도체의 위치는?",
        options: ["도체와 절연체 사이","항상 초전도","항상 진공","액체만"],
        answerIndex: 0,
        explanation: "중간 전기 특성입니다.",
      },
      {
        question: "도핑의 목적에 가까운 것은?",
        options: ["운반자 농도 조절","색칠","향 추가","질량 제거"],
        answerIndex: 0,
        explanation: "전기적 성질을 설계합니다.",
      },
      {
        question: "핵심 구조 예는?",
        options: ["p-n 접합","지레만","시소만","여과지만"],
        answerIndex: 0,
        explanation: "전자 소자의 기본입니다.",
      }
    ],
  },
  {
    slug: "mathematics",
    name: "수학",
    category: "기계·물리",
    level: "university",
    summary: "수·구조·변화·공간을 엄밀한 논리로 탐구하는 기초 학문입니다.",
    steps: ["미적분·선형대수·해석·대수·기하·확률 등 언어로 현상을 정식화합니다.","증명과 추상화로 ‘왜 그런지’를 밝히고, 다른 이공 전공의 도구가 됩니다.","암호·데이터·물리·공학 모델링의 공통 기반입니다."],
    everydayLink: "검색 순위·지도 앱·금융 모형 모두 수학적 구조를 씁니다.",
    figure: "generic",
    captions: ["정식화와 증명","추상화","이공 공통 도구"],
    quiz: [
      {
        question: "수학의 핵심 방법에 가까운 것은?",
        options: ["논리·증명","냄새 비교","색칠만","추측만"],
        answerIndex: 0,
        explanation: "엄밀한 추론이 중심입니다.",
      },
      {
        question: "다른 이공 전공과의 관계는?",
        options: ["공통 언어·도구","무관","대체 불가 금지","오직 문학"],
        answerIndex: 0,
        explanation: "모델링의 기초입니다.",
      },
      {
        question: "다루는 대상 예는?",
        options: ["수·구조·공간","화석만","회로 부품만","시소만"],
        answerIndex: 0,
        explanation: "추상 구조를 다룹니다.",
      }
    ],
  },
  {
    slug: "statistics",
    name: "통계학",
    category: "기계·물리",
    level: "university",
    summary: "불확실성 속 데이터를 모아 요약·추론·예측하는 학문입니다.",
    steps: ["표본·분포·추정·검정으로 ‘얼마나 믿을지’를 숫자로 말합니다.","실험 설계와 회귀·분류 모형으로 패턴을 찾습니다.","의학·여론·품질관리·인공지능 학습의 기반이 됩니다."],
    everydayLink: "임상시험 결과 해석이나 여론조사 오차 범위가 통계학의 언어입니다.",
    figure: "generic",
    captions: ["자료와 불확실성","추론·모형","응용 분야"],
    quiz: [
      {
        question: "통계학이 다루는 핵심은?",
        options: ["데이터와 불확실성","오직 시공","오직 화석","문법만"],
        answerIndex: 0,
        explanation: "자료 기반 추론입니다.",
      },
      {
        question: "표본의 역할은?",
        options: ["전체 추정","이름만","색만","무게만"],
        answerIndex: 0,
        explanation: "모집단을 가늠합니다.",
      },
      {
        question: "응용 예는?",
        options: ["의학·여론·AI","시소만","지레만","여과 이름만"],
        answerIndex: 0,
        explanation: "광범위하게 쓰입니다.",
      }
    ],
  },
  {
    slug: "physics",
    name: "물리학",
    category: "기계·물리",
    level: "university",
    summary: "물질·에너지·시공간의 기본 법칙으로 자연을 설명하는 학문입니다.",
    steps: ["역학·전자기·열·파동·양자·상대론 등으로 영역을 나눕니다.","측정량과 수학 모형으로 변화를 예측합니다.","공학·천문·재료·정보 기술의 이론 기반이 됩니다."],
    everydayLink: "전력망·반도체·우주 탐사 기술이 물리학 원리 위에 있습니다.",
    figure: "generic",
    captions: ["영역 구분","측정·모형","기술 기반"],
    quiz: [
      {
        question: "물리학의 큰 주제는?",
        options: ["물질·에너지·시공간","문법만","회화만","요리만"],
        answerIndex: 0,
        explanation: "자연 법칙입니다.",
      },
      {
        question: "방법에 가까운 것은?",
        options: ["실험과 수학 모형","암기만","추측만","색칠만"],
        answerIndex: 0,
        explanation: "측정과 모형입니다.",
      },
      {
        question: "응용 예는?",
        options: ["전자·에너지·우주","시소 이름만","속담만","로또"],
        answerIndex: 0,
        explanation: "기술 기반입니다.",
      }
    ],
  },
  {
    slug: "classical-mechanics",
    name: "고전역학",
    category: "기계·물리",
    level: "university",
    summary: "뉴턴 역학을 중심으로 질점·강체 운동을 분석하는 물리학 핵심 과목입니다.",
    steps: ["힘·가속도·에너지·운동량으로 운동방정식을 세웁니다.","진동·회전·중력·라그랑주 형식 등으로 확장합니다.","기계·항공·로봇 설계의 출발점이 됩니다."],
    everydayLink: "차량 충돌 해석·로봇 관절 제어가 고전역학의 연장선입니다.",
    figure: "generic",
    captions: ["운동방정식","보존량","공학 연결"],
    quiz: [
      {
        question: "출발에 가까운 것은?",
        options: ["뉴턴 법칙","멘델 법칙","주기율만","판구조만"],
        answerIndex: 0,
        explanation: "힘과 운동입니다.",
      },
      {
        question: "도구는?",
        options: ["벡터·미분방정식","색소","여과지","시소 이름"],
        answerIndex: 0,
        explanation: "수학 모형입니다.",
      },
      {
        question: "이어지는 분야는?",
        options: ["기계·항공 공학","문법만","패션만","요리만"],
        answerIndex: 0,
        explanation: "공학의 토대입니다.",
      }
    ],
  },
  {
    slug: "electromagnetism",
    name: "전자기학",
    category: "기계·물리",
    level: "university",
    summary: "전하·전류와 전기장·자기장, 전자기파를 다루는 물리학·전기전자의 핵심 학문입니다.",
    steps: ["쿨롱·앙페르·패러데이 법칙으로 장과 유도를 이해합니다.","맥스웰 방정식으로 전기·자기를 통합하고 빛을 전자기파로 봅니다.","회로·통신·광학·전력 기기의 이론 뼈대입니다."],
    everydayLink: "무선 통신과 발전기가 전자기학의 대표 응용입니다.",
    figure: "generic",
    captions: ["장과 유도","맥스웰·전자기파","통신·전력"],
    quiz: [
      {
        question: "핵심 대상은?",
        options: ["전하와 전자기장","중력만","소리만","맛"],
        answerIndex: 0,
        explanation: "전기·자기입니다.",
      },
      {
        question: "빛의 관점은?",
        options: ["전자기파","향기","압력만","소금"],
        answerIndex: 0,
        explanation: "진동하는 전자기장입니다.",
      },
      {
        question: "응용은?",
        options: ["무선통신·발전기","지층만","한살이만","시소만"],
        answerIndex: 0,
        explanation: "전력·통신 기초입니다.",
      }
    ],
  },
  {
    slug: "thermodynamics",
    name: "열역학",
    category: "기계·물리",
    level: "university",
    summary: "열·일·에너지·엔트로피로 거시 계의 상태 변화와 효율 한계를 다루는 학문입니다.",
    steps: ["계와 상태량, 1법칙으로 에너지 수지를 잡습니다.","2법칙·엔트로피로 자발성과 엔진 효율 한계를 설명합니다.","열기관·냉동기·화학·재료 공정에 공통으로 쓰입니다."],
    everydayLink: "발전소·에어컨 효율 논의가 열역학 용어로 이뤄집니다.",
    figure: "generic",
    captions: ["에너지 수지","엔트로피·한계","엔진·냉동"],
    quiz: [
      {
        question: "1법칙 핵심은?",
        options: ["에너지 보존","질량 소멸","광속 변화","유전비"],
        answerIndex: 0,
        explanation: "열·일·내부에너지입니다.",
      },
      {
        question: "2법칙이 말하는 것은?",
        options: ["방향·효율 한계","항상 100%","온도 불변","부피 0"],
        answerIndex: 0,
        explanation: "엔트로피입니다.",
      },
      {
        question: "학문 성격은?",
        options: ["거시 열·일 이론","곤충만","별자리만","필터만"],
        answerIndex: 0,
        explanation: "거시 이론입니다.",
      }
    ],
  },
  {
    slug: "quantum-mechanics",
    name: "양자역학",
    category: "기계·물리",
    level: "university",
    summary: "미시 세계의 입자·파동 이중성을 확률과 연산자로 기술하는 학문입니다.",
    steps: ["스펙트럼·광전효과 등 고전으로 안 되는 현상에서 출발합니다.","파동함수·준위·불확정성으로 원자·고체를 이해합니다.","반도체·레이저·양자정보의 이론 기반입니다."],
    everydayLink: "LED와 트랜지스터 동작 설명이 양자역학에 기대어 있습니다.",
    figure: "generic",
    captions: ["고전 한계","파동함수·준위","반도체·레이저"],
    quiz: [
      {
        question: "다루는 규모는?",
        options: ["미시 세계","대륙만","은하만","시소만"],
        answerIndex: 0,
        explanation: "원자·전자 규모입니다.",
      },
      {
        question: "전자 이미지는?",
        options: ["확률 분포","행성 궤도만","고정 점","없음"],
        answerIndex: 0,
        explanation: "파동함수입니다.",
      },
      {
        question: "응용은?",
        options: ["반도체·레이저","지층만","한살이만","여과만"],
        answerIndex: 0,
        explanation: "현대 전자·광 기술입니다.",
      }
    ],
  },
  {
    slug: "fluid-dynamics",
    name: "유체역학",
    category: "기계·물리",
    level: "university",
    summary: "액체·기체 흐름을 연속체 역학으로 다루는 학문으로 항공·기상·에너지에 쓰입니다.",
    steps: ["연속·운동량·에너지 방정식으로 흐름을 모형화합니다.","점성·난류·압축성 등 현상별 근사를 배웁니다.","항공기·배관·해양·기상 수치모형에 적용됩니다."],
    everydayLink: "비행기 날개와 태풍 예보가 유체역학과 맞닿아 있습니다.",
    figure: "generic",
    captions: ["연속체 방정식","난류·점성","항공·기상"],
    quiz: [
      {
        question: "대상은?",
        options: ["액체·기체 흐름","결정만","유전자만","문법만"],
        answerIndex: 0,
        explanation: "흐르는 물질입니다.",
      },
      {
        question: "응용은?",
        options: ["항공기·기상","시소만","지층 이름만","여과 이름만"],
        answerIndex: 0,
        explanation: "흐름 설계·예보입니다.",
      },
      {
        question: "성격은?",
        options: ["연속체 역학","화학 반응만","유전만","역사만"],
        answerIndex: 0,
        explanation: "역학의 유체 분야입니다.",
      }
    ],
  },
  {
    slug: "chemistry-field",
    name: "화학",
    category: "화학",
    level: "university",
    summary: "원자·분자 수준에서 물질의 구조·성질·변화를 연구하는 학문입니다.",
    steps: ["결합·반응·에너지 변화를 공통 언어로 씁니다.","분석·무기·유기·물리화학·생화학으로 나뉘어 심화합니다.","신약·재료·에너지·환경 문제 해결에 기여합니다."],
    everydayLink: "배터리·의약품·세제 개발이 화학과 직결됩니다.",
    figure: "generic",
    captions: ["원자·분자·반응","하위 분야","산업·환경"],
    quiz: [
      {
        question: "기본 단위는?",
        options: ["원자·분자","대륙판","별자리","문장"],
        answerIndex: 0,
        explanation: "미시 구성입니다.",
      },
      {
        question: "핵심 질문은?",
        options: ["물질이 어떻게 변하나","시 운율","지도 색","음표"],
        answerIndex: 0,
        explanation: "구조·성질·변화입니다.",
      },
      {
        question: "응용은?",
        options: ["재료·의약품","시소만","지레 이름만","검색어만"],
        answerIndex: 0,
        explanation: "실생활·산업에 쓰입니다.",
      }
    ],
  },
  {
    slug: "organic-chemistry",
    name: "유기화학",
    category: "화학",
    level: "university",
    summary: "탄소 화합물의 구조·반응·합성을 다루는 화학의 핵심 분야입니다.",
    steps: ["탄소 결합과 작용기로 성질을 분류합니다.","메커니즘으로 반응 경로를 설명하고 합성을 설계합니다.","의약품·고분자·농약·연료의 기반 학문입니다."],
    everydayLink: "플라스틱과 해열제가 유기화학의 산물입니다.",
    figure: "generic",
    captions: ["탄소·작용기","메커니즘·합성","의약·재료"],
    quiz: [
      {
        question: "중심 원소는?",
        options: ["탄소","헬륨","네온","아르곤"],
        answerIndex: 0,
        explanation: "탄소 화합물입니다.",
      },
      {
        question: "작용기 역할은?",
        options: ["반응성 좌우","질량만","궤도만","계절"],
        answerIndex: 0,
        explanation: "기능성 원자단입니다.",
      },
      {
        question: "정체성은?",
        options: ["탄소 화합물 화학","금속만","암석만","별만"],
        answerIndex: 0,
        explanation: "유기 분자입니다.",
      }
    ],
  },
  {
    slug: "biochemistry",
    name: "생화학",
    category: "화학",
    level: "university",
    summary: "생명 현상 속 분자(단백질·핵산·대사)를 화학적으로 연구하는 학문입니다.",
    steps: ["효소·대사 경로·생체 분자 구조로 생명을 읽습니다.","화학과 생물학의 경계에서 실험·구조 분석을 합니다.","신약·진단·영양·생명공학의 기초입니다."],
    everydayLink: "혈당·콜레스테롤 검사 원리에 생화학이 있습니다.",
    figure: "generic",
    captions: ["생체 분자","대사·효소","의약·생명공"],
    quiz: [
      {
        question: "대상은?",
        options: ["생체 분자·대사","암석만","회로만","시소만"],
        answerIndex: 0,
        explanation: "생명 속 화학입니다.",
      },
      {
        question: "대표 분자는?",
        options: ["단백질·핵산","철광만","콘크리트만","실리콘만"],
        answerIndex: 0,
        explanation: "생체 고분자입니다.",
      },
      {
        question: "응용은?",
        options: ["신약·진단","지층만","별자리만","여과지만"],
        answerIndex: 0,
        explanation: "바이오·의료입니다.",
      }
    ],
  },
  {
    slug: "biology-field",
    name: "생명과학",
    category: "생물",
    level: "university",
    summary: "생명체의 구조·기능·유전·진화·생태를 탐구하는 학문입니다.",
    steps: ["세포부터 생태계까지 여러 수준에서 생명을 봅니다.","실험·비교·분자 도구로 가설을 검증합니다.","의학·농업·환경·바이오산업의 기초입니다."],
    everydayLink: "백신과 품종 개량이 생명과학 지식과 연결됩니다.",
    figure: "generic",
    captions: ["생명의 수준","탐구 방법","의농·환경"],
    quiz: [
      {
        question: "대상은?",
        options: ["생명과 그 과정","광물만","진공만","문법만"],
        answerIndex: 0,
        explanation: "생명 현상입니다.",
      },
      {
        question: "수준 예는?",
        options: ["세포~생태계","원자핵만","블랙홀만","회로만"],
        answerIndex: 0,
        explanation: "다층적입니다.",
      },
      {
        question: "응용은?",
        options: ["의학·농업·환경","시소만","지레만","필터 이름만"],
        answerIndex: 0,
        explanation: "실생활과 맞닿습니다.",
      }
    ],
  },
  {
    slug: "molecular-biology",
    name: "분자생물학",
    category: "생물",
    level: "university",
    summary: "DNA·RNA·단백질 수준에서 유전 정보와 생명 활동을 연구하는 학문입니다.",
    steps: ["중심 원리로 정보 흐름을 설명합니다.","유전자 조절·분자 기계를 실험으로 밝힙니다.","진단·유전자 가위·합성생물학의 기반입니다."],
    everydayLink: "PCR 검사가 분자생물학 기술의 일상 적용입니다.",
    figure: "generic",
    captions: ["정보 흐름","조절·실험","바이오 기술"],
    quiz: [
      {
        question: "중심 원리는?",
        options: ["DNA→RNA→단백질","단백질→DNA만","지질→DNA","당→전자"],
        answerIndex: 0,
        explanation: "유전 정보 흐름입니다.",
      },
      {
        question: "초점은?",
        options: ["분자 수준 생명","대륙 이동","회로도","시소"],
        answerIndex: 0,
        explanation: "분자로 생명을 봅니다.",
      },
      {
        question: "응용은?",
        options: ["유전자 검사·편집","지층만","별자리만","여과지만"],
        answerIndex: 0,
        explanation: "생명공학입니다.",
      }
    ],
  },
  {
    slug: "earth-science-field",
    name: "지구과학",
    category: "지구과학",
    level: "university",
    summary: "지구의 고체·유체·대기와 우주 환경을 통합 연구하는 학문입니다.",
    steps: ["지질·해양·대기·천문을 아우른 지구 시스템을 봅니다.","관측·야외조사·원격탐사·모형으로 변화를 추적합니다.","재해·자원·기후와 직결됩니다."],
    everydayLink: "지진·태풍·기후 뉴스의 배경이 지구과학입니다.",
    figure: "generic",
    captions: ["지구 시스템","관측·모형","재해·기후·자원"],
    quiz: [
      {
        question: "범위는?",
        options: ["지질·해양·대기·천문","문법만","요리만","패션만"],
        answerIndex: 0,
        explanation: "지구와 주변입니다.",
      },
      {
        question: "방법은?",
        options: ["관측과 모형","추측만","암송만","색칠만"],
        answerIndex: 0,
        explanation: "자료 기반입니다.",
      },
      {
        question: "연결과제는?",
        options: ["재해·기후·자원","시소 이름","로또","자막만"],
        answerIndex: 0,
        explanation: "안전·환경입니다.",
      }
    ],
  },
  {
    slug: "astronomy",
    name: "천문학",
    category: "지구과학",
    level: "university",
    summary: "행성·항성·은하·우주의 구조와 진화를 관측과 물리로 연구하는 학문입니다.",
    steps: ["망원경·스펙트럼으로 천체를 측정합니다.","항성 진화·은하·우주론으로 스케일을 키웁니다.","우주 탐사·관측 기기와 협력합니다."],
    everydayLink: "우주망원경 이미지가 천문학의 결과물입니다.",
    figure: "generic",
    captions: ["관측·측정","별·은하·우주","탐사·기기"],
    quiz: [
      {
        question: "대상은?",
        options: ["천체와 우주","세포만","회로만","시소만"],
        answerIndex: 0,
        explanation: "우주 규모입니다.",
      },
      {
        question: "도구는?",
        options: ["망원경·스펙트럼","여과지만","지레만","세제만"],
        answerIndex: 0,
        explanation: "빛을 모읍니다.",
      },
      {
        question: "큰 질문은?",
        options: ["우주 구조·진화","요리법","문법","패션"],
        answerIndex: 0,
        explanation: "기원과 진화입니다.",
      }
    ],
  },
  {
    slug: "oceanography",
    name: "해양과학",
    category: "지구과학",
    level: "university",
    summary: "바다의 물리·화학·생물·지질을 통합해 연구하는 학문입니다.",
    steps: ["해류·파·조석 등 물리 해양과 염분·용존기체를 다룹니다.","해양 생태계·해저 지질·기후 연결을 살핍니다.","수산·해운·기후·자원 개발에 기여합니다."],
    everydayLink: "엘니뇨·해수면 상승 논의에 해양과학이 등장합니다.",
    figure: "generic",
    captions: ["물리·화학 해양","생태계·지질","기후·자원"],
    quiz: [
      {
        question: "대상은?",
        options: ["바다와 그 과정","사막만","회로만","시소만"],
        answerIndex: 0,
        explanation: "해양 시스템입니다.",
      },
      {
        question: "요소 예는?",
        options: ["해류·염분·생태","CPU만","문법만","음표만"],
        answerIndex: 0,
        explanation: "다학제입니다.",
      },
      {
        question: "응용은?",
        options: ["기후·수산·자원","지레만","시소만","여과 이름만"],
        answerIndex: 0,
        explanation: "실생활·산업과 연결됩니다.",
      }
    ],
  },
  {
    slug: "mechanical-engineering",
    name: "기계공학",
    category: "기계·물리",
    level: "university",
    summary: "힘·운동·에너지·열을 이용해 기계 시스템과 공정을 설계하는 공학입니다.",
    steps: ["역학·열역학·유체·재료·제어를 통합해 장치를 만듭니다.","설계·해석·제작·시험의 공학 사이클을 반복합니다.","자동차·로봇·에너지·제조 산업의 중심 전공입니다."],
    everydayLink: "자동차 엔진과 공장 로봇이 기계공학의 대표 산물입니다.",
    figure: "generic",
    captions: ["역학·열·유체","설계·제작","자동차·로봇·에너지"],
    quiz: [
      {
        question: "핵심은?",
        options: ["기계 시스템 설계","문법만","시 창작만","회화만"],
        answerIndex: 0,
        explanation: "공학 설계입니다.",
      },
      {
        question: "기반 과목 예는?",
        options: ["역학·열역학","고전문학만","음악사만","법학만"],
        answerIndex: 0,
        explanation: "물리 기반입니다.",
      },
      {
        question: "응용은?",
        options: ["자동차·로봇","시소 이름만","속담만","로또"],
        answerIndex: 0,
        explanation: "제조·모빌리티입니다.",
      }
    ],
  },
  {
    slug: "electrical-engineering",
    name: "전기전자공학",
    category: "전자·반도체",
    level: "university",
    summary: "전기·전자 신호와 에너지·정보 시스템을 다루는 공학입니다.",
    steps: ["회로·전자기·반도체·신호처리·전력·통신을 배웁니다.","하드웨어부터 임베디드·네트워크까지 설계합니다.","전력망·스마트폰·센서·반도체 산업의 핵심입니다."],
    everydayLink: "충전기와 무선 이어폰이 전기전자공학의 일상 결과입니다.",
    figure: "generic",
    captions: ["회로·전자기","신호·전력·통신","기기·반도체"],
    quiz: [
      {
        question: "다루는 것은?",
        options: ["전기·전자 시스템","시조만","도자기만","시소만"],
        answerIndex: 0,
        explanation: "전기전자입니다.",
      },
      {
        question: "핵심 주제 예는?",
        options: ["회로·반도체·통신","화석만","한살이만","여과만"],
        answerIndex: 0,
        explanation: "하드웨어·신호입니다.",
      },
      {
        question: "응용은?",
        options: ["전력·스마트폰","지층만","별자리만","시소만"],
        answerIndex: 0,
        explanation: "정보·에너지 기기입니다.",
      }
    ],
  },
  {
    slug: "chemical-engineering",
    name: "화학공학",
    category: "화학",
    level: "university",
    summary: "화학 반응과 전달 현상을 규모 있게 공정으로 만드는 공학입니다.",
    steps: ["반응·분리·열·물질 전달을 장치와 공정으로 설계합니다.","안전·효율·환경 제약을 함께 고려합니다.","정유·배터리·고분자·바이오공정 산업의 중심입니다."],
    everydayLink: "석유화학 공장과 배터리 소재 공장이 화학공학의 현장입니다.",
    figure: "generic",
    captions: ["반응·분리·전달","공정·안전","에너지·소재"],
    quiz: [
      {
        question: "초점은?",
        options: ["화학을 공정으로","시만","회화만","문법만"],
        answerIndex: 0,
        explanation: "규모 있는 공정입니다.",
      },
      {
        question: "핵심 개념 예는?",
        options: ["반응·전달","운율만","음표만","시소만"],
        answerIndex: 0,
        explanation: "공정 단위 조작입니다.",
      },
      {
        question: "산업 예는?",
        options: ["정유·배터리","지층만","별자리만","여과 이름만"],
        answerIndex: 0,
        explanation: "화학 공정 산업입니다.",
      }
    ],
  },
  {
    slug: "civil-engineering",
    name: "토목공학",
    category: "기계·물리",
    level: "university",
    summary: "사회 기반 시설(교량·도로·댐·상하수도)을 설계·시공·유지하는 공학입니다.",
    steps: ["구조·지반·수리·교통·환경을 다룹니다.","안전·내구성·공공성을 기준으로 설계합니다.","도시·재해 대응·인프라의 뼈대입니다."],
    everydayLink: "다리가 버티는 하중 계산이 토목공학의 일상 과제입니다.",
    figure: "generic",
    captions: ["구조·지반·수리","공공 인프라","안전·유지"],
    quiz: [
      {
        question: "대상은?",
        options: ["사회 기반 시설","소설만","시소만","향수만"],
        answerIndex: 0,
        explanation: "인프라입니다.",
      },
      {
        question: "분야 예는?",
        options: ["구조·지반","문법만","음표만","패션만"],
        answerIndex: 0,
        explanation: "토목 세부입니다.",
      },
      {
        question: "가치는?",
        options: ["안전·공공성","로또","시소 이름","자막만"],
        answerIndex: 0,
        explanation: "공공 안전입니다.",
      }
    ],
  },
  {
    slug: "materials-science",
    name: "신소재공학",
    category: "화학",
    level: "university",
    summary: "금속·세라믹·고분자·복합재의 구조와 성질을 설계하는 학문·공학입니다.",
    steps: ["원자·미세구조와 기계·전기·열 성질의 관계를 밝힙니다.","합금·반도체·배터리 소재·생체재료를 개발합니다.","제조·에너지·전자·항공의 성능 한계를 바꿉니다."],
    everydayLink: "스마트폰 디스플레이·배터리 전극이 신소재공학의 결과입니다.",
    figure: "generic",
    captions: ["구조·성질","소재 설계","전자·에너지"],
    quiz: [
      {
        question: "초점은?",
        options: ["소재 구조와 성질","문법만","시조만","시소만"],
        answerIndex: 0,
        explanation: "재료입니다.",
      },
      {
        question: "소재 예는?",
        options: ["금속·고분자·반도체","시만","음표만","속담만"],
        answerIndex: 0,
        explanation: "다양한 재료입니다.",
      },
      {
        question: "응용은?",
        options: ["배터리·디스플레이","지층만","한살이만","여과지만"],
        answerIndex: 0,
        explanation: "첨단 기기입니다.",
      }
    ],
  },
  {
    slug: "computer-science",
    name: "컴퓨터공학",
    category: "전자·반도체",
    level: "university",
    summary: "계산·정보·소프트웨어·시스템을 이론과 설계로 다루는 학문·공학입니다.",
    steps: ["알고리즘·자료구조·운영체제·네트워크·DB를 배웁니다.","소프트웨어와 하드웨어 인터페이스를 설계합니다.","웹·앱·클라우드·보안·시스템의 기반입니다."],
    everydayLink: "검색·지도·메신저 앱이 컴퓨터공학의 산물입니다.",
    figure: "generic",
    captions: ["알고리즘·시스템","SW·HW","앱·클라우드"],
    quiz: [
      {
        question: "핵심은?",
        options: ["계산과 정보 시스템","화석만","시소만","향수만"],
        answerIndex: 0,
        explanation: "컴퓨팅입니다.",
      },
      {
        question: "기초 예는?",
        options: ["알고리즘·OS","운율만","음표만","지층만"],
        answerIndex: 0,
        explanation: "전공 핵심입니다.",
      },
      {
        question: "응용은?",
        options: ["앱·클라우드","시소 이름만","속담만","로또"],
        answerIndex: 0,
        explanation: "디지털 서비스입니다.",
      }
    ],
  },
  {
    slug: "industrial-engineering",
    name: "산업공학",
    category: "기계·물리",
    level: "university",
    summary: "사람·설비·정보·공정이 얽힌 시스템을 효율·품질·안전으로 최적화하는 공학입니다.",
    steps: ["생산·물류·품질·인간공학·데이터 분석을 다룹니다.","모델링·시뮬레이션·최적화로 의사결정을 돕습니다.","제조·서비스·물류·헬스케어 운영에 쓰입니다."],
    everydayLink: "공장 라인 배치와 배송 경로 최적화가 산업공학 과제입니다.",
    figure: "generic",
    captions: ["시스템·공정","최적화·품질","제조·물류"],
    quiz: [
      {
        question: "초점은?",
        options: ["시스템 최적화","시만","회화만","시소만"],
        answerIndex: 0,
        explanation: "운영·효율입니다.",
      },
      {
        question: "도구 예는?",
        options: ["최적화·시뮬레이션","운율만","음표만","화석만"],
        answerIndex: 0,
        explanation: "모형 기반입니다.",
      },
      {
        question: "응용은?",
        options: ["생산·물류","지층만","별자리만","여과 이름만"],
        answerIndex: 0,
        explanation: "운영 현장입니다.",
      }
    ],
  },
  {
    slug: "aerospace-engineering",
    name: "항공우주공학",
    category: "항공·우주",
    level: "university",
    summary: "항공기·로켓·위성의 비행·추진·구조를 다루는 공학입니다.",
    steps: ["공기역학·추진·비행역학·구조·제어를 통합합니다.","극한 환경·경량·신뢰성 설계가 핵심입니다.","항공기·발사체·위성 시스템에 적용됩니다."],
    everydayLink: "여객기와 위성 발사가 항공우주공학의 결과입니다.",
    figure: "generic",
    captions: ["공기역학·추진","경량·신뢰","항공기·위성"],
    quiz: [
      {
        question: "대상은?",
        options: ["항공기·로켓·위성","시소만","소설만","향수만"],
        answerIndex: 0,
        explanation: "비행체입니다.",
      },
      {
        question: "핵심 과목 예는?",
        options: ["공기역학·추진","문법만","음표만","시조만"],
        answerIndex: 0,
        explanation: "비행 물리입니다.",
      },
      {
        question: "응용은?",
        options: ["여객기·발사체","지층만","한살이만","여과지만"],
        answerIndex: 0,
        explanation: "항공·우주입니다.",
      }
    ],
  },
  {
    slug: "naval-architecture",
    name: "조선해양공학",
    category: "기계·물리",
    level: "university",
    summary: "선박·해양구조물의 설계·건조·운항 성능을 다루는 공학입니다.",
    steps: ["유체·구조·추진·해양환경을 통합합니다.","저항·복원성·진동·안전 설계가 중요합니다.","상선·해양플랜트·친환경 선박에 적용됩니다."],
    everydayLink: "컨테이너선과 해양플랜트가 조선해양공학의 현장입니다.",
    figure: "generic",
    captions: ["유체·구조","복원성·안전","선박·해양"],
    quiz: [
      {
        question: "대상은?",
        options: ["선박·해양구조","시소만","소설만","향수만"],
        answerIndex: 0,
        explanation: "해양 공학입니다.",
      },
      {
        question: "핵심은?",
        options: ["유체·구조·추진","운율만","음표만","문법만"],
        answerIndex: 0,
        explanation: "선박 성능입니다.",
      },
      {
        question: "응용은?",
        options: ["상선·플랜트","지층만","별자리만","여과 이름만"],
        answerIndex: 0,
        explanation: "해양 산업입니다.",
      }
    ],
  },
  {
    slug: "architectural-engineering",
    name: "건축공학",
    category: "기계·물리",
    level: "university",
    summary: "건물의 구조·설비·시공을 공학적으로 설계하는 학문입니다.",
    steps: ["구조·재료·환경설비·시공 관리를 다룹니다.","안전·에너지·거주 성능을 함께 만족시킵니다.","건축·도시 인프라의 공학 축입니다."],
    everydayLink: "고층 건물 내진·냉난방 설계가 건축공학의 과제입니다.",
    figure: "generic",
    captions: ["구조·설비","안전·에너지","시공·성능"],
    quiz: [
      {
        question: "초점은?",
        options: ["건물 공학 설계","시만","회화만","시소만"],
        answerIndex: 0,
        explanation: "건축의 공학입니다.",
      },
      {
        question: "요소 예는?",
        options: ["구조·설비","운율만","음표만","화석만"],
        answerIndex: 0,
        explanation: "건축 시스템입니다.",
      },
      {
        question: "가치는?",
        options: ["안전·거주 성능","로또","시소 이름","자막만"],
        answerIndex: 0,
        explanation: "생활 공간 안전입니다.",
      }
    ],
  },
  {
    slug: "environmental-engineering",
    name: "환경공학",
    category: "화학",
    level: "university",
    summary: "물·대기·폐기물·토양 오염을 제어하고 지속가능한 환경을 설계하는 공학입니다.",
    steps: ["수처리·대기오염·폐기물·복원 기술을 다룹니다.","화학·생물·공정 지식을 현장에 적용합니다.","상하수도·대기질·자원순환의 핵심입니다."],
    everydayLink: "정수장과 대기 측정망이 환경공학의 일상입니다.",
    figure: "generic",
    captions: ["수·대기·폐기물","공정·복원","지속가능성"],
    quiz: [
      {
        question: "목표에 가까운 것은?",
        options: ["오염 제어·지속가능","시소만","소설만","향수만"],
        answerIndex: 0,
        explanation: "환경 보호입니다.",
      },
      {
        question: "영역 예는?",
        options: ["수처리·대기","운율만","음표만","문법만"],
        answerIndex: 0,
        explanation: "매체별 처리입니다.",
      },
      {
        question: "응용은?",
        options: ["상하수도·대기질","지층만","별자리만","여과 이름만"],
        answerIndex: 0,
        explanation: "공공 환경입니다.",
      }
    ],
  },
  {
    slug: "nuclear-engineering",
    name: "원자력공학",
    category: "에너지",
    level: "university",
    summary: "핵반응·방사선·원자로 시스템을 안전하고 효율적으로 다루는 공학입니다.",
    steps: ["핵분열·중성자 물리·열수력·방사선 방호를 배웁니다.","원자로·핵연료·폐기물·안전계통을 설계합니다.","발전·의료·산업 방사선 이용과 연결됩니다."],
    everydayLink: "원자력발전소 안전 설계가 원자력공학의 핵심 과제입니다.",
    figure: "generic",
    captions: ["핵·방사선","원자로·안전","발전·의료"],
    quiz: [
      {
        question: "핵심은?",
        options: ["핵에너지·방사선 시스템","시소만","소설만","향수만"],
        answerIndex: 0,
        explanation: "원자력 시스템입니다.",
      },
      {
        question: "중요 가치는?",
        options: ["안전·방호","운율만","음표만","문법만"],
        answerIndex: 0,
        explanation: "방사선 안전입니다.",
      },
      {
        question: "응용은?",
        options: ["발전·의료","지층만","한살이만","여과지만"],
        answerIndex: 0,
        explanation: "에너지·의료입니다.",
      }
    ],
  },
  {
    slug: "energy-resources",
    name: "에너지자원공학",
    category: "에너지",
    level: "university",
    summary: "에너지·지하자원의 탐사·개발·전환·이용을 다루는 공학입니다.",
    steps: ["석유·가스·광물·지열·재생에너지 시스템을 봅니다.","탐사·시추·회수·전환 공정을 설계합니다.","에너지 안보·탄소중립과 연결됩니다."],
    everydayLink: "지열·석유·태양광 단지 설계가 에너지자원공학과 맞닿습니다.",
    figure: "generic",
    captions: ["자원·에너지","탐사·개발","전환·이용"],
    quiz: [
      {
        question: "범위는?",
        options: ["에너지·지하자원","시소만","소설만","향수만"],
        answerIndex: 0,
        explanation: "자원·에너지입니다.",
      },
      {
        question: "활동 예는?",
        options: ["탐사·개발·전환","운율만","음표만","문법만"],
        answerIndex: 0,
        explanation: "공정 전반입니다.",
      },
      {
        question: "현대 이슈는?",
        options: ["탄소중립·안보","로또","시소 이름","자막만"],
        answerIndex: 0,
        explanation: "지속가능 에너지입니다.",
      }
    ],
  },
  {
    slug: "biomedical-engineering",
    name: "바이오메디컬공학",
    category: "생물",
    level: "university",
    summary: "공학으로 의료기기·생체재료·진단·재활을 다루는 융합 공학입니다.",
    steps: ["생체역학·의료영상·생체신호·재료를 배웁니다.","인체와 기기의 인터페이스를 안전하게 설계합니다.","인공관절·영상진단·웨어러블·보철에 쓰입니다."],
    everydayLink: "MRI·심박측정기·인공관절이 바이오메디컬공학의 결과입니다.",
    figure: "generic",
    captions: ["생체·공학 융합","의료기기","진단·재활"],
    quiz: [
      {
        question: "초점은?",
        options: ["의료·생체 공학","시소만","소설만","향수만"],
        answerIndex: 0,
        explanation: "헬스케어 공학입니다.",
      },
      {
        question: "주제 예는?",
        options: ["의료영상·생체재료","운율만","음표만","문법만"],
        answerIndex: 0,
        explanation: "의공학입니다.",
      },
      {
        question: "응용은?",
        options: ["MRI·인공관절","지층만","별자리만","여과 이름만"],
        answerIndex: 0,
        explanation: "의료 현장입니다.",
      }
    ],
  },
  {
    slug: "semiconductor-engineering",
    name: "반도체공학",
    category: "전자·반도체",
    level: "university",
    summary: "반도체 소자·공정·시스템을 설계·제조하는 공학입니다.",
    steps: ["반도체 물리·공정·회로·패키징을 통합합니다.","미세공정·수율·신뢰성이 핵심 과제입니다.","메모리·로직·센서·전력반도체 산업의 중심입니다."],
    everydayLink: "스마트폰 CPU·메모리가 반도체공학의 산물입니다.",
    figure: "generic",
    captions: ["소자·공정","수율·신뢰","칩·시스템"],
    quiz: [
      {
        question: "대상은?",
        options: ["반도체 소자·공정","시소만","소설만","향수만"],
        answerIndex: 0,
        explanation: "반도체입니다.",
      },
      {
        question: "핵심 과제는?",
        options: ["미세공정·수율","운율만","음표만","문법만"],
        answerIndex: 0,
        explanation: "제조 정밀도입니다.",
      },
      {
        question: "응용은?",
        options: ["CPU·메모리","지층만","한살이만","여과지만"],
        answerIndex: 0,
        explanation: "전자 산업입니다.",
      }
    ],
  },
  {
    slug: "artificial-intelligence",
    name: "인공지능",
    category: "전자·반도체",
    level: "university",
    summary: "데이터를 학습해 인식·예측·결정을 수행하는 모델을 연구·구현하는 학문입니다.",
    steps: ["기계학습·딥러닝·표현학습의 원리를 배웁니다.","데이터·모델·평가·윤리를 함께 다룹니다.","비전·언어·추천·자율주행에 적용됩니다."],
    everydayLink: "음성 비서와 번역 앱이 인공지능의 일상 적용입니다.",
    figure: "generic",
    captions: ["학습·모형","데이터·평가","비전·언어"],
    quiz: [
      {
        question: "핵심은?",
        options: ["학습하는 모델","시소만","소설만","향수만"],
        answerIndex: 0,
        explanation: "기계학습입니다.",
      },
      {
        question: "필요 요소는?",
        options: ["데이터·모델·평가","운율만","음표만","문법만"],
        answerIndex: 0,
        explanation: "실험·검증입니다.",
      },
      {
        question: "응용은?",
        options: ["번역·비전","지층만","별자리만","여과 이름만"],
        answerIndex: 0,
        explanation: "인식·예측입니다.",
      }
    ],
  }
];

export function getThingBySlug(slug: string): Thing | undefined {
  const raw = things.find((t) => t.slug === slug);
  return raw ? applyEnrichment(raw) : undefined;
}

export function getAllThings(): Thing[] {
  return things.map((t) => applyEnrichment(t));
}

export function getAllSlugs(): string[] {
  return things.map((t) => t.slug);
}

export function getThingsByLevel(level: Level): Thing[] {
  return getAllThings().filter((t) => t.level === level);
}
