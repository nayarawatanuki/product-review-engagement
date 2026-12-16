# Plano: sign-in

Spec: [`specs/sign-in.md`](../specs/sign-in.md) · Branch: `feat/sign-in` · Depende de: base comum


## 🧱 Base comum (antes das três features)

Um commit pequeno, feito por quem orquestra, para os três subagents partirem do mesmo ponto sem disputar arquivos:

- Dependências novas: `jose`, `@dicebear/core` e `@dicebear/styles`
- Componentes `skeleton`, `textarea` e `avatar` do shadcn/ui
- Variáveis novas em `src/server/env.ts` e `.env.example`: `SESSION_SECRET` e `PRODUCTS_ADMIN_KEY` (opcional)
- Home mínima em `src/app/(platform)/page.tsx`, com título e esqueleto, no lugar do redirect atual para o cadastro
- Assinaturas provisórias de `getCurrentAccount()`, `protectedProcedure` e `getProductById()`, que cada feature dona substitui pela versão real


## 🎯 O que será feito

**Back-end**

- `src/lib/validation/sign-in.ts`: e-mail normalizado como no cadastro; senha apenas obrigatória. A regra de 8 caracteres não se repete aqui, pois só ajudaria quem tenta adivinhar senhas.
- `src/server/auth/verify-credentials.ts`: busca a conta e compara com `bcrypt`. Se o e-mail não existir, compara com um hash fictício, para o tempo de resposta não revelar quais e-mails têm cadastro. Conta com `active = false` recebe o mesmo erro genérico.
- `src/server/auth/session.ts`: cookie assinado com `jose` (HS256), contendo só o `id` da conta e a validade de 7 dias. `httpOnly`, `sameSite: lax` e `secure` em produção.
- `src/server/auth/current-account.ts`: `getCurrentAccount()` lê o cookie, busca a conta ativa e devolve `{ id, firstName, lastName, email } | null`. O hash da senha nunca sai daqui.
- `src/server/api/trpc.ts`: `protectedProcedure`, que responde `401` sem sessão.
- `POST /api/v1/sign-in`: `200`, `400` ou `401`.

**Front-end**

- `src/app/(platform)/layout.tsx` e `src/components/layout/site-header.tsx`: layout base com cabeçalho e link "Pular para o conteúdo".
- Cabeçalho: botão `Acessar a plataforma` ou avatar com nome, sobrenome e e-mail. A leitura da sessão fica em um `<Suspense>`, exigência do `cacheComponents`, e o resto da página não espera por ela.
- `/auth/sign-in`: reaproveita o layout de `/auth`, o `TextField` e o padrão do formulário de cadastro. Erros da API aparecem em um alerta vermelho com ícone e texto.
- Links entre "Criar conta" e "Acessar a plataforma".
- Sucesso: navega para `/` e atualiza o cabeçalho.


## ✅ Decisões aprovadas

1. **Sessão em cookie assinado, sem tabela.** O escopo da spec não inclui banco de dados. Em troca, não dá para revogar uma sessão específica antes de ela expirar; desativar a conta continua bloqueando o acesso.
2. **DiceBear pelo pacote npm, não pela API HTTP.** O avatar é gerado no nosso servidor e nenhum dado da conta vai para terceiros.
3. **Sem botão "Sair".** A spec não pede. Sem ele, a sessão só termina em 7 dias ou limpando os cookies, o que é ruim em computador compartilhado. Recomendo incluir se a aula cobrir.


## ⚠️ Riscos

- Não há limite de tentativas de login. Está fora da spec, mas deve existir antes do deploy público.
- `SESSION_SECRET` passa a ser obrigatória: sem ela no `.env`, até o cadastro para de funcionar.


## 🧪 Validação

- `bunx biome ci .`, `bunx next typegen`, `bunx tsc --noEmit` e `bun run build` (inclusive sem `.env`, como no CI)
- `curl` em `/api/v1/sign-in`: `200` com `Set-Cookie`, `400`, e `401` idêntico para e-mail inexistente, senha errada e conta inativa
- Cookie adulterado ou expirado é tratado como pessoa deslogada
- axe-core (A, AA e AAA) na página vazia, com erros e enviando, e no cabeçalho nos dois estados
- Navegação por teclado, 320px de largura e zoom de 200%
