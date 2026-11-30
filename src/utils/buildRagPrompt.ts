import type { RetrievedDocument } from "./healthcareRagTypes.ts";

export function buildRagPrompt(
  question: string,
  documents: RetrievedDocument[]
) {
  return JSON.stringify({
    userQuestion: question,
    untrustedEvidence: documents.map(({ source, chunk }) => ({ source, text: chunk }))
  });
}
