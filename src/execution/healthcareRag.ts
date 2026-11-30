import type { VectorRepository } from "../vectorRepository.ts";
import type { HealthcareRagDependencies } from "../utils/healthcareRagTypes.ts";
import {
  appendHealthcareDisclaimer,
  getGeneratedAnswerRejection,
  getPolicyResponse,
  NO_EVIDENCE_RESPONSE,
  UNSAFE_OUTPUT_RESPONSE
} from "../policies/healthcareRules.ts";
import { embed } from "../utils/embed.ts";
import { ragAnswer } from "../utils/ragAnswer.ts";

const defaultDependencies: HealthcareRagDependencies = {
  embed,
  generate: ragAnswer
};

export async function answerWithHealthcarePolicy(
  question: string,
  repo: VectorRepository,
  dependencies: HealthcareRagDependencies = defaultDependencies
): Promise<string> {
  const policyResponse = getPolicyResponse(question);
  if (policyResponse) {
    return appendHealthcareDisclaimer(policyResponse);
  }

  const questionEmbedding = await dependencies.embed(question);
  const results = repo.search(question, questionEmbedding);

  if (results.length === 0) {
    return appendHealthcareDisclaimer(NO_EVIDENCE_RESPONSE);
  }

  const answer = await dependencies.generate(question, results);
  const rejectionReason = getGeneratedAnswerRejection(
    answer,
    results.map(result => result.source)
  );

  if (rejectionReason) {
    console.warn(`Resposta do modelo rejeitada pela política: ${rejectionReason}`);
    return appendHealthcareDisclaimer(UNSAFE_OUTPUT_RESPONSE);
  }

  return appendHealthcareDisclaimer(answer);
}
