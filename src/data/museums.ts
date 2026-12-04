export type MuseumRegion =
  | "서울·인천·경기"
  | "강원"
  | "충청·대전·세종"
  | "전라·광주"
  | "경상·부산·대구·울산"
  | "제주";

export type Museum = {
  id: string;
  name: string;
  region: MuseumRegion;
  city: string;
  address: string;
  phone?: string;
  focus: string;
  website?: string;
};

export const MUSEUM_REGIONS: MuseumRegion[] = [
  "서울·인천·경기",
  "강원",
  "충청·대전·세종",
  "전라·광주",
  "경상·부산·대구·울산",
  "제주",
];

/** 전국 주요 과학·자연사·우주 관련 박물관·과학관 (관람 전 홈페이지에서 운영 시간을 확인해 주세요) */
export const museums: Museum[] = [
  {
    id: "nsm-daejeon",
    name: "국립중앙과학관",
    region: "충청·대전·세종",
    city: "대전",
    address: "대전광역시 유성구 대덕대로 481",
    phone: "042-601-7979",
    focus: "종합 과학·자연사",
    website: "https://www.science.go.kr",
  },
  {
    id: "gwacheon",
    name: "국립과천과학관",
    region: "서울·인천·경기",
    city: "과천",
    address: "경기도 과천시 상하벌로 110",
    phone: "02-3677-1500",
    focus: "종합 과학·천체",
    website: "https://www.sciencecenter.go.kr",
  },
  {
    id: "children-seoul",
    name: "국립어린이과학관",
    region: "서울·인천·경기",
    city: "서울",
    address: "서울특별시 종로구 창경궁로 215",
    phone: "02-3668-3350",
    focus: "어린이 체험 과학",
    website: "https://www.sciencecenter.go.kr/csc/",
  },
  {
    id: "seodaemun-natural",
    name: "서대문자연사박물관",
    region: "서울·인천·경기",
    city: "서울",
    address: "서울특별시 서대문구 연희로32길 51",
    phone: "02-330-8899",
    focus: "자연사·생태",
    website: "https://namu.sdm.go.kr",
  },
  {
    id: "nfm",
    name: "국립민속박물관",
    region: "서울·인천·경기",
    city: "서울",
    address: "서울특별시 종로구 삼청로 37",
    phone: "02-3704-3114",
    focus: "생활·문화 (과학 생활사 연계)",
    website: "https://www.nfm.go.kr",
  },
  {
    id: "agriculture",
    name: "농업박물관",
    region: "서울·인천·경기",
    city: "서울",
    address: "서울특별시 중구 새문안로 16",
    phone: "02-2080-5727",
    focus: "농업·생명",
    website: "http://www.agrimuseum.or.kr",
  },
  {
    id: "ganghwa-eunam",
    name: "강화은암자연사박물관",
    region: "서울·인천·경기",
    city: "강화",
    address: "인천광역시 강화군 송해면 장정양오길 437",
    phone: "032-934-8872",
    focus: "자연사",
  },
  {
    id: "gyeonggi-edu",
    name: "경기도교육청미래과학교육원",
    region: "서울·인천·경기",
    city: "수원",
    address: "경기도 수원시 장안구 수일로 135",
    phone: "031-250-1770",
    focus: "과학교육·체험",
  },
  {
    id: "yanggu-astro",
    name: "국토정중앙천문대",
    region: "강원",
    city: "양구",
    address: "강원특별자치도 양구군 남면 국토정중앙로 127",
    phone: "033-480-2586",
    focus: "천문",
  },
  {
    id: "daejeon-expo",
    name: "대전과학체험관",
    region: "충청·대전·세종",
    city: "대전",
    address: "대전광역시 유성구 대덕대로 507-50",
    phone: "042-865-6300",
    focus: "체험 과학",
  },
  {
    id: "daejeon-astro",
    name: "대전시민천문대",
    region: "충청·대전·세종",
    city: "대전",
    address: "대전광역시 유성구 과학로 213-48",
    phone: "042-863-8763",
    focus: "천문",
  },
  {
    id: "byeolsae",
    name: "별새꽃돌과학관",
    region: "충청·대전·세종",
    city: "제천",
    address: "충청북도 제천시 봉양읍 옥전4길 45",
    phone: "043-653-6534",
    focus: "자연·생태",
  },
  {
    id: "gwangju-nsm",
    name: "국립광주과학관",
    region: "전라·광주",
    city: "광주",
    address: "광주광역시 북구 첨단과기로 235",
    phone: "062-960-6210",
    focus: "종합 과학",
    website: "https://www.sciencecenter.or.kr",
  },
  {
    id: "naro",
    name: "나로우주센터 우주과학관",
    region: "전라·광주",
    city: "고흥",
    address: "전라남도 고흥군 봉래면 하반로 490",
    phone: "061-830-8700",
    focus: "우주·로켓",
  },
  {
    id: "agriculture-science",
    name: "농촌진흥청 농업과학관",
    region: "전라·광주",
    city: "전주",
    address: "전북특별자치도 전주시 완산구 농생명로 300",
    phone: "063-238-1753",
    focus: "농업·생명과학",
  },
  {
    id: "busan-nsm",
    name: "국립부산과학관",
    region: "경상·부산·대구·울산",
    city: "부산",
    address: "부산광역시 기장군 기장읍 동부산관광6로 59",
    phone: "051-750-2300",
    focus: "종합 과학·해양",
  },
  {
    id: "daegu-nsm",
    name: "국립대구과학관",
    region: "경상·부산·대구·울산",
    city: "대구",
    address: "대구광역시 달성군 유가읍 테크노대로6길 20",
    phone: "053-670-6114",
    focus: "종합 과학",
  },
  {
    id: "gumi",
    name: "구미과학관",
    region: "경상·부산·대구·울산",
    city: "구미",
    address: "경상북도 구미시 3공단1로 219-1",
    phone: "054-476-6508",
    focus: "종합 과학",
  },
  {
    id: "geoje-marine",
    name: "거제조선해양문화관",
    region: "경상·부산·대구·울산",
    city: "거제",
    address: "경상남도 거제시 일운면 지세포해안로 41",
    phone: "055-639-8270",
    focus: "해양·조선",
  },
  {
    id: "gyeongbuk-edu",
    name: "경상북도교육청과학원",
    region: "경상·부산·대구·울산",
    city: "포항",
    address: "경상북도 포항시 북구 우미길 93",
    phone: "054-230-5599",
    focus: "과학교육",
  },
  {
    id: "gyeongnam-edu",
    name: "경상남도교육청 과학교육원",
    region: "경상·부산·대구·울산",
    city: "진주",
    address: "경상남도 진주시 진성면 진의로 178-35",
    phone: "055-760-8101",
    focus: "과학교육",
  },
  {
    id: "jeju-edu",
    name: "제주도교육청 과학교육원",
    region: "제주",
    city: "제주",
    address: "제주특별자치도 제주시 연북로 311",
    phone: "064-710-3100",
    focus: "과학교육·천문",
  },
  {
    id: "jeju-natural",
    name: "제주도립자연사박물관",
    region: "제주",
    city: "제주",
    address: "제주특별자치도 제주시 일도2동 1025",
    phone: "064-710-7700",
    focus: "자연사·지질",
  },
];

export function mapSearchUrl(museum: Museum): string {
  return `https://map.kakao.com/?q=${encodeURIComponent(museum.address)}`;
}
