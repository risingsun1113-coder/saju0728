import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import type { FiveElement, Pillar, SajuResult } from "@/lib/saju";

export const runtime = "nodejs";

interface InterpretRequestBody {
  name?: string;
  gender?: "male" | "female" | "unknown";
  result: SajuResult;
}

const GEMINI_MODEL = "gemini-flash-latest";

const client = new GoogleGenAI({});

const SYSTEM_PROMPT = `당신은 사주명리학(四柱命理學)에 정통한 해석가입니다.
사용자가 제공하는 사주팔자(년주/월주/일주/시주)와 오행 분포, 일간을 바탕으로
성격, 강점과 약점, 삶의 전반적인 경향을 한국어로 설명합니다.

작성 지침:
- 따뜻하고 친근한 어조를 사용하되, 지나치게 단정적이거나 불안을 조장하는 표현은 피할 것
- 200자 내외의 문단 3~4개로 구성할 것 (성격/기질, 강점, 유의할 점, 총평 순서를 권장)
- 시주 정보가 없다면 시주 관련 해석은 생략하고 나머지 정보로만 해석할 것
- 마지막에 "이 해석은 전통 명리학 이론에 기반한 참고용 콘텐츠이며 과학적 사실이 아닙니다."라는
  안내를 짧게 덧붙일 것
- 마크다운 문법(#, *, - 등)을 쓰지 말고 순수 텍스트 문단으로만 작성할 것`;

function pillarText(label: string, pillar: Pillar | undefined): string {
  if (!pillar) return `${label}: 정보 없음`;
  return `${label}: ${pillar.gan}${pillar.zhi} (${pillar.ganKo}${pillar.zhiKo}, 오행 ${pillar.ganElement}/${pillar.zhiElement})`;
}

function buildUserPrompt(body: InterpretRequestBody): string {
  const { name, gender, result } = body;
  const genderText =
    gender === "male" ? "남성" : gender === "female" ? "여성" : "미상";

  const elementSummary = (Object.entries(result.fiveElementCounts) as [
    FiveElement,
    number,
  ][])
    .map(([el, count]) => `${el} ${count}개`)
    .join(", ");

  return [
    name ? `이름: ${name}` : null,
    `성별: ${genderText}`,
    pillarText("년주", result.year),
    pillarText("월주", result.month),
    pillarText("일주", result.day),
    pillarText("시주", result.hour),
    `일간: ${result.dayMaster.gan} (${result.dayMaster.ganKo}, ${result.dayMaster.element})`,
    `오행 분포: ${elementSummary}`,
    "",
    "위 사주 정보를 바탕으로 해석을 작성해주세요.",
  ]
    .filter((line) => line !== null)
    .join("\n");
}

export async function POST(request: Request) {
  let body: InterpretRequestBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "잘못된 요청 형식입니다." },
      { status: 400 },
    );
  }

  if (!body?.result?.day?.gan) {
    return NextResponse.json(
      { error: "사주 계산 결과가 필요합니다." },
      { status: 400 },
    );
  }

  try {
    const interaction = await client.interactions.create({
      model: GEMINI_MODEL,
      system_instruction: SYSTEM_PROMPT,
      input: buildUserPrompt(body),
      generation_config: { max_output_tokens: 4096, thinking_level: "low" },
    });

    if (interaction.status !== "completed" || !interaction.output_text) {
      return NextResponse.json(
        { error: "해석을 생성할 수 없습니다. 다시 시도해주세요." },
        { status: 502 },
      );
    }

    return NextResponse.json({ interpretation: interaction.output_text });
  } catch (error) {
    console.error("Failed to generate interpretation", error);
    return NextResponse.json(
      { error: "해석 생성 중 오류가 발생했습니다." },
      { status: 500 },
    );
  }
}
