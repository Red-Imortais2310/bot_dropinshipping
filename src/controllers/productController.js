const {
  getTodosProdutos,
  getProdutoByMlId,
  sincronizarProduto,
  atualizarPrecoProduto,
  atualizarEstoqueProduto,
} = require('../services/productService');

// Listar todos os produtos
const listarProdutos = async (req, res) => {
  try {
    const produtos = await getTodosProdutos();
    return res.status(200).json({ total: produtos.length, produtos });
  } catch (error) {
    console.error('❌ Erro em listarProdutos:', error.message);
    return res.status(500).json({ error: 'Erro ao listar produtos' });
  }
};

// Buscar produto por ID do ML
const buscarProduto = async (req, res) => {
  try {
    const { mlItemId } = req.params;

    if (!mlItemId) {
      return res.status(400).json({ error: '❌ mlItemId é obrigatório' });
    }

    const produto = await getProdutoByMlId(mlItemId);

    if (!produto) {
      return res.status(404).json({ error: '❌ Produto não encontrado' });
    }

    return res.status(200).json(produto);
  } catch (error) {
    console.error('❌ Erro em buscarProduto:', error.message);
    return res.status(500).json({ error: 'Erro ao buscar produto' });
  }
};

// Sincronizar produto com a API do ML
const sincronizar = async (req, res) => {
  try {
    const { mlItemId } = req.params;

    if (!mlItemId) {
      return res.status(400).json({ error: '❌ mlItemId é obrigatório' });
    }

    const produto = await sincronizarProduto(mlItemId);

    return res.status(200).json({
      message: '✅ Produto sincronizado com sucesso',
      produto,
    });
  } catch (error) {
    console.error('❌ Erro em sincronizar:', error.message);
    return res.status(500).json({ error: 'Erro ao sincronizar produto' });
  }
};

// Atualizar preço do produto
const atualizarPreco = async (req, res) => {
  try {
    const { mlItemId } = req.params;
    const { preco } = req.body;

    if (!mlItemId || preco === undefined) {
      return res.status(400).json({ error: '❌ mlItemId e preco são obrigatórios' });
    }

    if (typeof preco !== 'number' || preco <= 0) {
      return res.status(400).json({ error: '❌ preco deve ser um número positivo' });
    }

    const produto = await atualizarPrecoProduto(mlItemId, preco);

    return res.status(200).json({
      message: '✅ Preço atualizado com sucesso',
      produto,
    });
  } catch (error) {
    console.error('❌ Erro em atualizarPreco:', error.message);
    return res.status(500).json({ error: 'Erro ao atualizar preço' });
  }
};

// Atualizar estoque do produto
const atualizarEstoque = async (req, res) => {
  try {
    const { mlItemId } = req.params;
    const { quantidade } = req.body;

    if (!mlItemId || quantidade === undefined) {
      return res.status(400).json({ error: '❌ mlItemId e quantidade são obrigatórios' });
    }

    if (!Number.isInteger(quantidade) || quantidade < 0) {
      return res.status(400).json({ error: '❌ quantidade deve ser um número inteiro não negativo' });
    }

    const produto = await atualizarEstoqueProduto(mlItemId, quantidade);

    return res.status(200).json({
      message: '✅ Estoque atualizado com sucesso',
      produto,
    });
  } catch (error) {
    console.error('❌ Erro em atualizarEstoque:', error.message);
    return res.status(500).json({ error: 'Erro ao atualizar estoque' });
  }
};

module.exports = {
  listarProdutos,
  buscarProduto,
  sincronizar,
  atualizarPreco,
  atualizarEstoque,
};
