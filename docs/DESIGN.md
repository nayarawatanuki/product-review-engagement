# 🎀 Design do projeto

Identidade visual da **Laço**: delicada, minimalista e profissional, no estilo Pinterest/Notion. Off-white quente, rosa profundo, blush e um laço como marca.


## 🌷 Tema

- Os tokens ficam em `src/styles/theme.css`, a fonte única do visual. Componentes usam as classes do Tailwind ligadas a esses tokens (`bg-primary`, `text-muted-foreground`, `border-input`…) e nunca cores soltas.
- Ao alterar um token, confira o contraste de novo:
    - Texto: no mínimo 4.5:1 (WCAG 1.4.3)
    - Bordas de componentes interativos (campos, botões com contorno) e indicador de foco: no mínimo 3:1 (WCAG 1.4.11). Use `border-input` para elas; `border-border` é só para divisórias decorativas.
- O vermelho de erro (`--destructive`) tem matiz diferente do rosa da marca. As mensagens de erro também trazem ícone e texto, para não depender só da cor (WCAG 1.4.1).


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

- Base: shadcn/ui (`src/components/ui`), mantido como o CLI gera. Única exceção: a variante `outline` do `button.tsx` usa `border-input` em vez de `border-border`, para a borda atingir 3:1. Ao atualizar o componente pelo CLI, reaplique essa troca.
- Personalização da marca: `src/components/brand` (logo, laço e painel da marca).
- O nome e os textos da marca ficam em `src/config/site.ts`.
