const express = require('express');
const router = express.Router();
const { webhookML, webhookMP } = require('../controllers/webhookController');

// POST /webhooks/ml — Receber notificações do Mercado Livre
router.post('/ml', webhookML);

// POST /webhooks/mp — Receber notificações do Mercado Pago
router.post('/mp', webhookMP);

module.exports = router;
