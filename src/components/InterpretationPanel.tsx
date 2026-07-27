interface InterpretationPanelProps {
  status: "idle" | "loading" | "error" | "done";
  interpretation?: string;
  errorMessage?: string;
}

export function InterpretationPanel({
  status,
  interpretation,
  errorMessage,
}: InterpretationPanelProps) {
  if (status === "idle") return null;

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
      <h3 className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
        AI 사주 해석
      </h3>

      {status === "loading" && (
        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          해석을 생성하는 중입니다...
        </p>
      )}

      {status === "error" && (
        <p className="text-sm text-red-600 dark:text-red-400">
          {errorMessage ?? "해석 생성 중 오류가 발생했습니다."}
        </p>
      )}

      {status === "done" && interpretation && (
        <div className="flex flex-col gap-3 text-sm leading-relaxed whitespace-pre-line text-neutral-700 dark:text-neutral-300">
          {interpretation}
        </div>
      )}

      <p className="mt-2 text-xs text-neutral-400 dark:text-neutral-500">
        이 서비스는 전통 명리학 이론에 기반한 엔터테인먼트 목적의 콘텐츠이며,
        과학적으로 검증된 사실이 아닙니다. 중요한 결정은 전문가와 상의하세요.
      </p>
    </div>
  );
}
