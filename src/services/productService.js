const supabase = require('../config/database');
const { getProdutoById, atualizarPreco, atualizarEstoque } = require('./mlService');

// Buscar todos os produtos do banco
const getTodosProdutos = async () => {
  try {
    const { data, error } = await supabase
      .from('produtos')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw new Error(`❌ Erro ao buscar produtos: ${error.message}`);
    return data;
  } catch (error) {
    console.error('❌ Erro em getTodosProdutos:', error.message);
    throw error;
  }
};

// Buscar produto por ID no banco
const getProdutoByMlId = async (mlItemId) => {
  try {
    const { data, error } = await supabase
      .from('produtos')
      .select('*')
      .eq('ml_item_id', mlItemId)
      .single();

    if (error && error.code !== 'PGRST116') {
      throw new Error(`❌ Erro ao buscar produto: ${error.message}`);
    }

    return data || null;
  } catch (error) {
    console.error('❌ Erro em getProdutoByMlId:', error.message);
    throw error;
  }
};

// Salvar ou atualizar produto no banco
const salvarProduto = async (dadosProduto) => {
  try {
    const existente = await getProdutoByMlId(dadosProduto.ml_item_id);

    if (existente) {
      const { data, error } = await supabase
        .from('produtos')
        .update({ ...dadosProduto, updated_at: new Date().toISOString() })
        .eq('ml_item_id', dadosProduto.ml_item_id)
        .select()
        .single();

      if (error) throw new Error(`❌ Erro ao atualizar produto: ${error.message}`);
      return data;
    }

    const { data, error } = await supabase
      .from('produtos')
      .insert([{ ...dadosProduto, created_at: new Date().toISOString(), updated_at: new Date().toISOString() }])
      .select()
      .single();

    if (error) throw new Error(`❌ Erro ao inserir produto: ${error.message}`);
    return data;
  } catch (error) {
    console.error('❌ Erro em salvarProduto:', error.message);
    throw error;
  }
};

// Sincronizar produto com a API do ML
const sincronizarProduto = async (mlItemId) => {
  try {
    const produtoML = await getProdutoById(mlItemId);

    const dadosProduto = {
      ml_item_id: produtoML.id,
      titulo: produtoML.title,
      preco: produtoML.price,
      estoque: produtoML.available_quantity,
      status: produtoML.status,
      thumbnail: produtoML.thumbnail,
      permalink: produtoML.permalink,
    };

    return await salvarProduto(dadosProduto);
  } catch (error) {
    console.error(`❌ Erro ao sincronizar produto ${mlItemId}:`, error.message);
    throw error;
  }
};

// Atualizar preço no ML e no banco
const atualizarPrecoProduto = async (mlItemId, novoPreco) => {
  try {
    await atualizarPreco(mlItemId, novoPreco);

    const { data, error } = await supabase
      .from('produtos')
      .update({ preco: novoPreco, updated_at: new Date().toISOString() })
      .eq('ml_item_id', mlItemId)
      .select()
      .single();

    if (error) throw new Error(`❌ Erro ao atualizar preço no banco: ${error.message}`);
    return data;
  } catch (error) {
    console.error(`❌ Erro em atualizarPrecoProduto ${mlItemId}:`, error.message);
    throw error;
  }
};

// Atualizar estoque no ML e no banco
const atualizarEstoqueProduto = async (mlItemId, quantidade) => {
  try {
    await atualizarEstoque(mlItemId, quantidade);

    const { data, error } = await supabase
      .from('produtos')
      .update({ estoque: quantidade, updated_at: new Date().toISOString() })
      .eq('ml_item_id', mlItemId)
      .select()
      .single();

    if (error) throw new Error(`❌ Erro ao atualizar estoque no banco: ${error.message}`);
    return data;
  } catch (error) {
    console.error(`❌ Erro em atualizarEstoqueProduto ${mlItemId}:`, error.message);
    throw error;
  }
};

module.exports = {
  getTodosProdutos,
  getProdutoByMlId,
  salvarProduto,
  sincronizarProduto,
  atualizarPrecoProduto,
  atualizarEstoqueProduto,
};
