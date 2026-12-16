# Acesso à conta (sign-in)


## 🧭 Escopo

Front-end e back-end.


## 🌷 Contexto

Precisamos implementar o fluxo que permite às pessoas acessar a plataforma, informando:

- E-mail
- Senha


## 🧩 Requisitos funcionais

1. Precisamos adicionar validação no formulário na camada de cliente
    1. Caso o formulário esteja válido, podemos enviar a requisição para a API
2. Caso a API retorne algum erro de autenticação, queremos mostrar uma mensagem genérica, sem especificar se o problema é o e-mail ou a senha. Por exemplo: "E-mail ou senha inválidos."
3. Ler o `email` e o `password` na tabela `accounts`
4. A requisição deve ser um `POST` para `/api/v1/sign-in` e receber os dados como JSON no `body`
5. Caso tudo dê certo retornar `200` ou erros de acordo com a validação:
    1. `200`: Criar uma nova sessão do Next.js com cookies
    2. `400`: Má formatação de dados
    3. `401`: Falha de credenciais
6. Se a pessoa não está logada, precisamos mostrar um botão de login no cabeçalho
7. Se a pessoa está logada, podemos mostrar um avatar com nome + sobrenome e e-mail
    1. Podemos utilizar o [DiceBear](https://www.dicebear.com/) para o mockup de avatares


## 🛡️ Requisitos não funcionais

- UI/UX: Boa experiência de uso através de uma interface bonita, elegante, moderna
    - Utilizar a skill de front-end design, com o olhar de uma pessoa especialista em design com anos de experiência
- Performance: O processo de acesso à conta precisa ser rápido


## Entregas previstas

- Criar um layout base para a plataforma
- Criar uma home sem nada por enquanto, apenas um título e esqueleto
- Criar um endpoint novo para autenticação
- Criar uma página nova para autenticação


## Fora do escopo

- Implementar qualquer outra funcionalidade que não esteja relacionada com sign-in (acesso à conta)
- Não vamos realizar nenhum envio de e-mail, no momento. Apenas processar a requisição e retornar um sucesso.


## 💻 Tecnologias

React.js, Next.js, React Hook Form, shadcn/ui, Tailwind CSS, Supabase, tRPC, Bun


## 🧪 Critérios de aceitação

- [x] A página de acesso está disponível em `/auth/sign-in`.
- [x] A página contém um formulário com validação.
- [x] A plataforma envia os dados à API e recebe uma resposta.
- [x] O formulário informa possíveis erros em um alerta vermelho.
- [x] Em caso de sucesso, a página navega para a home (`/`).


## ✨ Resultado esperado

Pessoas conseguem acessar suas contas
