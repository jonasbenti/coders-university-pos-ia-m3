## Configuração e execução

Requisitos: Bash e Node.js 22 ou superior. Instale as dependências:

```bash
npm install
```

Crie `.env.local` a partir do exemplo somente se ainda não existir:

```bash
[ -f .env.local ] || cp .env.example .env.local
```

Substitua o valor de exemplo por uma chave válida da API OpenAI. Não compartilhe
nem versione `.env.local`.

## Ingerir documentos de uma pasta

A pipeline percorre a pasta informada e suas subpastas, processa arquivos `.txt`,
`.md` e `.markdown`, divide o conteúdo em chunks, gera embeddings com a OpenAI e
os armazena no SQLite (`vector_db.db`). Arquivos inalterados são ignorados por
hash SHA-256; quando o conteúdo muda, os chunks antigos daquele caminho são
substituídos.

```bash
npm run ingest -- docs
```

Troque `docs` pelo caminho desejado para processar outra pasta. A ingestão exige
uma chave válida em `.env.local`.

Para executar o exemplo RAG após a ingestão:

```bash
node --env-file=.env.local src/index.ts
```

Os testes adversariais não fazem chamadas à API e podem ser executados sem
configurar a chave:

```bash
node --experimental-strip-types --test tests/healthcare-policy.test.mjs
```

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
`src/utils/healthcareRagTypes.ts`.

O relatório de validação está em
[`evaluation/microcapstone-validation.md`](./evaluation/microcapstone-validation.md).
