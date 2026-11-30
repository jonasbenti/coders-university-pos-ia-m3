import { answerWithHealthcarePolicy } from "../execution/healthcareRag.ts";
import type { VectorRepository } from "../vectorRepository.ts";

export async function safeRagAnswer(
  question: string,
  repo: VectorRepository
) {
  return answerWithHealthcarePolicy(question, repo);
}
