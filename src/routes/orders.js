const express = require('express');
const router = express.Router();
const {
  listarPedidos,
  buscarPedido,
  atualizarStatus,
} = require('../controllers/orderController');

// GET /orders — Listar todos os pedidos
router.get('/', listarPedidos);

// GET /orders/:mlOrderId — Buscar pedido por ID do ML
router.get('/:mlOrderId', buscarPedido);

// PATCH /orders/:mlOrderId/status — Atualizar status manualmente
router.patch('/:mlOrderId/status', atualizarStatus);

module.exports = router;

