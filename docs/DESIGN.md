# 🎀 Design do projeto

Identidade visual da **Laço**: delicada, minimalista e profissional, no estilo Pinterest/Notion. Off-white quente, rosa profundo, blush e um laço como marca.


## 🌷 Tema

- Os tokens ficam em `src/styles/theme.css`, a fonte única do visual. Componentes usam as classes do Tailwind ligadas a esses tokens (`bg-primary`, `text-muted-foreground`, `border-input`…) e nunca cores soltas.
- Ao alterar um token, confira o contraste de novo:
    - Texto: no mínimo 7:1; texto grande (a partir de 24px, ou 18,66px em negrito) no mínimo 4,5:1 (WCAG 1.4.6, NBR 5.11.2). Vale também sobre o degradê do painel, medido no ponto mais escuro.
    - Estados de hover e foco não podem reduzir o contraste: o hover do botão principal escurece (`--primary-hover`), nunca clareia.
    - Bordas de componentes interativos (campos, botões com contorno) e indicador de foco: no mínimo 3:1 (WCAG 1.4.11). Use `border-input` para elas; `border-border` é só para divisórias decorativas.
- O vermelho de erro (`--destructive`) tem matiz diferente do rosa da marca. As mensagens de erro também trazem ícone e texto, para não depender só da cor (WCAG 1.4.1).


## ♿ Acessibilidade

Referências obrigatórias, em **todos os níveis**: **WCAG 2.2 A, AA e AAA** e a **ABNT NBR 17225:2025** (Acessibilidade em conteúdo e aplicações web), incluindo os requisitos e as recomendações. Qualquer exceção é registrada aqui, com o motivo.

Como o projeto atende a pontos que já aparecem nas telas:

- **Estrutura (NBR 5.3, 5.4, 5.13.6):** um único `h1` por página; o painel da marca é um `aside` com `h2` próprio e vem antes do `main` no código, na mesma ordem em que aparece na tela (WCAG 1.3.2 e 2.4.3). O leitor de tela pula direto para o formulário pelo marco `main`.
- **Formulários (NBR 5.9):**
    - Campos obrigatórios avisados em texto antes do envio e marcados com `required`.
    - Campos relacionados (nome e sobrenome) agrupados num `fieldset`.
    - Ajuda contextual onde ela evita dúvida (e-mail, senha).
    - "Mostrar senhas" permite conferir o que foi digitado antes do envio.
    - Erros dizem o que está errado e como corrigir, junto ao campo.
- **Mensagens de status (NBR 5.13.8):** estados como "Criando conta…" são anunciados por uma região `aria-live`, sem mover o foco.
- **Leitores de tela:**
    - Uma região `aria-live` fica sempre na página. Vazia, é escondida com `sr-only`, nunca com `hidden`, que a tiraria da árvore de acessibilidade.
    - Listas sem marcador levam `role="list"`. Sem isso, o Safari com VoiceOver deixa de anunciá-las como listas.
    - O `id` de um elemento da página de um produto inclui o código do produto. O Next.js mantém as páginas visitadas escondidas no mesmo documento, e `id` repetido pode dar a uma seção o nome de outro produto.
    - O `main` recebe foco (`tabIndex={-1}`) para que os links de atalho movam o foco, não só a rolagem. É o único elemento sem indicador de foco, porque não é um controle.
- **Área de acionamento (NBR 5.8.6):** todo elemento interativo tem no mínimo 44 × 44px. Em caixas de seleção, o rótulo envolve o campo e forma o alvo.
- **Texto (NBR 5.12):**
    - Entrelinha mínima de 1,5. O tema já define isso para `text-xs` e `text-sm`.
    - Blocos de texto alinhados à esquerda; nada de texto centralizado.
    - Linhas de no máximo 80 caracteres.
    - Sem abreviações: escreva "por exemplo", não "ex.".
- **Telas menores que 1024px:** tudo na vertical. O painel da marca ocupa a primeira tela, com um link para o formulário, que ocupa a seguinte. No celular, os cards ilustrativos do painel ficam ocultos para o link caber na primeira tela. Páginas de resultado, como "Conta criada", mostram só o próprio conteúdo (`data-skip-intro`).
- **Espaçamento e zoom (NBR 5.10.4 e 5.12.7):** nada é cortado nem gera rolagem horizontal com o espaçamento de texto ampliado, em 320px de largura ou com zoom de até 400%.
- **Movimento (NBR 5.15.2):** com "reduzir movimento" ativado no sistema, transições e animações são desligadas.
- **Idioma (NBR 5.13.3):** todo texto visível está em pt-BR, inclusive a página 404, que substitui a padrão do Next.

**Validação:** antes de cada entrega, rode o axe-core com as tags `wcag2a`, `wcag2aa`, `wcag2aaa`, `wcag21*`, `wcag22*` e `best-practice` em todas as páginas e estados (vazio, com erros, enviando). Depois, confira à mão o que ele não consegue medir, como texto sobre degradê.


## ✍️ Tipografia

- Títulos: Fraunces (`font-heading`), uma serifa suave
- Texto e interface: Geist (`font-sans`)


## ⌨️ Foco e espaçamento

- O foco pelo teclado usa um único indicador do tema para todos os elementos interativos: contorno rosa de 2px, afastado 3px do elemento. Ele é definido em `theme.css` e não deve ser removido nem substituído em componentes.
- Nenhuma borda ou anel de foco encosta na borda da tela ou da janela. Layouts mantêm um respiro lateral mínimo de 20px (`px-5`).


## 📝 Textos da interface

Tom corporativo: claro, objetivo e sem margem para ambiguidade. Sem gírias, exclamações ou promessas ("em breve").

- **Rótulos:** substantivos curtos, sem verbo no imperativo (`Nome`, `E-mail`, `Confirmar senha`).
- **Botões e links de ação:** verbo no infinitivo que descreve o resultado (`Criar conta`, `Acessar a plataforma`). O título da página repete a ação.
- **Dicas:** a regra, sem rodeio (`Mínimo de 8 caracteres.`).
- **Erro de campo vazio:** `Informe seu <campo>.`
- **Erro de formato ou limite:** diga a regra e o limite exato (`O e-mail deve ter no máximo 254 caracteres.`). Se o limite não puder ser expresso com precisão para quem digita, não cite número: diga o que fazer (`Use uma senha mais curta.`).
- **Erro do servidor:** diga o que falhou e o próximo passo (`Não foi possível concluir o cadastro. Tente novamente em alguns instantes.`). Nunca exponha detalhes técnicos.
- **Mesmo termo para a mesma coisa** em toda a interface: `e-mail` (minúsculo e com hífen no meio da frase), `senha`, `conta`, `plataforma`.

## 🧩 Componentes

- Base: shadcn/ui (`src/components/ui`), mantido como o CLI gera. Exceções no `button.tsx`, que devem ser reaplicadas se o componente for atualizado pelo CLI:
    - A variante `outline` usa `border-input` em vez de `border-border`, para a borda atingir 3:1.
    - A variante `default` usa `hover:bg-primary-hover` em vez de `hover:bg-primary/80`, para o hover não reduzir o contraste do texto.
- Exceção no `field.tsx`, também a ser reaplicada: o `Field` não tem `role="group"`. Seria um grupo sem nome em volta de cada campo, um ruído para quem usa leitor de tela.
- Personalização da marca: `src/components/brand` (logo, laço e painel da marca).
- O nome e os textos da marca ficam em `src/config/site.ts`.
