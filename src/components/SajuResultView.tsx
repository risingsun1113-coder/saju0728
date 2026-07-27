import type { Pillar, SajuResult } from "@/lib/saju";
import { FiveElementChart } from "./FiveElementChart";

interface SajuResultViewProps {
  result: SajuResult;
}

const PILLAR_LABELS = ["년주", "월주", "일주", "시주"] as const;

function PillarColumn({
  label,
  pillar,
  isDayMaster,
}: {
  label: string;
  pillar: Pillar | undefined;
  isDayMaster?: boolean;
}) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-lg border border-neutral-200 px-3 py-4 dark:border-neutral-800">
      <span className="text-xs text-neutral-500 dark:text-neutral-400">
        {label}
      </span>
      {pillar ? (
        <>
          <span
            className={`text-2xl font-semibold ${isDayMaster ? "text-neutral-900 dark:text-neutral-50" : "text-neutral-700 dark:text-neutral-300"}`}
          >
            {pillar.gan}
            {pillar.zhi}
          </span>
          <span className="text-sm text-neutral-500 dark:text-neutral-400">
            {pillar.ganKo}
            {pillar.zhiKo}
          </span>
          <span className="text-xs text-neutral-400 dark:text-neutral-500">
            {pillar.ganElement}/{pillar.zhiElement}
          </span>
        </>
      ) : (
        <span className="text-sm text-neutral-400 dark:text-neutral-500">
          시간 모름
        </span>
      )}
    </div>
  );
}

export function SajuResultView({ result }: SajuResultViewProps) {
  const pillars = [result.year, result.month, result.day, result.hour];

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-4 gap-2 sm:gap-3">
        {pillars.map((pillar, i) => (
          <PillarColumn
            key={PILLAR_LABELS[i]}
            label={PILLAR_LABELS[i]}
            pillar={pillar}
            isDayMaster={i === 2}
          />
        ))}
      </div>

      <p className="text-sm text-neutral-600 dark:text-neutral-400">
        일간(본인을 상징하는 글자)은{" "}
        <span className="font-medium text-neutral-900 dark:text-neutral-50">
          {result.dayMaster.gan} ({result.dayMaster.ganKo}, {result.dayMaster.element})
        </span>
        입니다.
      </p>

      <div>
        <h3 className="mb-3 text-sm font-medium text-neutral-700 dark:text-neutral-300">
          오행 분포
        </h3>
        <FiveElementChart counts={result.fiveElementCounts} />
      </div>

      {result.trueSolarTimeApplied && result.correctionMinutes !== 0 && (
        <p className="text-xs text-neutral-400 dark:text-neutral-500">
          출생지 경도에 따라 진태양시 보정을 적용했습니다 (
          {result.correctionMinutes > 0 ? "+" : ""}
          {result.correctionMinutes}분).
        </p>
      )}
    </div>
  );
}
