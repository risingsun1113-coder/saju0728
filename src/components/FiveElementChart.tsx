import type { FiveElement } from "@/lib/saju";
import { FIVE_ELEMENTS } from "@/lib/saju";

interface FiveElementChartProps {
  counts: Record<FiveElement, number>;
}

const ELEMENT_LABEL: Record<FiveElement, { ko: string; hanja: string }> = {
  목: { ko: "목", hanja: "木" },
  화: { ko: "화", hanja: "火" },
  토: { ko: "토", hanja: "土" },
  금: { ko: "금", hanja: "金" },
  수: { ko: "수", hanja: "水" },
};

// Traditional 오행 colors; light/dark pairs kept distinct enough for the
// direct labels shown on every bar to carry identity (color is reinforcement).
const ELEMENT_BAR_CLASS: Record<FiveElement, string> = {
  목: "bg-[#2f9e56] dark:bg-[#3ecb6e]",
  화: "bg-[#e2432f] dark:bg-[#ef6b58]",
  토: "bg-[#b8860b] dark:bg-[#d9a125]",
  금: "bg-[#a3860f] dark:bg-[#e0c04a]",
  수: "bg-[#2a5db0] dark:bg-[#5b8de0]",
};

export function FiveElementChart({ counts }: FiveElementChartProps) {
  const total = FIVE_ELEMENTS.reduce((sum, el) => sum + counts[el], 0) || 1;

  return (
    <div className="flex flex-col gap-2.5">
      {FIVE_ELEMENTS.map((el) => {
        const count = counts[el];
        const widthPct = (count / total) * 100;
        return (
          <div key={el} className="flex items-center gap-3">
            <div className="w-14 shrink-0 text-sm text-neutral-600 dark:text-neutral-400">
              {ELEMENT_LABEL[el].ko}
              <span className="ml-1 text-neutral-400 dark:text-neutral-500">
                {ELEMENT_LABEL[el].hanja}
              </span>
            </div>
            <div className="relative h-3.5 flex-1 overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800">
              <div
                className={`h-full rounded-full ${ELEMENT_BAR_CLASS[el]}`}
                style={{ width: `${widthPct}%` }}
              />
            </div>
            <div className="w-6 shrink-0 text-right text-sm tabular-nums text-neutral-600 dark:text-neutral-400">
              {count}
            </div>
          </div>
        );
      })}
    </div>
  );
}
