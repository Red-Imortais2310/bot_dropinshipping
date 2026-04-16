const { mlApi } = require('../config/mercadolivre');

// Buscar produto por ID
const getProdutoById = async (produtoId) => {
  try {
    const response = await mlApi.get(`/items/${produtoId}`);
    return response.data;
  } catch (error) {
    console.error(`❌ Erro ao buscar produto ${produtoId}:`, error.message);
    throw error;
  }
};

// Buscar produtos do vendedor
const getProdutosDoVendedor = async (sellerId) => {
  try {
    const response = await mlApi.get(`/users/${sellerId}/items/search`);
    return response.data;
  } catch (error) {
    console.error(`❌ Erro ao buscar produtos do vendedor ${sellerId}:`, error.message);
    throw error;
  }
};

// Atualizar preço de um produto
const atualizarPreco = async (produtoId, novoPreco) => {
  try {
    const response = await mlApi.put(`/items/${produtoId}`, { price: novoPreco });
    return response.data;
  } catch (error) {
    console.error(`❌ Erro ao atualizar preço do produto ${produtoId}:`, error.message);
    throw error;
  }
};

// Atualizar estoque de um produto
const atualizarEstoque = async (produtoId, quantidade) => {
  try {
    const response = await mlApi.put(`/items/${produtoId}`, {
      available_quantity: quantidade,
    });
    return response.data;
  } catch (error) {
    console.error(`❌ Erro ao atualizar estoque do produto ${produtoId}:`, error.message);
    throw error;
  }
};

// Buscar pedido por ID
const getPedidoById = async (pedidoId) => {
  try {
    const response = await mlApi.get(`/orders/${pedidoId}`);
    return response.data;
  } catch (error) {
    console.error(`❌ Erro ao buscar pedido ${pedidoId}:`, error.message);
    throw error;
  }
};

module.exports = {
  getProdutoById,
  getProdutosDoVendedor,
  atualizarPreco,
  atualizarEstoque,
  getPedidoById,
};
