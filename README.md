# 🛒 ML/MP Integration API

API Node.js para integração com **Mercado Livre** e **Mercado Pago**, com
armazenamento no **Supabase**. Recebe webhooks, sincroniza produtos e
gerencia pedidos automaticamente.

---

## 🧱 Tecnologias

| Tecnologia      | Uso                              |
|-----------------|----------------------------------|
| Node.js         | Runtime principal                |
| Express         | Framework HTTP                   |
| Supabase        | Banco de dados (PostgreSQL)      |
| Axios           | Requisições para APIs externas   |
| Helmet          | Segurança de headers HTTP        |
| Morgan          | Logger de requisições            |
| dotenv          | Variáveis de ambiente            |

---

## 📁 Estrutura do Projeto

```
src/
├── config/
│   └── database.js          # Conexão com Supabase
├── controllers/
│   ├── webhookController.js # Handlers dos webhooks ML/MP
│   ├── orderController.js   # Handlers de pedidos
│   └── productController.js # Handlers de produtos
├── routes/
│   ├── webhook.js           # Rotas /webhooks
│   ├── orders.js            # Rotas /orders
│   └── products.js          # Rotas /products
├── services/
│   ├── orderService.js      # Lógica de negócio de pedidos
│   ├── productService.js    # Lógica de negócio de produtos
│   ├── mlService.js         # Integração com API do ML
│   └── mpService.js         # Integração com API do MP
├── app.js                   # Configuração do Express
└── server.js                # Entrada da aplicação
```

---

## ⚙️ Configuração

### 1. Clonar o repositório

```bash
git clone https://github.com/seu-usuario/seu-repositorio.git
cd seu-repositorio
```

### 2. Instalar dependências

```bash
npm install
```

### 3. Configurar variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
# Servidor
PORT=3000
NODE_ENV=development

# Supabase
SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_KEY=sua_service_role_key

# Mercado Livre
ML_APP_ID=seu_app_id
ML_SECRET_KEY=seu_secret_key
ML_REDIRECT_URI=https://seu-dominio.com/auth/callback
ML_ACCESS_TOKEN=seu_access_token
ML_REFRESH_TOKEN=seu_refresh_token

# Mercado Pago
MP_ACCESS_TOKEN=seu_access_token_mp
```

### 4. Rodar o projeto

```bash
# Desenvolvimento (com hot reload)
npm run dev

# Produção
npm start
```

---

## 🔗 Endpoints

### 🟢 Health Check

| Método | Rota      | Descrição              |
|--------|-----------|------------------------|
| GET    | `/health` | Verifica status da API |

---

### 📦 Produtos — `/products`

| Método | Rota                          | Descrição                        |
|--------|-------------------------------|----------------------------------|
| GET    | `/products`                   | Lista todos os produtos          |
| GET    | `/products/:mlItemId`         | Busca produto por ID do ML       |
| POST   | `/products/sync/:mlItemId`    | Sincroniza produto com o ML      |
| PATCH  | `/products/:mlItemId/preco`   | Atualiza preço do produto        |
| PATCH  | `/products/:mlItemId/estoque` | Atualiza estoque do produto      |

**Exemplo — Atualizar preço:**
```json
PATCH /products/MLB123456/preco
{
  "preco": 149.90
}
```

**Exemplo — Atualizar estoque:**
```json
PATCH /products/MLB123456/estoque
{
  "quantidade": 50
}
```

---

### 🧾 Pedidos — `/orders`

| Método | Rota                          | Descrição                        |
|--------|-------------------------------|----------------------------------|
| GET    | `/orders`                     | Lista todos os pedidos           |
| GET    | `/orders/:mlOrderId`          | Busca pedido por ID do ML        |
| PATCH  | `/orders/:mlOrderId/status`   | Atualiza status manualmente      |

**Exemplo — Atualizar status:**
```json
PATCH /orders/123456789/status
{
  "status": "shipped"
}
```

---

### 🔔 Webhooks — `/webhooks`

| Método | Rota            | Descrição                            |
|--------|-----------------|--------------------------------------|
| POST   | `/webhooks/ml`  | Recebe notificações do Mercado Livre |
| POST   | `/webhooks/mp`  | Recebe notificações do Mercado Pago  |

> ⚠️ Configure as URLs de webhook no painel do ML e MP apontando para
> `https://seu-dominio.com/webhooks/ml` e `/webhooks/mp`.

---

## 🗄️ Tabelas no Supabase

### `pedidos`

| Coluna         | Tipo      | Descrição                    |
|----------------|-----------|------------------------------|
| id             | uuid      | Chave primária               |
| ml_order_id    | text      | ID do pedido no ML           |
| status         | text      | Status atual do pedido       |
| comprador      | jsonb     | Dados do comprador           |
| itens          | jsonb     | Itens do pedido              |
| total          | numeric   | Valor total                  |
| created_at     | timestamp | Data de criação              |
| updated_at     | timestamp | Data de atualização          |

### `produtos`

| Coluna         | Tipo      | Descrição                    |
|----------------|-----------|------------------------------|
| id             | uuid      | Chave primária               |
| ml_item_id     | text      | ID do item no ML             |
| titulo         | text      | Título do produto            |
| preco          | numeric   | Preço atual                  |
| quantidade     | integer   | Estoque disponível           |
| status         | text      | Status do anúncio            |
| dados_ml       | jsonb     | Dados completos do ML        |
| created_at     | timestamp | Data de criação              |
| updated_at     | timestamp | Data de atualização          |

---

## 📜 Scripts disponíveis

```bash
npm start       # Inicia em produção
npm run dev     # Inicia com nodemon (hot reload)
npm test        # Roda os testes
```

---

## 🚀 Deploy (Railway / Render / VPS)

1. Configure as variáveis de ambiente na plataforma
2. Aponte o comando de start para `npm start`
3. Configure as URLs de webhook no painel do ML e MP
4. Verifique o health check em `/health`

---

## 🛡️ Licença

MIT © 2026
