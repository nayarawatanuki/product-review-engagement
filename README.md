<h1 align="center">
  <img src="src/app/icon.svg" width="72" alt="">
  <br>
  Laço 🎀
</h1>

<p align="center"><strong>Um laço entre quem já usou e quem vai escolher.</strong></p>

<p align="center"><a href="https://product-review-engagement.vercel.app">Acessar o Laço</a> · <a href="https://nayarawatanuki.github.io/product-review-engagement/">Experimentar a vitrine, sem criar conta</a></p>

O Laço é uma plataforma de avaliação de produtos. Qualquer pessoa consulta os produtos e as avaliações. Quem tem conta também avalia, com nota de 1 a 5 e comentário.

É o projeto prático do módulo de engajamento da pós-graduação em Engenharia de IA da Coders University, desenvolvido a partir de especificações (SDD, _Spec-Driven Development_).

![Página inicial do Laço, com o título "Um laço entre quem já usou e quem vai escolher", os totais de avaliações, produtos e pessoas e os botões "Ver produtos" e "Criar conta".](docs/images/home.png)

### Índice

- [Status](#-status)
- [Funcionalidades](#-funcionalidades)
- [Rodar o projeto](#-rodar-o-projeto)
- [Automação com n8n](#-automação-com-n8n)
- [Resumo com IA](#-resumo-com-ia)
- [Publicação](#️-publicação)
- [Como o projeto funciona](#️-como-o-projeto-funciona)
- [Segurança](#-segurança)
- [Acessibilidade](#-acessibilidade)
- [Processo de desenvolvimento](#-processo-de-desenvolvimento)
- [Como usei IA](#-como-usei-ia)


## 🌷 Status

| Entrega | Situação |
| --- | --- |
| Criação de conta, acesso e saída | ✅ Pronta |
| Página inicial, lista de produtos e detalhes | ✅ Pronta |
| Avaliações com nota e comentário | ✅ Pronta |
| Importação de produtos com n8n | ✅ Pronta, em ambiente local |
| Resumo das avaliações com IA (Mastra) | ✅ Pronto |
| Acessibilidade | ✅ Revisada no código e testada com zoom de até 400%. Falta o teste com leitor de tela |
| Publicação na Vercel | ✅ [No ar](https://product-review-engagement.vercel.app) |
| Vitrine no GitHub Pages | ✅ [No ar](https://nayarawatanuki.github.io/product-review-engagement/) |

O andamento detalhado fica na [issue #1](https://github.com/nayarawatanuki/product-review-engagement/issues/1).


## ✨ Funcionalidades

| Página | O que oferece |
| --- | --- |
| `/` | Apresentação, totais reais contados no banco e os três produtos mais recentes |
| `/products` | Todos os produtos, do mais recente ao mais antigo, com carregamento contínuo |
| `/products/[id]` | Dados do produto, nota média, resumo feito por IA, avaliações e formulário para avaliar |
| `/auth/sign-up` | Criação de conta |
| `/auth/sign-in` | Acesso à conta |


## 🚀 Rodar o projeto

**Você precisa de:** [Bun](https://bun.sh) 1.4.5 e um projeto no [Supabase](https://supabase.com). O [Docker](https://www.docker.com) só é necessário para o n8n.

1. Baixe o projeto e instale as dependências:

   ```bash
   git clone https://github.com/nayarawatanuki/product-review-engagement.git
   cd product-review-engagement
   bun install
   ```

2. No **SQL Editor** do Supabase, execute os arquivos de `supabase/migrations`, um por vez, na ordem dos nomes.

3. Copie o arquivo de exemplo e preencha as variáveis:

   ```bash
   cp .env.example .env.local
   ```

   | Variável | Para que serve |
   | --- | --- |
   | `SUPABASE_URL` | Endereço do projeto no Supabase |
   | `SUPABASE_SECRET_KEY` | Chave secreta, usada só no servidor |
   | `SESSION_SECRET` | Assina o cookie de sessão. Gere com `openssl rand -base64 32` |
   | `PRODUCTS_ADMIN_KEY` | Protege o cadastro de produtos. Sem ela, o cadastro fica aberto em desenvolvimento e fechado em produção |
   | `GROQ_API_KEY` | Gera os resumos com IA. Opcional: sem ela, a plataforma funciona sem novos resumos. Crie em [console.groq.com](https://console.groq.com/keys) |

   Nenhuma dessas pode ter o prefixo `NEXT_PUBLIC_`, que as enviaria ao navegador.

4. Inicie e abra `http://localhost:3000`:

   ```bash
   bun dev
   ```

A lista começa vazia. Para preenchê-la, use a automação com n8n ou cadastre um produto:

```bash
curl -X POST http://localhost:3000/api/v1/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Batom vermelho","link":"https://example.com/batom","image":"https://example.com/batom.png"}'
```

### Verificar o código

Os mesmos comandos rodam na CI, em cada pull request:

```bash
bunx biome ci .
bunx next typegen && bunx tsc --noEmit
bun run build
bun run build:showcase
```


## ⚡ Automação com n8n

Um workflow do [n8n](https://n8n.io) cadastra no Laço os mais vendidos em Beleza da Amazon. Ele roda todo dia à meia-noite ou quando alguém o executa.

```mermaid
flowchart LR
  A[Meia-noite ou<br>execução manual] --> B[Laço está no ar?]
  B --> C[Buscar<br>mais vendidos]
  C --> D[Extrair nome,<br>código e imagem]
  D --> E[Montar<br>produtos]
  E --> F[Manter só<br>os novos]
  F --> G[Cadastrar<br>no Laço]
```

1. **Confere o Laço.** Se ele estiver fora do ar, o fluxo para, e nenhum produto é marcado como enviado.
2. **Busca e extrai.** Lê a página pública da Amazon e separa os dados de cada produto.
3. **Monta os produtos.** Cria um link curto e sem rastreamento. Se a página tiver mudado, falha com um aviso em vez de cadastrar dados errados.
4. **Cadastra só os novos.** Envia cada um para `POST /api/v1/products`.

O n8n roda em um container, onde `localhost` é o próprio container. Por isso, o workflow acessa o Laço por `host.docker.internal:3000`.

A instalação, as diferenças em relação à aula e os limites estão no [guia do n8n](n8n/README.md). A leitura da página da Amazon serve para estudo. Para uso comercial, o caminho é a API oficial de afiliados.


## 🪄 Resumo com IA

Cada nova avaliação atualiza um resumo curto na página do produto, identificado como conteúdo gerado por IA.

1. **A avaliação é publicada.** A resposta sai na hora, sem esperar pela IA.
2. **O agente lê as avaliações.** Ele recebe só notas e comentários, dos mais recentes aos mais antigos, até um limite de tamanho. O nome e o e-mail da conta não são enviados.
3. **O resumo é salvo no produto.** Visitar a página não chama a IA. Para quem acabou de avaliar, a página se atualiza sozinha alguns segundos depois.

Se a IA falhar, a avaliação é publicada do mesmo jeito, e o resumo anterior continua na página. A próxima avaliação do produto tenta de novo.

O agente usa o [Mastra](https://mastra.ai) com o modelo aberto `gpt-oss-120b`, da OpenAI, hospedado no [Groq](https://groq.com). A aula usa o `gpt-4o-mini`, que a OpenAI [desliga em 14 de janeiro de 2027](https://developers.openai.com/api/docs/deprecations).


## ☁️ Publicação

A plataforma roda na [Vercel](https://product-review-engagement.vercel.app). Cada merge na `main` publica uma nova versão, e cada pull request ganha um endereço próprio para revisão.

- **Região:** o `vercel.json` mantém o servidor em São Paulo (`gru1`), a mesma região do banco. Cada página consulta o banco, então a distância entre os dois vira espera.
- **Variáveis:** ficam só no projeto da Vercel. A `SESSION_SECRET` de produção é diferente da usada em desenvolvimento.
- **Cadastro de produtos:** fechado no endereço público, porque a `PRODUCTS_ADMIN_KEY` não foi configurada lá. O n8n roda localmente e grava pelo Laço local, no mesmo banco.
- **Banco compartilhado:** produção, revisão e desenvolvimento usam o mesmo banco. Uma avaliação feita em qualquer um deles aparece em todos.
- **Banco ativo:** o plano Free do Supabase pausa o projeto depois de uma semana com pouca atividade. O workflow `Keep database active` abre a página inicial três vezes por dia, o que consulta os produtos recentes, e falha se eles não carregarem. Em repositório público, o GitHub desliga workflows agendados depois de 60 dias sem atividade no repositório. Se isso acontecer, reative-o na aba **Actions**.

### Vitrine no GitHub Pages

A [vitrine](https://nayarawatanuki.github.io/product-review-engagement/) é o mesmo app, para experimentar o Laço só com o nome. A variável `NEXT_PUBLIC_SHOWCASE` escolhe de onde vêm os dados:

| | Vercel | GitHub Pages |
| --- | --- | --- |
| Produtos | Banco de dados | Lista fixa, em `src/showcase/products.ts` |
| Entrada | Conta com e-mail e senha | Só o nome |
| Avaliações | Banco de dados | Navegador de quem visita (`localStorage`) |
| Resumo com IA | Atualizado a cada avaliação | Copiado da plataforma, não muda |

O GitHub Pages só entrega arquivos prontos, sem servidor. Por isso, os arquivos `.platform.tsx` ficam fora da vitrine, e os `.showcase.tsx`, fora da plataforma. As avaliações de exemplo são reais, copiadas da plataforma.

Para gerar a vitrine na pasta `out`, use `bun run build:showcase`. O GitHub Actions faz isso e publica a cada merge na `main`.


## 🏗️ Como o projeto funciona

| Camada | Tecnologias |
| --- | --- |
| Interface | Next.js 16, React 19, Tailwind CSS 4, shadcn/ui, React Hook Form e React Query |
| API | tRPC e Route Handlers do Next.js, com validação em Zod |
| Banco de dados | PostgreSQL no Supabase |
| Inteligência artificial | Mastra e `gpt-oss-120b`, pelo Groq |
| Automação | n8n |
| Qualidade | TypeScript, Biome, GitHub Actions, CodeQL e Dependabot |

### API

Todos os endereços começam com `/api/v1`.

| Endpoint | O que faz |
| --- | --- |
| `POST /sign-up` | Cria uma conta |
| `POST /sign-in` | Acessa a conta e cria a sessão |
| `POST /sign-out` | Encerra a sessão |
| `GET /products` | Lista os produtos por páginas |
| `POST /products` | Cadastra um produto (`name`, `link`, `image` e, se houver, `description`) |
| `POST /product-feedbacks` | Publica uma avaliação, com a conta conectada |

### Banco de dados

| Tabela | Conteúdo |
| --- | --- |
| `accounts` | Contas, com a senha protegida por hash |
| `products` | Produtos, nota média e resumo feito por IA |
| `products_feedbacks` | Avaliações de cada produto |
| `sessions` | Sessões ativas |
| `rate_limits` | Contagem de tentativas de acesso e de cadastro |

### Pastas

```text
docs/       Arquitetura e regras de design e acessibilidade
specs/      O que cada funcionalidade precisa fazer
plans/      Como cada uma foi construída, com decisões e riscos
n8n/        Workflow de importação e guia
supabase/   Migrations do banco
src/
  app/         Páginas e endpoints
  components/  Componentes da interface
  lib/         Validações usadas no cliente e no servidor
  mastra/      Agente de IA
  server/      Regras de negócio, sessão e acesso ao banco
  showcase/    Dados e telas próprias da vitrine
  styles/      Tokens do tema
```


## 🔐 Segurança

- **Senhas:** salvas somente como hash, com bcrypt.
- **Sessão:** o cookie guarda só um identificador assinado. Ao sair, a sessão é apagada do banco, e qualquer cópia do cookie deixa de funcionar.
- **Limite de tentativas:** em 15 minutos, o acesso aceita até 5 tentativas por e-mail na mesma rede, 20 por e-mail e 50 por rede. O cadastro aceita 20 por rede.
- **Mensagem única no acesso:** o erro não informa se o problema está no e-mail ou na senha.
- **Requisições de outros sites:** envios `POST` vindos de outra origem no navegador são recusados.
- **Banco fechado:** só o servidor lê e altera as tabelas.
- **Cadastro de produtos:** aberto em desenvolvimento e fechado em produção, a menos que a requisição traga a chave no header `x-admin-key`.
- **Comentários e IA:** o agente trata comentários como conteúdo, não como instruções, e não tem ferramentas. Isso reduz o risco de manipulação, mas não o elimina, por isso a página avisa que o resumo pode conter erros.


## ♿ Acessibilidade

As referências são a [WCAG 2.2](https://www.w3.org/TR/WCAG22/), nos níveis A, AA e AAA, e a [ABNT NBR 17225](https://abnt.org.br/lancamento-da-abnt-nbr-17225/). Entre as regras do projeto estão contraste de texto de 7:1, áreas de toque de pelo menos 44 × 44px, foco visível, mensagens de status anunciadas e respeito à preferência por menos movimento.

| O que foi verificado | Como | Resultado |
| --- | --- | --- |
| Zoom | Todas as páginas em larguras equivalentes a 200%, 300% e 400%, só com o texto em 200% e com o espaçamento de texto ampliado | Nada cortado e sem rolagem horizontal |
| Regras automáticas | axe-core (A, AA e AAA) nas mesmas telas, incluindo formulários com erro, sem conexão e após o envio | Nenhuma violação |
| Teclado | Links de atalho e foco no primeiro campo com erro | Foco no lugar esperado |
| Leitor de tela | Revisão do código e da árvore de acessibilidade do Chrome: nomes, marcos, listas e mensagens de status | Corrigido no código, **sem teste com um leitor real** |

Os testes rodaram no Chrome. **Não houve teste** no Safari, em um celular real nem com o VoiceOver, então o projeto não declara conformidade completa.

As regras e exceções estão em [docs/DESIGN.md](docs/DESIGN.md).


## 📐 Processo de desenvolvimento

Cada funcionalidade passa por quatro etapas:

1. **Spec:** o que precisa ser feito e como saber que está pronto.
2. **Plano:** decisões, arquivos e riscos, aprovados antes do código.
3. **Código:** em uma branch própria, com commits pequenos.
4. **Pull request:** com a lista do que foi verificado e do que falta. A CI precisa passar antes do merge.

| Funcionalidade | Spec | Plano |
| --- | --- | --- |
| Criação de conta | [sign-up](specs/sign-up.md) | — |
| Acesso à conta | [sign-in](specs/sign-in.md) | [sign-in](plans/sign-in.md) |
| Página inicial e produtos | [home](specs/home.md) | [home](plans/home.md) |
| Avaliações | [feedback](specs/feedback.md) | [feedback](plans/feedback.md) |
| Resumo com IA | [ai-summary](specs/ai-summary.md) | [ai-summary](plans/ai-summary.md) |
| Vitrine | [showcase](specs/showcase.md) | [showcase](plans/showcase.md) |


## 🤖 Como usei IA

Usei o Claude Code como parceiro de engenharia. Ele transformou as specs em planos e implementou as funcionalidades, com um subagente para cada uma de acesso, página inicial e avaliações. As decisões de produto, a identidade visual e a aprovação de cada merge ficaram comigo.

| Onde a IA ajudou | Como o resultado foi conferido |
| --- | --- |
| Planos e código | Revisão dos planos antes do código e CI em cada pull request |
| Sessão e limite de tentativas | Simulação de ataques, como cookie copiado e muitas tentativas em paralelo |
| Interface e acessibilidade | Navegação no Chrome, zoom de até 400% e axe-core em todas as páginas |
| Automação com n8n | Execução real, repetida para confirmar que os produtos não se duplicam |
| Resumo com IA | Avaliações positivas, negativas, mistas e com tentativa de manipulação, além de falhas da IA |


## 👩‍💻 Autoria

Desenvolvido por [Nayara Watanuki](https://github.com/nayarawatanuki), a partir do projeto prático da Coders University.

Distribuído sob a [licença MIT](LICENSE).
