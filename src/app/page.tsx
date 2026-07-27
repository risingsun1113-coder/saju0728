"use client";

import { useState } from "react";
import { calculateSaju } from "@/lib/saju";
import type { SajuResult } from "@/lib/saju";
import { SajuForm } from "@/components/SajuForm";
import type { Gender, SajuFormValues } from "@/components/SajuForm";
import { SajuResultView } from "@/components/SajuResultView";
import { InterpretationPanel } from "@/components/InterpretationPanel";

type InterpretationStatus = "idle" | "loading" | "error" | "done";

export default function Home() {
  const [result, setResult] = useState<SajuResult | null>(null);
  const [interpretationStatus, setInterpretationStatus] =
    useState<InterpretationStatus>("idle");
  const [interpretation, setInterpretation] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");

  async function handleSubmit(values: SajuFormValues) {
    const computed = calculateSaju(values.input);
    setResult(computed);
    await fetchInterpretation(computed, values.name, values.gender);
  }

  async function fetchInterpretation(
    sajuResult: SajuResult,
    name: string,
    gender: Gender,
  ) {
    setInterpretationStatus("loading");
    setErrorMessage("");
    try {
      const res = await fetch("/api/interpret", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, gender, result: sajuResult }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error ?? "해석 생성에 실패했습니다.");
      }
      setInterpretation(data.interpretation);
      setInterpretationStatus("done");
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "해석 생성에 실패했습니다.",
      );
      setInterpretationStatus("error");
    }
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <main className="mx-auto flex w-full max-w-2xl flex-col gap-10 px-6 py-16">
        <header className="flex flex-col gap-2">
          <h1 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-50">
            사주팔자 계산기
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            생년월일시를 입력하면 사주팔자와 오행 분포, AI 해석을 확인할 수
            있어요.
          </p>
        </header>

        <section className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-950">
          <SajuForm
            onSubmit={handleSubmit}
            submitting={interpretationStatus === "loading"}
          />
        </section>

        {result && (
          <section className="flex flex-col gap-6 rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-950">
            <SajuResultView result={result} />
          </section>
        )}

        <InterpretationPanel
          status={interpretationStatus}
          interpretation={interpretation}
          errorMessage={errorMessage}
        />
      </main>
    </div>
  );
}
