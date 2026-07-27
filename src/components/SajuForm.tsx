"use client";

import { useState } from "react";
import { CITY_LONGITUDES } from "@/lib/saju";
import type { CalendarType, SajuInput } from "@/lib/saju";

export type Gender = "male" | "female" | "unknown";

export interface SajuFormValues {
  name: string;
  gender: Gender;
  input: SajuInput;
}

interface SajuFormProps {
  onSubmit: (values: SajuFormValues) => void;
  submitting?: boolean;
}

const CUSTOM_LOCATION = "__custom__";
const NO_CORRECTION = "__none__";

export function SajuForm({ onSubmit, submitting }: SajuFormProps) {
  const [name, setName] = useState("");
  const [gender, setGender] = useState<Gender>("unknown");
  const [calendarType, setCalendarType] = useState<CalendarType>("solar");
  const [isLeapMonth, setIsLeapMonth] = useState(false);
  const [year, setYear] = useState(2000);
  const [month, setMonth] = useState(1);
  const [day, setDay] = useState(1);
  const [timeUnknown, setTimeUnknown] = useState(false);
  const [hour, setHour] = useState(12);
  const [minute, setMinute] = useState(0);
  const [locationKey, setLocationKey] = useState<string>(
    CITY_LONGITUDES[0].name,
  );
  const [customLongitude, setCustomLongitude] = useState(127.0);

  const longitude =
    locationKey === NO_CORRECTION
      ? undefined
      : locationKey === CUSTOM_LOCATION
        ? customLongitude
        : CITY_LONGITUDES.find((c) => c.name === locationKey)?.longitude;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit({
      name,
      gender,
      input: {
        year,
        month,
        day,
        hour,
        minute,
        calendarType,
        isLeapMonth: calendarType === "lunar" ? isLeapMonth : undefined,
        timeUnknown,
        longitude,
      },
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="grid grid-cols-2 gap-4">
        <label className="flex flex-col gap-1 text-sm">
          <span className="text-neutral-600 dark:text-neutral-400">
            이름 (선택)
          </span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="홍길동"
            className="rounded-md border border-neutral-300 bg-transparent px-3 py-2 dark:border-neutral-700"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          <span className="text-neutral-600 dark:text-neutral-400">성별</span>
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value as Gender)}
            className="rounded-md border border-neutral-300 bg-transparent px-3 py-2 dark:border-neutral-700"
          >
            <option value="unknown">선택 안 함</option>
            <option value="male">남성</option>
            <option value="female">여성</option>
          </select>
        </label>
      </div>

      <fieldset className="flex flex-col gap-2">
        <legend className="text-sm text-neutral-600 dark:text-neutral-400">
          달력 종류
        </legend>
        <div className="flex gap-4 text-sm">
          <label className="flex items-center gap-1.5">
            <input
              type="radio"
              checked={calendarType === "solar"}
              onChange={() => setCalendarType("solar")}
            />
            양력
          </label>
          <label className="flex items-center gap-1.5">
            <input
              type="radio"
              checked={calendarType === "lunar"}
              onChange={() => setCalendarType("lunar")}
            />
            음력
          </label>
          {calendarType === "lunar" && (
            <label className="flex items-center gap-1.5">
              <input
                type="checkbox"
                checked={isLeapMonth}
                onChange={(e) => setIsLeapMonth(e.target.checked)}
              />
              윤달
            </label>
          )}
        </div>
      </fieldset>

      <div className="grid grid-cols-3 gap-4">
        <label className="flex flex-col gap-1 text-sm">
          <span className="text-neutral-600 dark:text-neutral-400">
            생년
          </span>
          <input
            type="number"
            required
            min={1900}
            max={2100}
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            className="rounded-md border border-neutral-300 bg-transparent px-3 py-2 dark:border-neutral-700"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="text-neutral-600 dark:text-neutral-400">
            생월
          </span>
          <input
            type="number"
            required
            min={1}
            max={12}
            value={month}
            onChange={(e) => setMonth(Number(e.target.value))}
            className="rounded-md border border-neutral-300 bg-transparent px-3 py-2 dark:border-neutral-700"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="text-neutral-600 dark:text-neutral-400">
            생일
          </span>
          <input
            type="number"
            required
            min={1}
            max={31}
            value={day}
            onChange={(e) => setDay(Number(e.target.value))}
            className="rounded-md border border-neutral-300 bg-transparent px-3 py-2 dark:border-neutral-700"
          />
        </label>
      </div>

      <fieldset className="flex flex-col gap-2">
        <legend className="text-sm text-neutral-600 dark:text-neutral-400">
          태어난 시간
        </legend>
        <label className="flex items-center gap-1.5 text-sm">
          <input
            type="checkbox"
            checked={timeUnknown}
            onChange={(e) => setTimeUnknown(e.target.checked)}
          />
          태어난 시간을 몰라요 (시주 제외하고 계산)
        </label>
        {!timeUnknown && (
          <div className="grid grid-cols-2 gap-4">
            <label className="flex flex-col gap-1 text-sm">
              <span className="text-neutral-600 dark:text-neutral-400">
                시
              </span>
              <input
                type="number"
                min={0}
                max={23}
                value={hour}
                onChange={(e) => setHour(Number(e.target.value))}
                className="rounded-md border border-neutral-300 bg-transparent px-3 py-2 dark:border-neutral-700"
              />
            </label>
            <label className="flex flex-col gap-1 text-sm">
              <span className="text-neutral-600 dark:text-neutral-400">
                분
              </span>
              <input
                type="number"
                min={0}
                max={59}
                value={minute}
                onChange={(e) => setMinute(Number(e.target.value))}
                className="rounded-md border border-neutral-300 bg-transparent px-3 py-2 dark:border-neutral-700"
              />
            </label>
          </div>
        )}
      </fieldset>

      <label className="flex flex-col gap-1 text-sm">
        <span className="text-neutral-600 dark:text-neutral-400">
          출생지 (진태양시 보정용)
        </span>
        <select
          value={locationKey}
          onChange={(e) => setLocationKey(e.target.value)}
          className="rounded-md border border-neutral-300 bg-transparent px-3 py-2 dark:border-neutral-700"
        >
          {CITY_LONGITUDES.map((c) => (
            <option key={c.name} value={c.name}>
              {c.name}
            </option>
          ))}
          <option value={CUSTOM_LOCATION}>직접 입력 (경도)</option>
          <option value={NO_CORRECTION}>보정 안 함</option>
        </select>
        {locationKey === CUSTOM_LOCATION && (
          <input
            type="number"
            step="0.0001"
            value={customLongitude}
            onChange={(e) => setCustomLongitude(Number(e.target.value))}
            placeholder="경도 (예: 127.0286)"
            className="mt-2 rounded-md border border-neutral-300 bg-transparent px-3 py-2 dark:border-neutral-700"
          />
        )}
      </label>

      <button
        type="submit"
        disabled={submitting}
        className="rounded-md bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white disabled:opacity-50 dark:bg-neutral-100 dark:text-neutral-900"
      >
        {submitting ? "계산 중..." : "사주 계산하기"}
      </button>
    </form>
  );
}
