import { Lunar, Solar } from "lunar-typescript";
import {
  FIVE_ELEMENTS,
  GAN_ELEMENT,
  GAN_KO,
  KST_STANDARD_MERIDIAN,
  ZHI_ELEMENT,
  ZHI_KO,
} from "./constants";
import type { FiveElement, Pillar, SajuInput, SajuResult } from "./types";

function toPillar(ganZhi: string): Pillar {
  const gan = ganZhi[0];
  const zhi = ganZhi[1];
  return {
    ganZhi,
    gan,
    zhi,
    ganKo: GAN_KO[gan],
    zhiKo: ZHI_KO[zhi],
    ganElement: GAN_ELEMENT[gan],
    zhiElement: ZHI_ELEMENT[zhi],
  };
}

/** 입력받은 생년월일시(양력/음력)를 진태양시 보정 없이 순수 양력 Date 컴포넌트로 변환 */
function resolveBaseSolar(input: SajuInput): {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
} {
  if (input.calendarType === "solar") {
    return {
      year: input.year,
      month: input.month,
      day: input.day,
      hour: input.hour,
      minute: input.minute,
    };
  }

  const lunarMonth = input.isLeapMonth ? -input.month : input.month;
  const lunar = Lunar.fromYmdHms(
    input.year,
    lunarMonth,
    input.day,
    input.hour,
    input.minute,
    0,
  );
  const solar = lunar.getSolar();
  return {
    year: solar.getYear(),
    month: solar.getMonth(),
    day: solar.getDay(),
    hour: solar.getHour(),
    minute: solar.getMinute(),
  };
}

/** 경도 기반 진태양시 보정: 표준 자오선(135도)과의 차이만큼 분 단위로 시각을 이동 */
function applyTrueSolarTime(
  base: { year: number; month: number; day: number; hour: number; minute: number },
  longitude: number | undefined,
): {
  resolved: { year: number; month: number; day: number; hour: number; minute: number };
  correctionMinutes: number;
  applied: boolean;
} {
  if (longitude === undefined) {
    return { resolved: base, correctionMinutes: 0, applied: false };
  }

  const correctionMinutes = Math.round((longitude - KST_STANDARD_MERIDIAN) * 4);
  if (correctionMinutes === 0) {
    return { resolved: base, correctionMinutes: 0, applied: true };
  }

  const date = new Date(base.year, base.month - 1, base.day, base.hour, base.minute);
  date.setMinutes(date.getMinutes() + correctionMinutes);

  return {
    resolved: {
      year: date.getFullYear(),
      month: date.getMonth() + 1,
      day: date.getDate(),
      hour: date.getHours(),
      minute: date.getMinutes(),
    },
    correctionMinutes,
    applied: true,
  };
}

export function calculateSaju(input: SajuInput): SajuResult {
  const base = resolveBaseSolar(
    input.timeUnknown ? { ...input, hour: 12, minute: 0 } : input,
  );
  const { resolved, correctionMinutes, applied } = applyTrueSolarTime(
    base,
    input.longitude,
  );

  const solar = Solar.fromYmdHms(
    resolved.year,
    resolved.month,
    resolved.day,
    resolved.hour,
    resolved.minute,
    0,
  );
  const lunar = solar.getLunar();
  const eightChar = lunar.getEightChar();
  eightChar.setSect(input.sect ?? 2);

  const year = toPillar(eightChar.getYear());
  const month = toPillar(eightChar.getMonth());
  const day = toPillar(eightChar.getDay());
  const hour = input.timeUnknown ? undefined : toPillar(eightChar.getTime());

  const fiveElementCounts = FIVE_ELEMENTS.reduce(
    (acc, el) => {
      acc[el] = 0;
      return acc;
    },
    {} as Record<FiveElement, number>,
  );
  const pillarsForCount = [year, month, day, hour].filter(
    (p): p is Pillar => p !== undefined,
  );
  for (const pillar of pillarsForCount) {
    fiveElementCounts[pillar.ganElement] += 1;
    fiveElementCounts[pillar.zhiElement] += 1;
  }

  return {
    year,
    month,
    day,
    hour,
    fiveElementCounts,
    dayMaster: {
      gan: day.gan,
      ganKo: day.ganKo,
      element: day.ganElement,
    },
    resolvedSolar: resolved,
    trueSolarTimeApplied: applied,
    correctionMinutes,
  };
}
