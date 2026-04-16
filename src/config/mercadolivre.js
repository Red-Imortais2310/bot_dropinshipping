const axios = require('axios');

const ML_BASE_URL = 'https://api.mercadolibre.com';

const getAuthHeaders = () => {
  const token = process.env.ML_ACCESS_TOKEN;

  if (!token) {
    throw new Error('❌ ML_ACCESS_TOKEN não definido no .env');
  }

  return {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  };
};

const mlApi = axios.create({
  baseURL: ML_BASE_URL,
  timeout: 10000,
});

// Interceptor para adicionar token automaticamente
mlApi.interceptors.request.use((config) => {
  const token = process.env.ML_ACCESS_TOKEN;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interceptor para tratar erros da API
mlApi.interceptors.response.use(
  (response) => response,
  (error) => {
    const msg = error.response?.data?.message || error.message;
    console.error(`❌ Erro na API ML: ${msg}`);
    return Promise.reject(error);
  }
);

module.exports = { mlApi, getAuthHeaders, ML_BASE_URL };
