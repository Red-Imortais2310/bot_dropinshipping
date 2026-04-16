require('dotenv').config();
const express = require('express');
const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rotas
const webhookRoutes = require('./routes/webhook');
const productRoutes = require('./routes/products');

app.use('/webhook', webhookRoutes);
app.use('/products', productRoutes);

// Rota de health check
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Bot de Dropshipping rodando ✅' });
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});
