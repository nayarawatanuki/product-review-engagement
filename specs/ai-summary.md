# Resumo das avaliações com IA


## 🧭 Escopo

Front-end, back-end, banco de dados e agente de IA.


## 🌷 Contexto

Quem visita um produto com muitas avaliações precisa ler todas para entender a opinião geral. Um resumo escrito por IA entrega essa visão em poucos segundos.


## 🧩 Requisitos funcionais

1. Cada nova avaliação atualiza o resumo do produto, com base nos comentários existentes
2. O resumo é escrito por um agente do Mastra, em português, e fica salvo em `products`
3. A página do produto mostra o resumo em destaque, identificado como IA, entre as informações do produto e as avaliações
4. Um produto sem resumo não mostra o bloco


## 🛡️ Requisitos não funcionais

- Performance: publicar uma avaliação não espera pela IA, e visitar a página não gera um novo resumo
- Resiliência: uma falha da IA não impede a avaliação nem apaga o resumo anterior
- Segurança: os comentários são tratados como conteúdo, nunca como instruções, e a chave fica só no servidor
- Privacidade: o modelo recebe apenas notas e comentários, sem o nome, o e-mail ou o identificador da conta de quem avaliou
- Acessibilidade: WCAG 2.2 (A, AA e AAA) e ABNT NBR 17225, sem depender de cor ou ícone para indicar a IA


## Entregas previstas

- Criar o agente de resumo
- Salvar o resumo no produto
- Mostrar o resumo na página `/products/id`


## Fora do escopo

- Chat, perguntas sobre o produto ou resumo sob demanda
- Resumir de uma vez os produtos já avaliados: eles ganham o resumo na próxima avaliação


## 💻 Tecnologias

Mastra, Groq (`gpt-oss-120b`), React.js, Next.js, Tailwind CSS, Supabase, tRPC, Bun


## 🧪 Critérios de aceitação

- [ ] Depois de uma nova avaliação, a página do produto mostra um resumo coerente com os comentários
- [ ] Com a IA indisponível, a avaliação é publicada e o resumo anterior continua na página
- [ ] Um comentário com instruções para a IA não altera o comportamento do resumo


## ✨ Resultado esperado

Pessoas entendem a opinião geral sobre um produto sem precisar ler todas as avaliações.
