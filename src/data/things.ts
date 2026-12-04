export type Category =
  | "생활가전"
  | "전자·반도체"
  | "에너지"
  | "항공·우주"
  | "기계·물리"
  | "생활·안전";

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
];

export const things: Thing[] = [
  {
    slug: "microwave",
    name: "전자레인지",
    category: "생활가전",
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
    slug: "firearm",
    name: "총기(발사 원리)",
    category: "기계·물리",
    summary: "밀폐된 공간에서 생긴 고압 가스가 탄자를 밀어내는 물리 현상입니다.",
    steps: ["격발되면 화약이 아주 빠르게 연소하며 많은 가스를 만듭니다.","좁은 약실 안 압력이 높아져 탄자를 총구 방향으로 가속합니다.","과학관 관점에서는 ‘압력×면적=힘’과 운동량 전달을 보는 예시입니다. 안전·법규가 최우선입니다."],
    everydayLink: "코르크가 막힌 병에서 압력이 차면 마개가 튕겨 나가는 현상과 비슷합니다.",
    figure: "firearm",
    captions: ["약실에서 급격한 가스 발생","고압이 탄자를 가속","총구로 방출"],
    quiz: [
      {
        question: "탄자가 나가는 직접 원인은?",
        options: ["자석","고압 가스가 밀어냄","중력만","소리"],
        answerIndex: 1,
        explanation: "연소 가스 압력이 탄자를 가속합니다.",
      },
      {
        question: "약실이 중요한 이유는?",
        options: ["색","가스를 가둬 압력을 높임","냉각만","장식"],
        answerIndex: 1,
        explanation: "밀폐에 가까운 공간에서 압력이 상승합니다.",
      },
      {
        question: "이 주제를 다루는 올바른 태도는?",
        options: ["장난","안전·법규를 지키는 과학 이해","무시","따라 만들기"],
        answerIndex: 1,
        explanation: "원리는 물리 학습용이며 위험 행위와 무관해야 합니다.",
      }
    ],
  },
  {
    slug: "car-engine",
    name: "자동차 엔진",
    category: "기계·물리",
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
  }
];

export function getThingBySlug(slug: string): Thing | undefined {
  return things.find((t) => t.slug === slug);
}

export function getAllSlugs(): string[] {
  return things.map((t) => t.slug);
}
