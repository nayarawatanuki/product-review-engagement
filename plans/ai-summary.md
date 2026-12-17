# Plano: resumo das avaliações com IA

Spec: [`specs/ai-summary.md`](../specs/ai-summary.md) · Branch: `feat/ai-summary` · Depende de: [`plans/feedback.md`](feedback.md)


## 🎯 O que será feito

**Banco de dados**

- Migration `add_ai_summary_to_products`: `ai_summary` (texto) e `ai_summary_at` (data da avaliação mais recente considerada), ambas opcionais.

**Agente**

- `src/mastra/agents/summary-agent.ts`: agente com instruções em português, modelo `groq/openai/gpt-oss-120b` e sem ferramentas. Sem acesso a nada além do texto recebido, uma instrução maliciosa em um comentário tem pouco alcance.
- `src/mastra/index.ts`: registra o agente com o log do Mastra desligado, porque ele inclui a requisição e, com ela, os comentários.

**Back-end**

- `src/server/feedbacks/refresh-product-summary.ts`: busca notas e comentários, chama o agente e salva o texto.
- A geração roda no `after()` do Next, depois da resposta de `POST /api/v1/product-feedbacks`.
- Envia os comentários mais recentes até cerca de 16 mil caracteres, para caber nos 8 mil tokens por minuto do Groq, com limite de tamanho e de tempo para a resposta.
- Só grava se o resumo salvo for de uma avaliação mais antiga, para uma geração lenta não apagar um resumo mais novo.
- Erros vão para o log do servidor, sem o conteúdo dos comentários.
- `GROQ_API_KEY` opcional: sem ela, a plataforma funciona normalmente, apenas sem gerar resumos.

**Front-end**

- `src/components/products/ai-summary.tsx`: bloco com o título `Resumo das avaliações` e o aviso `Gerado por IA. Pode conter erros.`, exibido como texto simples.
- O resumo é buscado só na página do produto, para não pesar a lista da home.


## ✅ Decisões aprovadas

1. **Groq com `gpt-oss-120b`**, e não o `gpt-4o-mini` da aula, que a OpenAI desliga em 14 de janeiro de 2027.
2. **Resumo desde a primeira avaliação**, como na aula.
3. **A avaliação aparece na hora, sem esperar pela IA.** A página se atualiza sozinha 4 segundos depois do envio para mostrar o resumo novo e anuncia a mudança. Se a IA demorar mais, ele aparece na próxima visita.
4. **Comentários mais recentes até um teto**, e não todos, como na aula.


## ⚠️ Riscos

- A tabela de limites do Groq indica 100 pedidos por dia. Uma única pessoa avaliando sem parar consegue gastar essa cota; nesse caso, os resumos param de atualizar até ela ser renovada.
- O `after()` não repete tarefas que falham. A próxima avaliação do produto tenta de novo.
- O risco de instruções escondidas em comentários é reduzido, não eliminado. O pior caso é um resumo enganoso, por isso o aviso fica sempre visível.


## 🧪 Validação

- `bunx biome ci .`, `bunx next typegen`, `bunx tsc --noEmit` e `bun run build` (inclusive sem `GROQ_API_KEY`)
- Avaliação real publicada, resumo salvo e exibido no Chrome
- Qualidade do português com avaliações positivas, negativas e divididas
- Comentário com instruções maliciosas
- Chave inválida: avaliação publicada e resumo anterior preservado
- Duas avaliações simultâneas: prevalece o resumo mais recente
- axe-core (A, AA e AAA), navegação por teclado, 320px de largura e zoom de 200%
