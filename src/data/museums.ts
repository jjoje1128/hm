export type MuseumProvince =
  | "서울"
  | "인천"
  | "경기"
  | "강원"
  | "충북"
  | "충남"
  | "대전"
  | "세종"
  | "전북"
  | "전남"
  | "광주"
  | "경북"
  | "경남"
  | "부산"
  | "대구"
  | "울산"
  | "제주";

export type MuseumProgram = {
  title: string;
  status: "ongoing" | "upcoming";
  period: string;
  summary: string;
};

export type Museum = {
  id: string;
  name: string;
  province: MuseumProvince;
  city: string;
  address: string;
  phone?: string;
  focus: string;
  website?: string;
  /** 관람 가능 요일·휴관 */
  openDays: string;
  /** 관람 시간 */
  hours: string;
  programs: MuseumProgram[];
};

export const MUSEUM_PROVINCES: MuseumProvince[] = [
  "서울",
  "인천",
  "경기",
  "강원",
  "충북",
  "충남",
  "대전",
  "세종",
  "전북",
  "전남",
  "광주",
  "경북",
  "경남",
  "부산",
  "대구",
  "울산",
  "제주",
];

/** 전국 주요 과학·자연사·우주 관련 박물관·과학관 (일정은 변경될 수 있으니 방문 전 확인해 주세요) */
export const museums: Museum[] = [
  {
    id: "children-seoul",
    name: "국립어린이과학관",
    province: "서울",
    city: "서울",
    address: "서울특별시 종로구 창경궁로 215",
    phone: "02-3668-3350",
    focus: "어린이 체험 과학",
    website: "https://www.sciencecenter.go.kr/csc/",
    openDays: "화~일 운영 · 월요일 휴관",
    hours: "09:30–17:30 (입장 마감 16:30)",
    programs: [
      {
        title: "꼬마 과학자 실험실",
        status: "ongoing",
        period: "상시",
        summary: "초등 저학년 대상 빛·소리·자석 체험 워크숍",
      },
      {
        title: "겨울 방학 과학캠프",
        status: "upcoming",
        period: "2026.12.26–2027.01.05",
        summary: "하루 종일 실험·메이킹을 이어 가는 가족 프로그램",
      },
    ],
  },
  {
    id: "seodaemun-natural",
    name: "서대문자연사박물관",
    province: "서울",
    city: "서울",
    address: "서울특별시 서대문구 연희로32길 51",
    phone: "02-330-8899",
    focus: "자연사·생태",
    website: "https://namu.sdm.go.kr",
    openDays: "화~일 운영 · 월요일·공휴일 다음날 휴관",
    hours: "09:00–18:00 (입장 마감 17:00)",
    programs: [
      {
        title: "공룡과 함께하는 지질 탐험",
        status: "ongoing",
        period: "2026.09–2027.02",
        summary: "화석·지층 전시를 따라가는 어린이 도슨트 투어",
      },
      {
        title: "야간 별자리 해설",
        status: "upcoming",
        period: "2026.12.20–2027.01.31 (토)",
        summary: "천체 투영과 겨울철 별자리 이야기",
      },
    ],
  },
  {
    id: "nfm",
    name: "국립민속박물관",
    province: "서울",
    city: "서울",
    address: "서울특별시 종로구 삼청로 37",
    phone: "02-3704-3114",
    focus: "생활·문화 (과학 생활사 연계)",
    website: "https://www.nfm.go.kr",
    openDays: "매일 운영 · 설·추석 당일 휴관",
    hours: "09:00–18:00 (수·토 야간 연장 시기 별도)",
    programs: [
      {
        title: "생활 속 과학, 옛 도구 다시 보기",
        status: "ongoing",
        period: "2026.10–2027.03",
        summary: "농기구·난방·저장 도구에 담긴 물리·화학 원리 전시",
      },
      {
        title: "세시풍속 겨울 체험",
        status: "upcoming",
        period: "2026.12.15–2027.01.15",
        summary: "연말·설 준비와 연결된 체험 교실",
      },
    ],
  },
  {
    id: "agriculture",
    name: "농업박물관",
    province: "서울",
    city: "서울",
    address: "서울특별시 중구 새문안로 16",
    phone: "02-2080-5727",
    focus: "농업·생명",
    website: "http://www.agrimuseum.or.kr",
    openDays: "화~일 운영 · 월요일 휴관",
    hours: "10:00–17:00",
    programs: [
      {
        title: "씨앗에서 밥상까지",
        status: "ongoing",
        period: "상시",
        summary: "작물·토양·미생물로 보는 생명과학 체험",
      },
      {
        title: "도시 텃밭 겨울 특강",
        status: "upcoming",
        period: "2027.01.10–01.31",
        summary: "실내 재배와 영양 순환을 알아보는 주말 강좌",
      },
    ],
  },
  {
    id: "ganghwa-eunam",
    name: "강화은암자연사박물관",
    province: "인천",
    city: "강화",
    address: "인천광역시 강화군 송해면 장정양오길 437",
    phone: "032-934-8872",
    focus: "자연사",
    openDays: "화~일 운영 · 월요일 휴관",
    hours: "10:00–18:00 (동절기 17:00)",
    programs: [
      {
        title: "화석 돋보기 워크숍",
        status: "ongoing",
        period: "주말 상시",
        summary: "표본을 관찰하며 지질 시대를 그려 보는 체험",
      },
      {
        title: "강화 갯벌 생태 탐방",
        status: "upcoming",
        period: "2027.03–04 (토)",
        summary: "박물관 전시와 현장 갯벌을 잇는 봄 프로그램",
      },
    ],
  },
  {
    id: "gwacheon",
    name: "국립과천과학관",
    province: "경기",
    city: "과천",
    address: "경기도 과천시 상하벌로 110",
    phone: "02-3677-1500",
    focus: "종합 과학·천체",
    website: "https://www.sciencecenter.go.kr",
    openDays: "화~일 운영 · 월요일 휴관",
    hours: "09:30–17:30 (천체투영관·체험 별도)",
    programs: [
      {
        title: "우주로 가는 겨울 천문",
        status: "ongoing",
        period: "2026.11–2027.02",
        summary: "천체투영·망원경 관측과 연계한 우주 전시",
      },
      {
        title: "로봇·코딩 페스티벌",
        status: "upcoming",
        period: "2027.01.17–01.25",
        summary: "초·중등 대상 메이커·로봇 경진 및 체험존",
      },
    ],
  },
  {
    id: "gyeonggi-edu",
    name: "경기도교육청미래과학교육원",
    province: "경기",
    city: "수원",
    address: "경기도 수원시 장안구 수일로 135",
    phone: "031-250-1770",
    focus: "과학교육·체험",
    openDays: "교육과정 일정에 따라 운영 · 공휴일 휴관",
    hours: "09:00–17:00 (예약 프로그램 중심)",
    programs: [
      {
        title: "미래 과학 체험교실",
        status: "ongoing",
        period: "학기 중 상시 예약",
        summary: "물리·화학·생물 실험실 순환 체험",
      },
      {
        title: "겨울방학 STEAM 캠프",
        status: "upcoming",
        period: "2026.12.28–2027.01.09",
        summary: "융합 프로젝트형 방학 집중 프로그램",
      },
    ],
  },
  {
    id: "yanggu-astro",
    name: "국토정중앙천문대",
    province: "강원",
    city: "양구",
    address: "강원특별자치도 양구군 남면 국토정중앙로 127",
    phone: "033-480-2586",
    focus: "천문",
    openDays: "화~일 운영 · 월요일 휴관 (날씨에 따라 관측 조정)",
    hours: "주간 10:00–18:00 · 야간 관측은 예약제",
    programs: [
      {
        title: "별빛 야간 관측회",
        status: "ongoing",
        period: "맑은 날 금·토",
        summary: "대형 망원경으로 달·행성·성단 관측",
      },
      {
        title: "겨울철 성좌 해설 특강",
        status: "upcoming",
        period: "2026.12.19–2027.01.31",
        summary: "오리온·큰개자리 중심의 별자리 이야기",
      },
    ],
  },
  {
    id: "byeolsae",
    name: "별새꽃돌과학관",
    province: "충북",
    city: "제천",
    address: "충청북도 제천시 봉양읍 옥전4길 45",
    phone: "043-653-6534",
    focus: "자연·생태",
    openDays: "화~일 운영 · 월요일 휴관",
    hours: "09:30–17:30",
    programs: [
      {
        title: "숲속 생태 관찰 교실",
        status: "ongoing",
        period: "주말 상시",
        summary: "식물·곤충·암석을 함께 보는 야외 연계 프로그램",
      },
      {
        title: "겨울 철새 이야기",
        status: "upcoming",
        period: "2026.12–2027.02",
        summary: "철새 이동과 습지 생태를 알아보는 특별 전시",
      },
    ],
  },
  {
    id: "nsm-daejeon",
    name: "국립중앙과학관",
    province: "대전",
    city: "대전",
    address: "대전광역시 유성구 대덕대로 481",
    phone: "042-601-7979",
    focus: "종합 과학·자연사",
    website: "https://www.science.go.kr",
    openDays: "화~일 운영 · 월요일 휴관",
    hours: "09:30–17:50 (입장 마감 17:00)",
    programs: [
      {
        title: "자연의 비밀, 생명의 역사",
        status: "ongoing",
        period: "상설·특별전 병행",
        summary: "자연사·기초과학 상설과 계절 특별 전시",
      },
      {
        title: "과학문화주간 페어",
        status: "upcoming",
        period: "2027.04.15–04.21",
        summary: "가족 체험·강연·메이커 부스가 한자리에",
      },
    ],
  },
  {
    id: "daejeon-expo",
    name: "대전과학체험관",
    province: "대전",
    city: "대전",
    address: "대전광역시 유성구 대덕대로 507-50",
    phone: "042-865-6300",
    focus: "체험 과학",
    openDays: "화~일 운영 · 월요일 휴관",
    hours: "10:00–18:00",
    programs: [
      {
        title: "손으로 배우는 물리존",
        status: "ongoing",
        period: "상시",
        summary: "힘·전기·파동을 만져 보는 인터랙티브 전시",
      },
      {
        title: "겨울 메이커 데이",
        status: "upcoming",
        period: "2027.01.10–01.18",
        summary: "간단한 회로·구조물을 만드는 가족 워크숍",
      },
    ],
  },
  {
    id: "daejeon-astro",
    name: "대전시민천문대",
    province: "대전",
    city: "대전",
    address: "대전광역시 유성구 과학로 213-48",
    phone: "042-863-8763",
    focus: "천문",
    openDays: "화~일 운영 · 월요일 휴관",
    hours: "14:00–22:00 (주간·야간 프로그램 상이)",
    programs: [
      {
        title: "시민 천문 교실",
        status: "ongoing",
        period: "매주 토",
        summary: "망원경 사용법과 계절 별자리 해설",
      },
      {
        title: "보름달 특별 관측",
        status: "upcoming",
        period: "2026.12.24·2027.01.22",
        summary: "달 표면 관측과 사진 촬영 체험",
      },
    ],
  },
  {
    id: "agriculture-science",
    name: "농촌진흥청 농업과학관",
    province: "전북",
    city: "전주",
    address: "전북특별자치도 전주시 완산구 농생명로 300",
    phone: "063-238-1753",
    focus: "농업·생명과학",
    openDays: "화~일 운영 · 월요일·공휴일 휴관",
    hours: "09:30–17:00",
    programs: [
      {
        title: "스마트팜 속으로",
        status: "ongoing",
        period: "상시",
        summary: "센서·재배 환경 제어를 체험하는 농업기술 전시",
      },
      {
        title: "미래 먹거리 특별전",
        status: "upcoming",
        period: "2027.02–04",
        summary: "대체식품·종자 연구 성과를 소개하는 기획전",
      },
    ],
  },
  {
    id: "naro",
    name: "나로우주센터 우주과학관",
    province: "전남",
    city: "고흥",
    address: "전라남도 고흥군 봉래면 하반로 490",
    phone: "061-830-8700",
    focus: "우주·로켓",
    openDays: "화~일 운영 · 월요일 휴관",
    hours: "10:00–17:00 (입장 마감 16:00)",
    programs: [
      {
        title: "로켓과 위성의 여정",
        status: "ongoing",
        period: "상설",
        summary: "발사체·위성 모형과 우주센터 스토리 전시",
      },
      {
        title: "우주로 떠나는 겨울 캠프",
        status: "upcoming",
        period: "2027.01.05–01.09",
        summary: "초·중학생 대상 로켓 원리·관측 집중 프로그램",
      },
    ],
  },
  {
    id: "gwangju-nsm",
    name: "국립광주과학관",
    province: "광주",
    city: "광주",
    address: "광주광역시 북구 첨단과기로 235",
    phone: "062-960-6210",
    focus: "종합 과학",
    website: "https://www.sciencecenter.or.kr",
    openDays: "화~일 운영 · 월요일 휴관",
    hours: "09:30–17:30",
    programs: [
      {
        title: "빛고을 과학 페스티벌",
        status: "ongoing",
        period: "2026.11–2027.01",
        summary: "빛·에너지·정보통신 체험 존이 열린 계절 행사",
      },
      {
        title: "청소년 과학탐구 대회 설명회",
        status: "upcoming",
        period: "2027.02.07",
        summary: "탐구 주제 선정과 실험 설계 안내",
      },
    ],
  },
  {
    id: "gumi",
    name: "구미과학관",
    province: "경북",
    city: "구미",
    address: "경상북도 구미시 3공단1로 219-1",
    phone: "054-476-6508",
    focus: "종합 과학",
    openDays: "화~일 운영 · 월요일 휴관",
    hours: "09:30–17:30",
    programs: [
      {
        title: "전자도시 과학 투어",
        status: "ongoing",
        period: "상시",
        summary: "반도체·전자 산업과 연결된 전시 해설",
      },
      {
        title: "코딩으로 움직이는 로봇",
        status: "upcoming",
        period: "2027.01.12–01.30",
        summary: "방학 특강형 로봇 제어 체험",
      },
    ],
  },
  {
    id: "gyeongbuk-edu",
    name: "경상북도교육청과학원",
    province: "경북",
    city: "포항",
    address: "경상북도 포항시 북구 우미길 93",
    phone: "054-230-5599",
    focus: "과학교육",
    openDays: "교육과정 일정에 따라 운영",
    hours: "09:00–17:00 (예약제)",
    programs: [
      {
        title: "학교 연계 실험실 수업",
        status: "ongoing",
        period: "학기 중",
        summary: "교과 연계 물리·화학·생물 실험",
      },
      {
        title: "해양·지구과학 겨울학교",
        status: "upcoming",
        period: "2027.01.19–01.23",
        summary: "동해 지형·해양 관측 자료를 활용한 탐구",
      },
    ],
  },
  {
    id: "geoje-marine",
    name: "거제조선해양문화관",
    province: "경남",
    city: "거제",
    address: "경상남도 거제시 일운면 지세포해안로 41",
    phone: "055-639-8270",
    focus: "해양·조선",
    openDays: "화~일 운영 · 월요일 휴관",
    hours: "09:00–18:00",
    programs: [
      {
        title: "배 만드는 원리",
        status: "ongoing",
        period: "상설",
        summary: "부력·추진·선체 구조를 모형으로 이해하는 전시",
      },
      {
        title: "해양 안전·생존 체험",
        status: "upcoming",
        period: "2027.03–04",
        summary: "구명·기상·항해 기초를 배우는 봄 프로그램",
      },
    ],
  },
  {
    id: "gyeongnam-edu",
    name: "경상남도교육청 과학교육원",
    province: "경남",
    city: "진주",
    address: "경상남도 진주시 진성면 진의로 178-35",
    phone: "055-760-8101",
    focus: "과학교육",
    openDays: "교육과정 일정에 따라 운영",
    hours: "09:00–17:00 (예약제)",
    programs: [
      {
        title: "탐구실험 교사·학생 연수",
        status: "ongoing",
        period: "학기 중",
        summary: "실험 설계와 안전 교육을 중심으로 한 연수",
      },
      {
        title: "천문·기상 관측 캠프",
        status: "upcoming",
        period: "2027.01.26–01.30",
        summary: "야간 관측과 기상 데이터 분석 체험",
      },
    ],
  },
  {
    id: "busan-nsm",
    name: "국립부산과학관",
    province: "부산",
    city: "부산",
    address: "부산광역시 기장군 기장읍 동부산관광6로 59",
    phone: "051-750-2300",
    focus: "종합 과학·해양",
    openDays: "화~일 운영 · 월요일 휴관",
    hours: "09:30–17:30",
    programs: [
      {
        title: "바다와 에너지",
        status: "ongoing",
        period: "2026.10–2027.03",
        summary: "해양·에너지·기후를 잇는 특별 전시",
      },
      {
        title: "가족 과학 나이트",
        status: "upcoming",
        period: "2026.12.26·2027.01.09",
        summary: "야간 개장과 함께하는 실험·토크 프로그램",
      },
    ],
  },
  {
    id: "daegu-nsm",
    name: "국립대구과학관",
    province: "대구",
    city: "대구",
    address: "대구광역시 달성군 유가읍 테크노대로6길 20",
    phone: "053-670-6114",
    focus: "종합 과학",
    openDays: "화~일 운영 · 월요일 휴관",
    hours: "09:30–17:30",
    programs: [
      {
        title: "미래모빌리티 체험전",
        status: "ongoing",
        period: "2026.09–2027.02",
        summary: "전기차·드론·자율주행 원리를 만져 보는 전시",
      },
      {
        title: "청소년 발명 아이디어 랩",
        status: "upcoming",
        period: "2027.02.14–02.22",
        summary: "문제 발굴부터 시제품까지 이어지는 방학 랩",
      },
    ],
  },
  {
    id: "jeju-edu",
    name: "제주도교육청 과학교육원",
    province: "제주",
    city: "제주",
    address: "제주특별자치도 제주시 연북로 311",
    phone: "064-710-3100",
    focus: "과학교육·천문",
    openDays: "교육과정 일정에 따라 운영",
    hours: "09:00–17:00 (예약제)",
    programs: [
      {
        title: "제주 지질·천문 교실",
        status: "ongoing",
        period: "학기 중",
        summary: "화산지형과 별자리를 잇는 현장 연계 수업",
      },
      {
        title: "겨울 밤하늘 관측회",
        status: "upcoming",
        period: "2026.12.18–2027.01.16",
        summary: "맑은 날 야간 망원경 관측 프로그램",
      },
    ],
  },
  {
    id: "jeju-natural",
    name: "제주도립자연사박물관",
    province: "제주",
    city: "제주",
    address: "제주특별자치도 제주시 일도2동 1025",
    phone: "064-710-7700",
    focus: "자연사·지질",
    openDays: "화~일 운영 · 월요일 휴관",
    hours: "09:00–18:00 (입장 마감 17:30)",
    programs: [
      {
        title: "화산섬의 자연사",
        status: "ongoing",
        period: "상설",
        summary: "제주 지질·생물·해양 표본으로 보는 섬의 역사",
      },
      {
        title: "용암동굴 이야기 특별전",
        status: "upcoming",
        period: "2027.03–06",
        summary: "동굴 생성과 생태를 모형·영상으로 소개",
      },
    ],
  },
];

export function mapSearchUrl(museum: Museum): string {
  return `https://map.kakao.com/?q=${encodeURIComponent(museum.address)}`;
}
