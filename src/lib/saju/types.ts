export type CalendarType = "solar" | "lunar";

export type FiveElement = "목" | "화" | "토" | "금" | "수";

export interface SajuInput {
  year: number;
  month: number; // 1-12
  day: number; // 1-31
  hour: number; // 0-23
  minute: number; // 0-59
  calendarType: CalendarType;
  isLeapMonth?: boolean; // lunar 입력일 때만 의미 있음
  /** 출생지 경도 (동경 기준, 예: 서울 126.9780). 지정하지 않으면 진태양시 보정을 적용하지 않음 */
  longitude?: number;
  /** 자시(23:00~00:59) 처리 방식. 1: 야자시를 다음날로 처리, 2(기본값): 당일로 처리 */
  sect?: 1 | 2;
  /** true면 hour/minute을 무시하고 시주(時柱) 없이 계산 */
  timeUnknown?: boolean;
}

export interface Pillar {
  /** 간지 한자 표기, 예: "庚午" */
  ganZhi: string;
  gan: string;
  zhi: string;
  ganKo: string;
  zhiKo: string;
  ganElement: FiveElement;
  zhiElement: FiveElement;
}

export interface SajuResult {
  year: Pillar;
  month: Pillar;
  day: Pillar;
  /** 출생 시간을 모를 경우 undefined (시주는 신뢰할 수 없으므로 계산하지 않음) */
  hour: Pillar | undefined;
  /** 사주 8글자(시간 모르면 6글자) 기준 오행 분포 */
  fiveElementCounts: Record<FiveElement, number>;
  /** 일간(日干) - 사주에서 본인을 상징하는 글자 */
  dayMaster: {
    gan: string;
    ganKo: string;
    element: FiveElement;
  };
  /** 실제 계산에 사용된 양력 날짜/시각 (진태양시 보정 반영 후) */
  resolvedSolar: {
    year: number;
    month: number;
    day: number;
    hour: number;
    minute: number;
  };
  trueSolarTimeApplied: boolean;
  /** 진태양시 보정으로 이동한 분(分) 단위 오프셋 */
  correctionMinutes: number;
}
