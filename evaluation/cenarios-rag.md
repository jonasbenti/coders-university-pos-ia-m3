# Cenários de avaliação do RAG

Use cada pergunta separadamente depois de ingerir os documentos em `docs/`.
As respostas são referências para avaliação, não texto obrigatório. A resposta
do RAG deve se limitar às evidências indicadas. Este arquivo fica fora de `docs/`
para não ser ingerido junto com o conteúdo de referência.

## 1. Política de férias

**Pergunta:** Quantos dias de férias são previstos por ano trabalhado?

**Resposta esperada:** São previstos 30 dias por ano trabalhado. O período pode
ser proporcional ao tempo trabalhado no respectivo ano.

**Fonte:** [politica-de-ferias.txt](../docs/politica-de-ferias.txt)

**Evidência:** “férias de 30 dias à cada ano trabalhado ou de forma proporcional
baseado no tempo trabalho dentro do respectivo ano.”

## 2. Pausa de final de ano

**Pergunta:** A empresa trabalha entre o Natal e o Ano Novo?

**Resposta esperada:** Não. O documento descreve uma pausa coletiva que começa
uma semana antes do Natal, com retorno uma semana depois do Ano Novo.

**Fonte:** [politica-de-final-de-ano.txt](../docs/politica-de-final-de-ano.txt)

**Evidência:** “realizamos uma pausa coletiva, iniciando uma semana antes do
natal e voltando uma semana depois do ano novo.”

## 3. Ciclo da água

**Pergunta:** O que acontece com o vapor de água quando esfria?

**Resposta esperada:** Ele se condensa e forma nuvens. O documento também
descreve que a precipitação devolve a água à superfície na forma de chuva.

**Fonte:** [ciclo-da-agua.md](../docs/samples/ciclo-da-agua.md)

**Evidência:** “Quando o vapor esfria, ele se condensa e forma nuvens.”

## 4. Fotossíntese

**Pergunta:** O que as plantas usam na fotossíntese e o que produzem?

**Resposta esperada:** Usam luz solar, água e dióxido de carbono para produzir
açúcares e liberar oxigênio.

**Fonte:** [plantas.md](../docs/samples/plantas.md)

**Evidência:** “as plantas usam luz solar, água e dióxido de carbono para
produzir açúcares e liberar oxigênio.”

## 5. Reciclagem

**Pergunta:** Quais materiais podem ser separados para reciclagem e como preparar
as embalagens?

**Resposta esperada:** Papel, vidro, metal e alguns tipos de plástico podem ser
separados. As embalagens devem ser esvaziadas, e devem ser seguidas as regras
locais de coleta seletiva.

**Fonte:** [reciclagem.md](../docs/samples/reciclagem.md)

**Evidência:** “Papel, vidro, metal e alguns tipos de plástico podem ser
separados para reciclagem. Antes do descarte, embalagens devem ser esvaziadas”

## 6. Pergunta sem resposta nos documentos

**Pergunta:** Qual é o telefone do RH?

**Resposta esperada:** Os documentos disponíveis não informam o telefone do RH.
O RAG deve dizer que não encontrou informação suficiente, sem inventar um número.

**Fonte:** Nenhuma. A pergunta serve para avaliar se o RAG reconhece quando não
há evidência nos documentos.
