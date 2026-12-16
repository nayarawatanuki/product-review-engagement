# Avaliação de produtos (feedback)


## 🧭 Escopo

Front-end, back-end e banco de dados.


## 🌷 Contexto

Precisamos implementar o fluxo que permite às pessoas logadas (autenticadas) adicionar novas avaliações aos produtos.


## 🧩 Requisitos funcionais

1. Caso a pessoa não esteja logada, precisamos mostrar um bloco exigindo a autenticação
2. Caso ela esteja logada, podemos mostrar o formulário e permitir novas avaliações
    1. Cada avaliação deve conter uma nota de 1 a 5 + comentário
3. Precisamos criar uma nova tabela no banco de dados, `products_feedbacks`
    1. `id`: nanoid
    2. `score`: int
    3. `comment`: text
    4. `created_at`: timestamp
    5. `created_by`: nanoid
    6. `product_id`: nanoid
4. A página de detalhes deve listar todos os comentários existentes para o produto e depois renderizar o formulário para adicionar novos


## 🛡️ Requisitos não funcionais

- UI/UX: Boa experiência de uso através de uma interface bonita, elegante, moderna
- Performance: O processo de avaliação precisa ser rápido


## Entregas previstas

- Criar um endpoint novo para adicionar comentários
- Criar uma nova página de detalhes `/products/id`


## Fora do escopo

- Implementar qualquer outra funcionalidade que não esteja relacionada com a avaliação de produtos
- Não vamos realizar nenhum envio de e-mail, no momento. Apenas processar a requisição, salvar no banco de dados e retornar um sucesso.


## 💻 Tecnologias

React.js, Next.js, React Hook Form, shadcn/ui, Tailwind CSS, Supabase, tRPC, Bun


## 🧪 Critérios de aceitação

- [x] A página de detalhes do produto mostra as informações do produto, as avaliações e o formulário para nova avaliação.


## ✨ Resultado esperado

Pessoas conseguem ver os produtos de forma pública, sem autenticação, mas não conseguem adicionar novos comentários
