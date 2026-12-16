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
- `src/server/auth/session.ts`: cookie assinado com `jose` (HS256), contendo só o `id` da sessão e a validade de 7 dias. `httpOnly`, `sameSite: lax` e `secure` em produção.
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

1. **Sessão em cookie assinado, com registro na tabela `sessions`.** O cookie guarda só o identificador da sessão. Assim, sair encerra a sessão também no servidor e invalida qualquer cópia do cookie.
2. **DiceBear pelo pacote npm, não pela API HTTP.** O avatar é gerado no nosso servidor e nenhum dado da conta vai para terceiros.
3. **Botão "Sair" no cabeçalho.** A spec não pede; incluído a pedido da Na, porque sem ele a sessão só terminaria em 7 dias. O servidor recusa pedidos vindos de outros sites (CSRF).
4. **Limite de tentativas em 15 minutos.** No acesso: 5 por rede + e-mail, 20 por e-mail e 50 por rede. No cadastro: 20 por rede. Acima disso, a API responde `429`. O limite por e-mail evita ataques distribuídos, mas permite bloquear o acesso de alguém por até 15 minutos usando várias redes.


## ⚠️ Riscos

- O limite de tentativas confia no IP informado pela Vercel. Em outra hospedagem, é preciso conferir se o proxy preenche o `x-forwarded-for`.
- `SESSION_SECRET` passa a ser obrigatória: sem ela no `.env`, até o cadastro para de funcionar.


## 🧪 Validação

- `bunx biome ci .`, `bunx next typegen`, `bunx tsc --noEmit` e `bun run build` (inclusive sem `.env`, como no CI)
- `curl` em `/api/v1/sign-in`: `200` com `Set-Cookie`, `400`, e `401` idêntico para e-mail inexistente, senha errada e conta inativa
- Cookie adulterado ou expirado é tratado como pessoa deslogada
- axe-core (A, AA e AAA) na página vazia, com erros e enviando, e no cabeçalho nos dois estados
- Navegação por teclado, 320px de largura e zoom de 200%
