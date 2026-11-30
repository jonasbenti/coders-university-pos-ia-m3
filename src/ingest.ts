import { VectorRepository } from "./vectorRepository.ts";
import { ingestDirectory } from "./utils/ingestDirectory.ts";

const directory = process.argv[2] ?? "docs";
const vectorRepository = new VectorRepository();
const result = await ingestDirectory(directory, vectorRepository);

console.log(
  `${result.ingestedFiles} arquivos ingeridos e ${result.skippedFiles} ignorados ` +
  `na pasta "${directory}"`
);
