# Criação de conta (sign-up)


## 🧭 Escopo

Front-end, back-end e banco de dados.


## 🌷 Contexto

Para criar uma conta na plataforma, a pessoa informa os seguintes dados:

- Primeiro nome
- Sobrenome
- E-mail
- Senha
- Confirmação de senha


## 🧩 Requisitos funcionais

1. Precisamos adicionar validação no formulário na camada de cliente
    1. Caso o formulário esteja válido, podemos enviar a requisição para a API
2. Os campos de nome e sobrenome devem ser separados
3. Precisamos criar uma nova conta no banco de dados na tabela de `accounts`
    1. `id`: nanoid (gerado com `nanoid` na camada de API)
    2. `first_name`: text
    3. `last_name`: text
    4. `created_at`: timestamp
    5. `updated_at`: timestamp
    6. `active`: boolean (padrão `true`)
    7. `email`: text
    8. `password`: text (hashed)
    9. `salt`: text
4. A requisição deve ser um `POST` para `/api/v1/sign-up` e receber os dados como JSON no `body`
5. Caso tudo dê certo retornar `201` ou erros de acordo com a validação:
    1. `400`: Má formatação de dados


## 🛡️ Requisitos não funcionais

- Segurança: Precisamos salvar as senhas de forma segura no banco de dados
    - Precisamos receber os dados do cliente de forma segura usando HTTPS (para prevenir a interceptação do tráfego)
- UI/UX: Boa experiência de uso através de uma interface bonita, elegante, moderna
- Performance: O processo de criação da conta precisa ser rápido


## Entregas previstas

- Criar a base do projeto com um endpoint inicial para a criação de conta
- Criar a base do projeto com uma página inicial para a interface de criação de conta
- Configurar as bibliotecas base


## Fora do escopo

- Implementar qualquer outra funcionalidade que não esteja relacionada com sign-up (criação de conta)
- Não vamos realizar nenhum envio de e-mail, no momento. Apenas processar a requisição, salvar no banco de dados e retornar um sucesso.


## 💻 Tecnologias

React.js, Next.js, React Hook Form, shadcn/ui, Tailwind CSS, Supabase, tRPC, Bun


## 🧪 Critérios de aceitação

- [ ] A página de cadastro está disponível em `/auth/sign-up`.
- [ ] O formulário valida os dados informados.
- [ ] A plataforma envia os dados à API e recebe uma resposta.
- [ ] Quando um campo estiver inválido, o formulário exibe uma mensagem em texto junto ao campo, explica o que corrigir e associa a mensagem ao campo para leitores de tela. A cor pode reforçar a indicação.
- [ ] Após criar a conta com sucesso, a página redireciona para `/auth/sign-up/success`.


## ✨ Resultado esperado

Pessoas conseguem criar uma nova conta na plataforma
