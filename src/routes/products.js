const express = require('express');
const router = express.Router();
const {
  listarProdutos,
  buscarProduto,
  sincronizar,
  atualizarPreco,
  atualizarEstoque,
} = require('../controllers/productController');

// GET /products — Listar todos os produtos
router.get('/', listarProdutos);

// GET /products/:mlItemId — Buscar produto por ID do ML
router.get('/:mlItemId', buscarProduto);

// POST /products/sync/:mlItemId — Sincronizar produto com ML
router.post('/sync/:mlItemId', sincronizar);

// PATCH /products/:mlItemId/preco — Atualizar preço
router.patch('/:mlItemId/preco', atualizarPreco);

// PATCH /products/:mlItemId/estoque — Atualizar estoque
router.patch('/:mlItemId/estoque', atualizarEstoque);

module.exports = router;
