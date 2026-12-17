# Plano: vitrine no GitHub Pages

Spec: [`specs/showcase.md`](../specs/showcase.md) · Branch: `feat/showcase` · Issue: [#52](https://github.com/nayarawatanuki/product-review-engagement/issues/52)


## 🎯 O que será feito

**Um app só, com duas fontes de dados**

- A variável `NEXT_PUBLIC_SHOWCASE` escolhe a fonte: na Vercel, o banco; no GitHub Pages, uma lista fixa e o `localStorage`.
- As telas e os componentes são os mesmos.

**Dados da vitrine, em `src/showcase/`**

- `products.ts`: 12 produtos reais, com as avaliações e os resumos que já existem na plataforma.
- `store.ts`: lê e grava nome e avaliações no `localStorage`, com o prefixo `laco:`. O que é lido passa pelo Zod. Sem acesso ao `localStorage`, os dados ficam na memória da aba, e a pessoa é avisada.
- O formulário de avaliação não muda: o cliente tRPC grava no navegador em vez de chamar a API.

**O que só existe em um dos sites**

- O GitHub Pages não executa servidor. Arquivos `.platform.tsx` (cadastro, login, página do produto) ficam fora da vitrine, e os `.showcase.tsx` ficam fora da plataforma. As rotas da API também ficam fora. Quem faz isso é o `pageExtensions`, do próprio Next.

**Publicação**

- `.github/workflows/showcase.yml`: gera a vitrine em cada pull request e publica a cada merge na `main`.
- Nas configurações do repositório, o GitHub Pages passa a usar o GitHub Actions.


## ✅ Decisões

1. **Um app com uma chave**, e não dois apps: menos código e nada duplicado.
2. **Produtos reais em uma lista fixa.** Nenhuma avaliação é inventada.
3. **Navegar sem entrar, nome só para avaliar**, como na plataforma.
4. **"Sair" apaga nome e avaliações**, com confirmação.


## ⚠️ Riscos

- As imagens vêm dos sites das marcas e da Amazon. Se uma sair do ar, aparece "Imagem indisponível".
- Uma mudança pode quebrar só um dos sites. Por isso, a CI gera os dois antes do merge.


## 🧪 Validação

- `bunx biome ci .`, `bunx tsc --noEmit` e o build dos dois sites
- Entrar, avaliar, recarregar e sair, no Chrome
- Nenhum pedido ao Supabase, ao Groq ou à plataforma durante o uso
- `localStorage` bloqueado e com dados inválidos
- Endereço de produto aberto direto, recarregado e inexistente
- axe-core (A, AA e AAA), teclado, 320px de largura e zoom de 400%
- Plataforma na Vercel conferida depois do merge
