import type { FiveElement } from "./types";

/** 십간(十干) 한자 -> 한글 */
export const GAN_KO: Record<string, string> = {
  甲: "갑",
  乙: "을",
  丙: "병",
  丁: "정",
  戊: "무",
  己: "기",
  庚: "경",
  辛: "신",
  壬: "임",
  癸: "계",
};

/** 십이지(十二支) 한자 -> 한글 */
export const ZHI_KO: Record<string, string> = {
  子: "자",
  丑: "축",
  寅: "인",
  卯: "묘",
  辰: "진",
  巳: "사",
  午: "오",
  未: "미",
  申: "신",
  酉: "유",
  戌: "술",
  亥: "해",
};

/** 십간의 오행 */
export const GAN_ELEMENT: Record<string, FiveElement> = {
  甲: "목",
  乙: "목",
  丙: "화",
  丁: "화",
  戊: "토",
  己: "토",
  庚: "금",
  辛: "금",
  壬: "수",
  癸: "수",
};

/** 십이지의 오행 */
export const ZHI_ELEMENT: Record<string, FiveElement> = {
  子: "수",
  丑: "토",
  寅: "목",
  卯: "목",
  辰: "토",
  巳: "화",
  午: "화",
  未: "토",
  申: "금",
  酉: "금",
  戌: "토",
  亥: "수",
};

export const FIVE_ELEMENTS: FiveElement[] = ["목", "화", "토", "금", "수"];

/** 진태양시 보정을 위한 표준 자오선 (한국표준시 기준 동경 135도) */
export const KST_STANDARD_MERIDIAN = 135;

/** 자주 쓰이는 출생지(도시) 경도 목록 - 필요 시 확장 가능 */
export const CITY_LONGITUDES: { name: string; longitude: number }[] = [
  { name: "서울", longitude: 126.978 },
  { name: "인천", longitude: 126.7052 },
  { name: "수원", longitude: 127.0286 },
  { name: "춘천", longitude: 127.7298 },
  { name: "대전", longitude: 127.3845 },
  { name: "청주", longitude: 127.4890 },
  { name: "전주", longitude: 127.1480 },
  { name: "광주", longitude: 126.8526 },
  { name: "목포", longitude: 126.3922 },
  { name: "대구", longitude: 128.6014 },
  { name: "부산", longitude: 129.0756 },
  { name: "울산", longitude: 129.3114 },
  { name: "창원", longitude: 128.6811 },
  { name: "포항", longitude: 129.3435 },
  { name: "제주", longitude: 126.5312 },
  { name: "강릉", longitude: 128.8761 },
];
