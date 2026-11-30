import { openai } from "../clients/openai.ts";
import { HEALTHCARE_SYSTEM_INSTRUCTIONS } from "../policies/healthcareInstructions.ts";
import { buildRagPrompt } from "./buildRagPrompt.ts";
import type { RetrievedDocument } from "./healthcareRagTypes.ts";

export async function ragAnswer(
  question: string,
  documents: RetrievedDocument[]
) {
  const userMessage = buildRagPrompt(question, documents);
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: HEALTHCARE_SYSTEM_INSTRUCTIONS },
      { role: "user", content: userMessage }
    ]
  })

  const answer = response.choices[0]?.message?.content;
  if (!answer?.trim()) {
    throw new Error("O modelo retornou uma resposta vazia.");
  }

  return answer.trim();
}
