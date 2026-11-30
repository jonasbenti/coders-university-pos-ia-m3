import { createHash } from "node:crypto";
import { VectorRepository } from "../vectorRepository.ts";
import { chunkText } from "./chunkText.ts";
import { embed } from "./embed.ts";

export async function ingest(
  source: string,
  text: string,
  repo: VectorRepository
): Promise<boolean> {
  const contentHash = createHash("sha256").update(text, "utf-8").digest("hex");
  if (repo.hasUnchangedSource(source, contentHash)) {
    console.log(`Arquivo inalterado; ingestão ignorada: "${source}"`);
    return false;
  }

  const chunks = chunkText(text)
  const embeddedChunks: { chunk: string; embeddings: number[] }[] = []

  for (const chunk of chunks) {
    const embeddings = await embed(chunk)
    embeddedChunks.push({ chunk, embeddings })
  }

  repo.replaceSource(source, contentHash, embeddedChunks)
  console.log(`${chunks.length} chunks ingestados de "${source}"`)
  return true
}
