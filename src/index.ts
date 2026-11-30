import { ragDebug } from "./utils/ragDebug.ts";
import { safeRagAnswer } from "./utils/safeRagAnswer.ts";
import { VectorRepository } from "./vectorRepository.ts";

const vectorRepository = new VectorRepository();
const question2 = "Nos trabalhamos fim do ano?";

await ragDebug(question2, vectorRepository);

console.log("\n\n -------------------- RAG ANSWER -------------------");
console.log(await safeRagAnswer(
    question2,
    vectorRepository,
    ["senha", "descanso", "descansos"]
));