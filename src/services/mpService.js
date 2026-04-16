const axios = require('axios');

const MP_BASE_URL = 'https://api.mercadopago.com';

const mpApi = axios.create({
  baseURL: MP_BASE_URL,
  timeout: 10000,
});

// Interceptor para adicionar token automaticamente
mpApi.interceptors.request.use((config) => {
  const token = process.env.MP_ACCESS_TOKEN;
  if (!token) {
    throw new Error('❌ MP_ACCESS_TOKEN não definido no .env');
  }
  config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Interceptor para tratar erros da API
mpApi.interceptors.response.use(
  (response) => response,
  (error) => {
    const msg = error.response?.data?.message || error.message;
    console.error(`❌ Erro na API MP: ${msg}`);
    return Promise.reject(error);
  }
);

// Buscar pagamento por ID
const getPagamentoById = async (pagamentoId) => {
  try {
    const response = await mpApi.get(`/v1/payments/${pagamentoId}`);
    return response.data;
  } catch (error) {
    console.error(`❌ Erro ao buscar pagamento ${pagamentoId}:`, error.message);
    throw error;
  }
};

// Buscar status do pagamento
const getStatusPagamento = async (pagamentoId) => {
  try {
    const pagamento = await getPagamentoById(pagamentoId);
    return {
      id: pagamento.id,
      status: pagamento.status,
      statusDetail: pagamento.status_detail,
      valor: pagamento.transaction_amount,
    };
  } catch (error) {
    console.error(`❌ Erro ao buscar status do pagamento ${pagamentoId}:`, error.message);
    throw error;
  }
};

// Buscar merchant order por ID
const getMerchantOrder = async (orderId) => {
  try {
    const response = await mpApi.get(`/merchant_orders/${orderId}`);
    return response.data;
  } catch (error) {
    console.error(`❌ Erro ao buscar merchant order ${orderId}:`, error.message);
    throw error;
  }
};

module.exports = {
  getPagamentoById,
  getStatusPagamento,
  getMerchantOrder,
};
