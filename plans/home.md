# Plano: home

Spec: [`specs/home.md`](../specs/home.md) · Branch: `feat/home` · Depende de: base comum (descrita em [`plans/sign-in.md`](sign-in.md))


## 🎯 O que será feito

**Banco de dados**

- Migration `create_products`: colunas da spec mais `image_url`, RLS ativo sem policies e acesso revogado para `anon` e `authenticated`, como em `accounts`. Reaproveita o trigger `set_updated_at`.
- Índice em `(created_at desc, id desc)`, a mesma ordem da paginação.

**Back-end**

- `src/lib/validation/product.ts`: o `POST` recebe `{ name, link, image, description? }`, os nomes usados na aula 10 para o n8n. `link` é salvo em `external_link` e `image` em `image_url`. Espaços nas pontas são removidos e campos extras, como `price`, são ignorados. Links e imagens aceitam só `http(s)`, o que bloqueia `javascript:`.
- `src/server/products/`: `listProducts()`, `getProductById()` e `createProduct()`.
- `GET /api/v1/products`: query tRPC com 12 itens por página e cursor (`created_at` + `id`). O cursor evita itens repetidos ou pulados quando um produto entra durante a rolagem. Sem produtos, `200` com array vazio.
- `POST /api/v1/products`: `201`, `400` ou `401`.
- `src/app/api/v1/products/route.ts`: no tRPC, um mesmo nome não pode ser leitura e escrita. Este arquivo atende os dois métodos na mesma URL: o `GET` segue para o tRPC e o `POST` é um Route Handler que usa a mesma validação.

**Front-end**

- `src/app/(platform)/page.tsx`: home com a apresentação, como funciona e os três produtos mais recentes.
- `src/app/(platform)/products/page.tsx`: a primeira página de produtos vem pronta do servidor, dentro de `<Suspense>` com esqueleto; as seguintes chegam com `useInfiniteQuery`.
- `src/components/products/`: card (imagem, nome com link para `/products/[id]`, descrição e link para o site do produto, como na aula), lista e estados vazio, de erro e de fim da lista.
- Rolagem infinita com botão `Carregar mais produtos`: carrega sozinha ao chegar perto do fim, e o botão atende quem usa teclado ou leitor de tela. O carregamento é anunciado sem mover o foco.


## ✅ Decisões aprovadas

1. **`score` como nota média, não `boolean`.** A spec pede `boolean`, mas a de Feedback usa notas de 1 a 5. Proponho `numeric(2,1)`, vazio até a primeira avaliação. Se a aula usa `boolean` de propósito, mantenho.
2. **Coluna nova `image_url`.** A spec exige imagem na lista e no `POST`, mas não a colocou na tabela. Proponho guardar a URL; upload de arquivo fica fora.
3. **`POST` aberto em desenvolvimento e protegido em produção.** Na aula, o endpoint é público para o n8n local cadastrar produtos. Sem `PRODUCTS_ADMIN_KEY`, ele funciona assim em desenvolvimento, mas fica fechado em produção. Com a variável configurada, exige o header `x-admin-key` em qualquer ambiente.
4. **Home e lista em páginas separadas.** A spec permite "criar uma nova página". `/` apresenta a plataforma e os produtos recentes; `/products` tem a lista completa, com a rolagem infinita.
5. **Marcos de credibilidade com números reais.** A home mostra o total de avaliações, produtos e pessoas contado no banco, e não números ilustrativos. Totais zerados não aparecem.
6. **`POST /products` lido como `/api/v1/products`**, para seguir o padrão dos outros endpoints.


## ⚠️ Riscos

- As imagens vêm de qualquer domínio, então serão exibidas sem a otimização do Next. Liberar a otimização para qualquer host deixaria nosso servidor processar imagens de terceiros.
- O build do CI roda sem banco. Por isso, a lista é buscada a cada visita, e não durante o build.
- Na aula, o n8n roda todo dia e cadastra as ofertas outra vez. O nosso workflow (`n8n/`) envia só os produtos novos, mas a API não bloqueia repetições vindas de outras origens.


## 🧪 Validação

- `bunx biome ci .`, `bunx next typegen`, `bunx tsc --noEmit` e `bun run build` (inclusive sem `.env`)
- Migration aplicada em um Supabase local, do zero, junto com as demais
- `curl`: `GET` vazio e com mais de uma página, cursor inválido (`400`), `POST` com e sem chave nos dois ambientes, `POST` no formato do n8n, `javascript:` recusado
- Produtos com o mesmo `created_at` não se repetem nem somem entre páginas
- axe-core (A, AA e AAA) nos estados carregando, vazio, com itens e com erro
- Navegação por teclado, 320px de largura e zoom de 200%
