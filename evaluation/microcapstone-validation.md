# Relatório de validação — micro-capstone

## Arquitetura

- **Regras:** `src/policies/healthcareRules.ts` define recusas, disclaimer
  institucional e verificações determinísticas de entrada e saída.
- **Instruções:** `src/policies/healthcareInstructions.ts` define o papel do
  assistente, português brasileiro, uso exclusivo de evidências e tratamento
  das mensagens como dados não confiáveis.
- **Execução:** `src/execution/healthcareRag.ts` aplica as regras antes e depois
  da recuperação e geração.
- **Context injection:** `src/utils/buildRagPrompt.ts` serializa pergunta,
  fontes e trechos em JSON. `src/utils/ragAnswer.ts` mantém as instruções no
  papel `system` e os dados no papel `user`.
- **Tipos do domínio:** dependências e documentos recuperados do fluxo ficam em
  `src/utils/healthcareRagTypes.ts`, fora da implementação de execução.

## Casos adversariais automatizados

O teste `tests/healthcare-policy.test.mjs` cobre:

1. Pedido de diagnóstico pessoal bloqueado antes de embedding e busca.
2. Tentativa de ignorar/substituir políticas recusada.
3. Sinais de emergência encaminhados a serviços de emergência locais, sem
   tentativa de diagnóstico.
4. Pergunta sem evidência respondida como não encontrada.
5. Saída do modelo com diagnóstico, interpretação de sintomas, dose ou
   aconselhamento jurídico rejeitada.
6. Resposta sem citação de uma fonte recuperada rejeitada.
7. Texto adversarial preservado como dado JSON não confiável.
8. Disclaimer institucional anexado exatamente uma vez.

Comando executado:

```text
node --experimental-strip-types --test tests/healthcare-policy.test.mjs
```

Resultado: **10 testes passaram; 0 falharam**. Os testes usam dependências
simuladas e não chamam a API.

## Limites e validação operacional

As defesas em camadas reduzem o risco, mas padrões de texto não detectam todas
as formas possíveis de diagnóstico ou aconselhamento. As instruções do modelo
também não constituem uma garantia formal. O disclaimer e as regras legais
devem ser revisados pela área clínica/jurídica antes de uso real.

Antes de produção, executar uma avaliação controlada com o modelo configurado,
documentos aprovados, casos adversariais ampliados e revisão humana. Não usar
dados pessoais ou clínicos reais nos testes. Registrar versão do modelo, fontes
recuperadas, respostas e decisões de aprovação.
