const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const webhookRoutes = require('./routes/webhook');
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');

const app = express();

// ─── Middlewares de Segurança ─────────────────────────────────────────────────
app.use(helmet());
app.use(cors());

// ─── Parsing ──────────────────────────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── Logger ───────────────────────────────────────────────────────────────────
if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

// ─── Rotas ────────────────────────────────────────────────────────────────────
app.use('/webhooks', webhookRoutes);
app.use('/products', productRoutes);
app.use('/orders', orderRoutes);

// ─── Health Check ─────────────────────────────────────────────────────────────
app.get('/health', (req, res) => {
  res.status(200).json({
    status: '✅ Online',
    timestamp: new Date().toISOString(),
    env: process.env.NODE_ENV || 'development',
  });
});

// ─── Rota não encontrada (404) ────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: '❌ Rota não encontrada' });
});

// ─── Handler de erros globais ─────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('❌ Erro global:', err.message);
  res.status(err.status || 500).json({
    error: err.message || 'Erro interno do servidor',
  });
});

module.exports = app;
