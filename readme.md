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

## Micro-capstone: enforcement de políticas

O fluxo do RAG separa três camadas:

- **Regras:** `src/policies/healthcareRules.ts` define recusas, disclaimer e
  validação de entrada/saída.
- **Instruções:** `src/policies/healthcareInstructions.ts` define o papel,
  idioma, uso exclusivo de evidências e tratamento de documentos como dados não
  confiáveis.
- **Execução:** `src/execution/healthcareRag.ts` aplica as regras antes e depois
  da busca e geração; `src/utils/ragAnswer.ts` injeta contexto e instruções em
  papéis separados da API.

Os tipos específicos do fluxo estão em
`src/utils/healthcareRagTypes.ts`. Execute os testes adversariais com:

```bash
node --experimental-strip-types --test tests/healthcare-policy.test.mjs
```

O relatório de validação está em
[`evaluation/microcapstone-validation.md`](./evaluation/microcapstone-validation.md).
