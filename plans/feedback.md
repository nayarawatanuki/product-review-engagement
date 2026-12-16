# Plano: feedback

Spec: [`specs/feedback.md`](../specs/feedback.md) · Branch: `feat/feedback` · Depende de: base comum (descrita em [`plans/sign-in.md`](sign-in.md)), `feat/sign-in` (sessão) e `feat/home` (produtos)


## 🔀 Como rodar em paralelo

Esta feature usa a sessão do sign-in e a tabela da home. Durante o desenvolvimento, ela usa as assinaturas provisórias da base comum. O teste completo só acontece depois da integração, nesta ordem: sign-in, home, feedback.


## 🎯 O que será feito

**Banco de dados**

- Migration `create_products_feedbacks`, com timestamp posterior à de `products`: colunas da spec, `score` entre 1 e 5, chaves estrangeiras para `products` e `accounts`, e o mesmo bloqueio de acesso público das outras tabelas.
- Índice em `(product_id, created_at desc)`.
- Trigger que recalcula `products.score` a cada avaliação. Ele trava a linha do produto com `for no key update` antes do cálculo, para duas avaliações simultâneas não gravarem uma média errada.

**Back-end**

- `src/lib/validation/product-feedback.ts`: nota inteira de 1 a 5 e comentário obrigatório de até 1.000 caracteres.
- `src/server/feedbacks/`: `listProductFeedbacks()` e `createProductFeedback()`.
- `POST /api/v1/product-feedbacks`: usa `protectedProcedure` e responde `201`, `400`, `401` ou `404` (produto inexistente). `created_by` sai sempre da sessão, nunca do corpo da requisição.

**Front-end**

- `src/app/(platform)/products/[id]/page.tsx`: informações do produto (imagem, descrição, nota média com uma casa decimal, como `4,0`, e link externo), depois as avaliações e, por fim, o formulário, na ordem da spec.
- Sem sessão: bloco com a explicação e o botão `Acessar a plataforma`.
- Com sessão: nota em um grupo de `radio` nativos com visual de estrelas, que funciona com teclado e leitor de tela, e comentário em `textarea`.
- Após o envio: formulário limpo, confirmação anunciada e lista atualizada.
- Se a sessão expirar durante o preenchimento, o texto digitado é mantido e o alerta orienta a acessar de novo.


## ✅ Decisões aprovadas

1. **Autoria só com o primeiro nome.** A página é pública e a spec não define o que mostrar. Sobrenome e e-mail não aparecem.
2. **Mais de uma avaliação por pessoa no mesmo produto.** A spec não limita. Em troca, uma pessoa sozinha consegue distorcer a média.
3. **Média automática.** Só existe se `score` virar nota média (decisão 1 do plano da home). Com `boolean`, o trigger e a nota média na página saem do plano.
4. **Nome do endpoint:** a spec não define; proponho `/api/v1/product-feedbacks`.


## ⚠️ Riscos

- A spec pede todos os comentários na página. Sem paginação, produtos muito avaliados ficam lentos, e a API do Supabase limita por padrão cada resposta a 1.000 linhas.
- Depois do login, a pessoa vai para a home, como pede a spec de sign-in, e precisa voltar ao produto por conta própria.


## 🧪 Validação

- `bunx biome ci .`, `bunx next typegen`, `bunx tsc --noEmit` e `bun run build` (inclusive sem `.env`)
- Migrations aplicadas em um Supabase local, do zero e em ordem
- `curl`: `201`, `401` sem sessão, `400` para notas 0, 6 e 3,5, `404` para produto inexistente, e `created_by` enviado no corpo é ignorado
- Média correta depois de avaliações simultâneas
- Fluxo completo após a integração: criar conta, acessar, abrir um produto, avaliar e ver a avaliação na lista
- axe-core (A, AA e AAA) na página deslogada, logada, com erros e após o envio
- Navegação por teclado, 320px de largura e zoom de 200%
