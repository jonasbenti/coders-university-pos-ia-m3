import { DatabaseSync } from "node:sqlite"
import { cosineSimilarity } from "./utils/cosineSimilarity.ts";
import { hybridScore } from "./utils/hybridScore.ts";
import { keywordScore } from "./utils/keywordScore.ts";

export class VectorRepository {
  private db: DatabaseSync;

  constructor(db = "vector_db.db") {
    this.db = new DatabaseSync(db);
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS documents (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        source TEXT NOT NULL,
        chunk TEXT NOT NULL,
        embeddings TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `)
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS ingested_sources (
        source TEXT PRIMARY KEY,
        content_hash TEXT NOT NULL,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `)
    this.db.exec("CREATE INDEX IF NOT EXISTS idx_documents_source ON documents(source)")
  }

  insert(source: string, chunk: string, embeddings: number[]) {
    this.db.prepare(
      `INSERT INTO documents (source, chunk, embeddings)
      VALUES (?, ?, ?)`
    ).run(source, chunk, JSON.stringify(embeddings))
  }

  hasUnchangedSource(source: string, contentHash: string): boolean {
    const stored = this.db
      .prepare("SELECT content_hash FROM ingested_sources WHERE source = ?")
      .get(source) as { content_hash: string } | undefined

    return stored?.content_hash === contentHash
  }

  replaceSource(
    source: string,
    contentHash: string,
    chunks: { chunk: string; embeddings: number[] }[]
  ) {
    const deleteDocuments = this.db.prepare("DELETE FROM documents WHERE source = ?")
    const insertDocument = this.db.prepare(
      "INSERT INTO documents (source, chunk, embeddings) VALUES (?, ?, ?)"
    )
    const updateSource = this.db.prepare(`
      INSERT INTO ingested_sources (source, content_hash)
      VALUES (?, ?)
      ON CONFLICT(source) DO UPDATE SET
        content_hash = excluded.content_hash,
        updated_at = CURRENT_TIMESTAMP
    `)

    this.db.exec("BEGIN")
    try {
      deleteDocuments.run(source)
      for (const item of chunks) {
        insertDocument.run(source, item.chunk, JSON.stringify(item.embeddings))
      }
      updateSource.run(source, contentHash)
      this.db.exec("COMMIT")
    } catch (error) {
      this.db.exec("ROLLBACK")
      throw error
    }
  }

  search(
    input: string,
    inputEmbeddings: number[], 
    topK = 5,
    minScore = 0.5
  ) {
    const documents = this.db
      .prepare("SELECT source, chunk, embeddings FROM documents")
      .all() as { source: string, chunk: string, embeddings: string }[]

    return documents
      .map(document => ({
        source: document.source,
        chunk: document.chunk,
        score: hybridScore(
          cosineSimilarity(inputEmbeddings, JSON.parse(document.embeddings)),
          keywordScore(input, document.chunk),
       ),
      }))
      .filter(document => document.score >= minScore)
      .sort((d1, d2) => d2.score - d1.score)
      .slice(0, topK)
  }
}
