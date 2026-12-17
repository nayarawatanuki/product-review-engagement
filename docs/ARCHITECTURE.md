# 🏗️ Arquitetura do projeto


## 🌱 Pilares

- **Qualidade de código e componentização:** Escrever código claro, com nomes descritivos e responsabilidades bem definidas. Reutilizar componentes e lógica compartilhada quando houver um uso comum.
- **Acessibilidade:** Atender a todos os critérios aplicáveis da WCAG 2.2 em todos os níveis (A, AA e AAA) e a todos os requisitos e recomendações da ABNT NBR 17225. As regras e exceções ficam em `docs/DESIGN.md`. Combinar verificações automatizadas com testes manuais de contraste, navegação por teclado, foco e uso com leitor de tela. Registrar os critérios validados e os que ainda precisam de verificação. [W3C — WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [ABNT — NBR 17225](https://abnt.org.br/lancamento-da-abnt-nbr-17225/) · [Tudo é Acessibilidade — material de apoio](https://www.tudoeacessibilidade.com.br/)
- **Segurança e privacidade:** Validar entradas no servidor, verificar permissões antes de consultar ou alterar dados e manter credenciais fora do repositório e do código enviado ao navegador. Revisar código, dependências e configurações, corrigir as causas dos problemas encontrados e registrar verificações pendentes. [Datadog Code Security — referência complementar](https://docs.datadoghq.com/security/code_security/)
- **Desempenho das consultas:** Buscar apenas os dados necessários e manter as consultas legíveis. Quando houver necessidade de otimização, comparar os planos de execução e medir o impacto sobre leitura, escrita e armazenamento antes de adotar índices ou materialização. [PostgreSQL — Uso do EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)


## 🖥️ Front-end

Tecnologias previstas para esta camada.

- TypeScript: Linguagem principal de desenvolvimento, com tipagem estática
- Next.js: Framework para criação e gestão de interfaces
- React.js: Biblioteca para criação e componentização de interfaces
- Biome: Validação/formatação/correção de código (Lint)
- Tailwind CSS: Estilização
- date-fns: Manipulação de data/hora
- shadcn/ui: Componentização base (design system)
- React Query: Criação e gestão de queries para ler dados da API e mutations para alterar dados.


## ⚙️ Back-end

Tecnologias previstas para esta camada.

- TypeScript: Linguagem principal de desenvolvimento, com tipagem estática
- Next.js: Framework para criação de APIs
- bcrypt: Geração de salt + hash da senha ([bcrypt](https://www.npmjs.com/package/bcrypt))
- Mastra.ai: Criação e customização de agentes internos
- tRPC: Gestão de endpoints


## 🗄️ Banco de dados

- Supabase: PostgreSQL


## ☁️ Infraestrutura

- Vercel: Hospedar tanto o servidor (API) quanto cliente (SPA), na região do banco (`gru1`, São Paulo)
- GitHub Pages: Hospedar a vitrine, o mesmo app em versão estática, com dados fixos e `localStorage`


## ⚡ Automação

- n8n: Criação de fluxos automatizados (`n8n/README.md`)
