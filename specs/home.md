# Listagem de produtos (home)


## 🧭 Escopo

Front-end, back-end e banco de dados.


## 🌷 Contexto

Precisamos implementar o fluxo para listagem de produtos.


## 🧩 Requisitos funcionais

1. A home deve listar todos os produtos de forma paginada com infinite loading (scrolling)
    1. Cada produto deve mostrar o título, a imagem e uma descrição simples
2. Precisamos criar uma nova tabela no banco de dados, `products`
    1. `id`: nanoid (gerado com `nanoid` na camada de API)
    2. `name`: text
    3. `description`: text (opcional)
    4. `created_at`: timestamp
    5. `updated_at`: timestamp
    6. `score`: boolean
    7. `external_link`: text
3. A requisição deve ser um `GET` para `/api/v1/products`
4. Caso tudo dê certo retornar `200` com os produtos ou um array vazio
5. Ao clicar no nome de um produto, devemos navegar para os detalhes dele (iremos construir essa página em breve)


## 🛡️ Requisitos não funcionais

- UI/UX: Boa experiência de uso através de uma interface bonita, elegante, moderna
- Performance: O processo de listagem de produtos precisa ser rápido


## Entregas previstas

- Criar um endpoint novo para listar todos os produtos
- Enriquecer a home existente ou criar uma nova página
- Criar a tabela no banco de dados
- Criar uma nova migration do Supabase
- Criar um endpoint para inserir novos produtos manualmente (`POST` `/products` com `name`, `external_link` e imagem)


## Fora do escopo

- Implementar qualquer outra funcionalidade que não esteja relacionada com a listagem de produtos
- Não vamos realizar nenhum envio de e-mail, no momento. Apenas processar a requisição, salvar no banco de dados e retornar um sucesso.


## 💻 Tecnologias

React.js, Next.js, React Hook Form, shadcn/ui, Tailwind CSS, Supabase, tRPC, Bun


## 🧪 Critérios de aceitação

- [x] A página de produtos (`/products`), acessível pela home, lista todos os produtos existentes.


## ✨ Resultado esperado

Pessoas conseguem ver os produtos de forma pública, sem autenticação
