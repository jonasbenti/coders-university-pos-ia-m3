export type RetrievedDocument = {
  source: string;
  chunk: string;
  score: number;
};

export type HealthcareRagDependencies = {
  embed: (input: string) => Promise<number[]>;
  generate: (question: string, documents: RetrievedDocument[]) => Promise<string>;
};
