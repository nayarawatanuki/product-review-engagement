# ⚡ Importação de produtos com n8n

O workflow `import-products.json` roda todo dia à meia-noite. Ele lê os [mais vendidos em Beleza da Amazon](https://www.amazon.com.br/gp/bestsellers/beauty) e cadastra no Laço os produtos que ainda não foram enviados.


## ▶️ Como usar

1. Com o Docker aberto, inicie o n8n:

   ```bash
   docker run -d --name n8n --restart unless-stopped \
     -p 127.0.0.1:5678:5678 \
     -e GENERIC_TIMEZONE=America/Sao_Paulo \
     -e TZ=America/Sao_Paulo \
     -v n8n_data:/home/node/.n8n \
     n8nio/n8n
   ```

2. Inicie o Laço na porta 3000.
3. Em `http://localhost:5678`, crie um workflow, cole nele o conteúdo do JSON e selecione **Execute**.
4. Selecione **Publish** para ativar a execução diária. O computador, o Docker e o Laço precisam estar ligados à meia-noite.


## 🔄 O que mudou em relação à aula

- **Página e seletores:** as classes `dcl-*` da aula não existem mais na Amazon.
- **Link do produto:** é montado com o código do produto (`/dp/<código>`), porque o link da página é relativo e cheio de parâmetros de rastreamento.
- **Repetição:** produtos já enviados não são cadastrados de novo. O histórico fica no n8n, então se perde se o volume `n8n_data` for apagado ou o workflow for recriado.
- **Laço fora do ar:** o fluxo para antes de marcar qualquer produto como enviado.


## ⚠️ Limites

- Se a Amazon mudar a página, o nó "Montar produtos" falha com um aviso. Nesse caso, atualize os seletores em "Extrair produtos".
- Se um cadastro falhar depois de três tentativas, os produtos que faltavam não são reenviados. Para tentar de novo, limpe o histórico do nó "Só produtos novos".
- Ler páginas da Amazon serve para estudo. Para uso comercial, use a API oficial de afiliados.
- Com `PRODUCTS_ADMIN_KEY` configurada, como em produção, o nó "Cadastrar no Laço" precisa enviar o header `x-admin-key`.
