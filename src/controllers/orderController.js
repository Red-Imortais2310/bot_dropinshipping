const {
  criarPedido,
  getPedidoByMlId,
  atualizarStatusPedido,
} = require('../services/orderService');

// Listar todos os pedidos
const listarPedidos = async (req, res) => {
  try {
    const supabase = require('../config/database');

    const { data, error } = await supabase
      .from('pedidos')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw new Error(error.message);

    return res.status(200).json({ total: data.length, pedidos: data });
  } catch (error) {
    console.error('❌ Erro em listarPedidos:', error.message);
    return res.status(500).json({ error: 'Erro ao listar pedidos' });
  }
};

// Buscar pedido por ID do ML
const buscarPedido = async (req, res) => {
  try {
    const { mlOrderId } = req.params;

    if (!mlOrderId) {
      return res.status(400).json({ error: '❌ mlOrderId é obrigatório' });
    }

    const pedido = await getPedidoByMlId(mlOrderId);

    if (!pedido) {
      return res.status(404).json({ error: '❌ Pedido não encontrado' });
    }

    return res.status(200).json(pedido);
  } catch (error) {
    console.error('❌ Erro em buscarPedido:', error.message);
    return res.status(500).json({ error: 'Erro ao buscar pedido' });
  }
};

// Atualizar status manualmente
const atualizarStatus = async (req, res) => {
  try {
    const { mlOrderId } = req.params;
    const { status } = req.body;

    if (!mlOrderId || !status) {
      return res.status(400).json({ error: '❌ mlOrderId e status são obrigatórios' });
    }

    const pedidoAtualizado = await atualizarStatusPedido(mlOrderId, status);

    return res.status(200).json({
      message: '✅ Status atualizado com sucesso',
      pedido: pedidoAtualizado,
    });
  } catch (error) {
    console.error('❌ Erro em atualizarStatus:', error.message);
    return res.status(500).json({ error: 'Erro ao atualizar status' });
  }
};

module.exports = { listarPedidos, buscarPedido, atualizarStatus };
