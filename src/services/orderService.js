const supabase = require('../config/database');
const { getPedidoById } = require('./mlService');
const { getPagamentoById } = require('./mpService');

// Criar pedido no banco
const criarPedido = async (dadosPedido) => {
  try {
    const { data, error } = await supabase
      .from('pedidos')
      .insert([dadosPedido])
      .select()
      .single();

    if (error) throw new Error(`❌ Erro ao criar pedido: ${error.message}`);
    return data;
  } catch (error) {
    console.error('❌ Erro em criarPedido:', error.message);
    throw error;
  }
};

// Buscar pedido no banco por ID do ML
const getPedidoByMlId = async (mlOrderId) => {
  try {
    const { data, error } = await supabase
      .from('pedidos')
      .select('*')
      .eq('ml_order_id', mlOrderId)
      .single();

    if (error && error.code !== 'PGRST116') {
      throw new Error(`❌ Erro ao buscar pedido: ${error.message}`);
    }

    return data || null;
  } catch (error) {
    console.error('❌ Erro em getPedidoByMlId:', error.message);
    throw error;
  }
};

// Atualizar status do pedido
const atualizarStatusPedido = async (mlOrderId, novoStatus) => {
  try {
    const { data, error } = await supabase
      .from('pedidos')
      .update({ status: novoStatus, updated_at: new Date().toISOString() })
      .eq('ml_order_id', mlOrderId)
      .select()
      .single();

    if (error) throw new Error(`❌ Erro ao atualizar status: ${error.message}`);
    return data;
  } catch (error) {
    console.error('❌ Erro em atualizarStatusPedido:', error.message);
    throw error;
  }
};

// Processar pedido vindo do webhook do ML
const processarPedidoML = async (mlOrderId) => {
  try {
    // Busca pedido na API do ML
    const pedidoML = await getPedidoById(mlOrderId);

    const pedidoExistente = await getPedidoByMlId(mlOrderId);

    if (pedidoExistente) {
      // Atualiza status se já existir
      return await atualizarStatusPedido(mlOrderId, pedidoML.status);
    }

    // Monta objeto do pedido
    const novoPedido = {
      ml_order_id: String(pedidoML.id),
      status: pedidoML.status,
      comprador_nome: pedidoML.buyer?.nickname || 'Desconhecido',
      comprador_email: pedidoML.buyer?.email || '',
      valor_total: pedidoML.total_amount,
      itens: JSON.stringify(pedidoML.order_items),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    return await criarPedido(novoPedido);
  } catch (error) {
    console.error('❌ Erro em processarPedidoML:', error.message);
    throw error;
  }
};

// Processar notificação de pagamento do MP
const processarPagamentoMP = async (pagamentoId) => {
  try {
    const pagamento = await getPagamentoById(pagamentoId);

    const mlOrderId = String(pagamento.order?.id);
    if (!mlOrderId) {
      console.warn('⚠️ Pagamento sem order_id associado:', pagamentoId);
      return null;
    }

    const statusMap = {
      approved: 'pago',
      pending: 'pendente',
      rejected: 'recusado',
      cancelled: 'cancelado',
      refunded: 'reembolsado',
    };

    const novoStatus = statusMap[pagamento.status] || pagamento.status;
    return await atualizarStatusPedido(mlOrderId, novoStatus);
  } catch (error) {
    console.error('❌ Erro em processarPagamentoMP:', error.message);
    throw error;
  }
};

module.exports = {
  criarPedido,
  getPedidoByMlId,
  atualizarStatusPedido,
  processarPedidoML,
  processarPagamentoMP,
};
