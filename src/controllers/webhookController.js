const { processarPedidoML, processarPagamentoMP } = require('../services/orderService');

// Receber webhook do Mercado Livre
const webhookML = async (req, res) => {
  try {
    const { topic, resource } = req.body;

    console.log(`📩 Webhook ML recebido — topic: ${topic} | resource: ${resource}`);

    if (!topic || !resource) {
      return res.status(400).json({ error: '❌ Dados inválidos no webhook' });
    }

    if (topic === 'orders_v2') {
      // Extrai o ID do pedido do resource (ex: /orders/123456)
      const mlOrderId = resource.split('/').pop();
      await processarPedidoML(mlOrderId);
      return res.status(200).json({ message: '✅ Pedido processado com sucesso' });
    }

    if (topic === 'payments') {
      // Extrai o ID do pagamento do resource (ex: /payments/123456)
      const pagamentoId = resource.split('/').pop();
      await processarPagamentoMP(pagamentoId);
      return res.status(200).json({ message: '✅ Pagamento processado com sucesso' });
    }

    // Topic não tratado — responde 200 para o ML não reenviar
    return res.status(200).json({ message: `⚠️ Topic '${topic}' não tratado` });
  } catch (error) {
    console.error('❌ Erro no webhookML:', error.message);
    return res.status(500).json({ error: 'Erro interno ao processar webhook' });
  }
};

// Receber webhook do Mercado Pago
const webhookMP = async (req, res) => {
  try {
    const { type, data } = req.body;

    console.log(`📩 Webhook MP recebido — type: ${type} | data:`, data);

    if (!type || !data?.id) {
      return res.status(400).json({ error: '❌ Dados inválidos no webhook' });
    }

    if (type === 'payment') {
      await processarPagamentoMP(data.id);
      return res.status(200).json({ message: '✅ Pagamento MP processado com sucesso' });
    }

    return res.status(200).json({ message: `⚠️ Type '${type}' não tratado` });
  } catch (error) {
    console.error('❌ Erro no webhookMP:', error.message);
    return res.status(500).json({ error: 'Erro interno ao processar webhook MP' });
  }
};

module.exports = { webhookML, webhookMP };
