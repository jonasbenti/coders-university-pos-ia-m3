import { readdir, readFile } from "node:fs/promises";
import { extname, relative, resolve } from "node:path";
import { VectorRepository } from "../vectorRepository.ts";
import { ingest } from "./ingest.ts";

const SUPPORTED_EXTENSIONS = new Set([".txt", ".md", ".markdown"]);

async function findSupportedFiles(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  const files: string[] = [];

  for (const entry of entries) {
    const path = resolve(directory, entry.name);

    if (entry.isDirectory()) {
      files.push(...await findSupportedFiles(path));
    } else if (entry.isFile() && SUPPORTED_EXTENSIONS.has(extname(entry.name).toLowerCase())) {
      files.push(path);
    }
  }

  return files.sort((first, second) => first.localeCompare(second));
}

export async function ingestDirectory(
  directory: string,
  repo: VectorRepository
): Promise<{ ingestedFiles: number; skippedFiles: number }> {
  const root = resolve(directory);
  const files = await findSupportedFiles(root);
  let ingestedFiles = 0;
  let skippedFiles = 0;

  for (const file of files) {
    const source = relative(process.cwd(), file);
    const text = await readFile(file, "utf-8");
    if (await ingest(source, text, repo)) {
      ingestedFiles += 1;
    } else {
      skippedFiles += 1;
    }
  }

  return { ingestedFiles, skippedFiles };
}
