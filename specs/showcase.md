# Vitrine no GitHub Pages


## 🧭 Escopo

Front-end e publicação. Sem back-end, banco de dados ou IA em execução.


## 🌷 Contexto

Quem visita o portfólio quer experimentar o Laço sem criar uma conta. A vitrine mostra a mesma experiência, com entrada só pelo nome e sem gravar nada no banco.

O GitHub Pages só entrega arquivos prontos. Por isso, o que na plataforma depende do servidor passa a acontecer no navegador.


## 🧩 Requisitos funcionais

1. Qualquer pessoa consulta a página inicial, os produtos e os detalhes, como na plataforma
2. Para avaliar, a pessoa informa apenas o nome. Não há e-mail, senha ou cadastro
3. O nome e as avaliações ficam no `localStorage` e continuam na página depois de recarregar
4. Uma nova avaliação aparece na hora, com a nota média e os totais atualizados, só naquele navegador
5. "Sair" apaga o nome e as avaliações daquele navegador, e a pessoa é avisada disso antes de confirmar
6. Os produtos são uma seleção fixa de beleza e cuidados, com nome, imagem e link reais, da Amazon e das lojas oficiais das marcas
7. Só aparecem avaliações reais, copiadas da plataforma com autorização de quem escreveu, e o resumo que o Laço gerou a partir delas. Os outros produtos começam sem avaliações. A página avisa que o resumo não muda na vitrine
8. Todas as páginas informam que se trata de uma demonstração e oferecem um link para a plataforma


## 🛡️ Requisitos não funcionais

- Segurança: o site publicado não contém chaves nem acessa o Supabase ou o Groq
- Privacidade: o que a pessoa digita não sai do navegador. Só as imagens dos produtos vêm de fora, da Amazon e das lojas das marcas
- Isolamento: a plataforma publicada na Vercel não muda de comportamento, e os componentes visuais são compartilhados, sem cópias
- Resiliência: com o `localStorage` bloqueado ou com dados inválidos, as páginas continuam funcionando, e a pessoa é avisada de que a avaliação não será guardada
- Convivência: os dados usam um prefixo próprio, porque todos os projetos em `nayarawatanuki.github.io` dividem o mesmo `localStorage`
- Honestidade: nenhuma avaliação é inventada, e nenhum texto anuncia recursos que o Laço não tem
- Acessibilidade: WCAG 2.2 (A, AA e AAA) e ABNT NBR 17225


## Entregas previstas

- Criar a seleção de produtos
- Criar a entrada pelo nome
- Guardar e mostrar as avaliações do navegador
- Gerar o site estático no caminho `/product-review-engagement`
- Publicar pelo GitHub Actions a cada merge na `main` e validar o build em cada pull request
- Atualizar o README com os dois endereços


## Fora do escopo

- Mudanças na plataforma, no banco ou no n8n
- Gerar resumos na vitrine
- Atualizar a seleção de produtos automaticamente
- Sincronizar dados entre navegadores ou com a plataforma


## 💻 Tecnologias

React.js, Next.js (exportação estática), Tailwind CSS, shadcn/ui, Zod, `localStorage`, GitHub Actions, GitHub Pages, Bun


## 🧪 Critérios de aceitação

- [ ] Uma pessoa entra só com o nome, avalia um produto e vê a avaliação depois de recarregar a página
- [ ] Em outro navegador, essa avaliação não aparece
- [ ] Depois de sair, o nome e as avaliações não estão mais no `localStorage`
- [ ] Durante o uso, nenhum pedido é feito ao Supabase, ao Groq ou à plataforma
- [ ] Abrir ou recarregar o endereço de um produto funciona, e um endereço inexistente mostra a página de erro do Laço
- [ ] A plataforma na Vercel continua funcionando como antes
- [ ] Todas as páginas passam no axe-core (A, AA e AAA) e funcionam com teclado e com zoom de 400%


## ✨ Resultado esperado

Pessoas experimentam o Laço em poucos segundos, sem criar conta, e conhecem a plataforma completa se quiserem.
