import { ContextWindow } from "./contextWindow.ts";
import { MessageRepository } from "./messageRepository.ts";
import { generateWithCritique } from "./utils/generateWithCritique.ts";
import { summarizeHistory } from "./utils/summarizeHistory.ts";

const windowId = process.argv[2] || crypto.randomUUID();

const contextWindow = new ContextWindow();
const messageRepository = new MessageRepository();

console.log (`\n\n----------------------\nSessão iniciada com ID da janela: ${windowId}\n----------------------------------------`);

const initialMessages = messageRepository.load(windowId);
if (initialMessages.length > 0) {
  console.log(`\n\n----------------------\nRestaurando histórico de mensagens da sessão anterior:\n----------------------------------------`);
  initialMessages.forEach(message => {
    contextWindow.restore(message.role, message.content);
  });
  console.log(`\n\n----------------------\nHistórico restaurado com ${initialMessages.length} mensagens.\n----------------------------------------`);
}

const PERSONAS = {
  "juridico": "Você é um assistente especializado em direito tributário brasileiro. Responda sempre em liguagem acessivel para nao advogados. Nunca de conselhos juridicos ou fiscais. Apenas explique consceitos e teorias.",
  "financeiro": "Você é um assistente especializado em finanças e contabilidade. Responda sempre em liguagem acessivel para nao especialistas. Nunca de conselhos juridicos ou fiscais. Apenas explique consceitos e teorias.",
  "tecnico": "Você é um assistente especializado em tecnologia da informação. Responda sempre em liguagem acessivel para nao tecnicos. Nunca de conselhos juridicos ou fiscais. Apenas explique consceitos e teorias.",
  "saude": "Você é um assistente especializado em saúde. Responda sempre em liguagem acessivel para nao especialistas. Nunca de conselhos juridicos ou fiscais. Apenas explique consceitos e teorias.",
  "educacao": "Você é um assistente especializado em educação. Responda sempre em liguagem acessivel para nao especialistas. Nunca de conselhos juridicos ou fiscais. Apenas explique consceitos e teorias.",
} as const;

const contractText = `
  Clausula 3.1: O contratante poderá rescindir o contrato a qualquer momento, mediante aviso prévio de 30 dias.
  Clausula 7.2: Multa de 30% sobre o valor total do contrato em caso de recissão sem aviso prévio.
`;

function contractAnalysisPrompt(
  params: { 
    contractText: string;
    clientType: "pf" | "pj";
    levelOfDetail: "high" | "medium" | "low";
  }
): string {
  return `
    // 1.PAPEL - quem o modelo é (role prompting)
    Você receberá um contrato de um cliente ${params.clientType === "pf" ? "pessoa física" : "pessoa jurídica"} 

    // 2. INSTRUÇÃO - o que fazer
    Analise o texto abaixo e ${
      params.levelOfDetail === "high"
        ? "Identifique detalhadamente todas as cláusulas que possam gerar riscos ou problemas legais para o cliente, fornecendo explicações detalhadas sobre cada uma delas."
        : params.levelOfDetail === "medium"
          ? "Identifique as cláusulas mais relevantes que possam gerar riscos financeiros ou legais para o cliente, fornecendo explicações concisas sobre cada uma delas."
          : "Identifique de forma resumida as cláusulas que possam gerar riscos ou problemas legais para o cliente, fornecendo explicações breves sobre cada uma delas."
      }

    // 3. DADOS = separados da instrucao (separacao da instrucao/dados)
    CONTRATO: ${params.contractText}

    // 4. Formato - saida estrutura
    Response em formato JSON com a seguinte estrutura:
    {
      "risks": [
        {
          "clause": "...",
          "risk": "high | medium | low",
          "explanation": "..."
        }
      ]
    }
  `.trim();
}

async function chatWithPersona(
  persona: keyof typeof PERSONAS,
  question: string
) {
  const systemPrompt = PERSONAS[persona];
  const userMessage = contextWindow.addUserMessage(question);
  // contextWindow.addUserMessage(question);
  messageRepository.save(windowId, userMessage);
  const response = await generateWithCritique(systemPrompt, contextWindow);
  const assistantMessage = contextWindow.addAssistantMessage(response);
  messageRepository.save(windowId, assistantMessage);
  console.log(`\n\n[${persona.toUpperCase()}] Response:\n ${response}`);
}

// const question = "O que é o Fluxo de caixa";
// console.log('pergunta ao juridico:');
await chatWithPersona("juridico", contractAnalysisPrompt({
  contractText,
  clientType: "pf",
  levelOfDetail: "low",
}));



await chatWithPersona("juridico", "quantas clausulas tem o contrato?");
await chatWithPersona("juridico", "existe multa no contrato?");
await chatWithPersona("juridico", "o contrato pode ser rescindido a qualquer momento?");


await chatWithPersona("juridico", "qual foi minha primeira pergunta?");

console.log('\n\n----------------------\nResumo do histórico de mensagens:\n----------------------------------------');
console.log(await summarizeHistory(contextWindow.getMessages()));

console.log(`\n\n----------------------\nPara resumir essa sessao utilize o ID da janela:\n----------------------------------------`);
console.log(windowId);

// await chatWithPersona("juridico", contractAnalysisPrompt({
//   contractText,
//   clientType: "pf",
//   levelOfDetail: "low",
// }));
// console.log('/n/npergunta ao financeiro:');
// await chatWithPersona("financeiro", question);
// console.log('/n/npergunta ao tecnico:');
// await chatWithPersona("tecnico", question);


// console.log(response.choices[0].message.content);

// console.log(response.model);
// console.log(response?.usage?.prompt_tokens);
// console.log(response?.usage?.completion_tokens);
// console.log(response?.usage?.total_tokens);
// console.log(response.choices[0].message.content);
// console.log(response.choices[0].message.role);
// console.log(response.choices[0].finish_reason);