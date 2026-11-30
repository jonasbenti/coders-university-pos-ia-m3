## Executar o `index.ts` com o `.env`

Instale as dependências e execute:

```bash
npm install
node --env-file=.env.local src/index.ts
```

O arquivo `.env` deve estar na raiz do projeto, no mesmo nível do `index.ts`.

## Ingerir documentos de uma pasta

A pipeline percorre a pasta informada e suas subpastas, processa arquivos `.txt`,
`.md` e `.markdown`, divide o conteúdo em chunks, gera embeddings com a OpenAI e
os armazena no SQLite (`vector_db.db`). Arquivos inalterados são ignorados por
hash SHA-256; quando o conteúdo muda, os chunks antigos daquele caminho são
substituídos.

```bash
npm run ingest -- caminho/para/documentos
```

Se nenhum caminho for informado, a pipeline usa a pasta `docs`.
