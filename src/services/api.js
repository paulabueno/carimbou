import axios from 'axios';

// Base URL — replace with your actual backend URL
const BASE_URL = process.env.API_URL || 'https://api.carimbou.com.br';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Attach auth token to every request if available
api.interceptors.request.use((config) => {
  return config;
});

// Normalize error responses so callers always get a readable message
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const { status, data } = error.response;
      const message =
        data?.message ||
        data?.error ||
        (status === 409 ? 'Este e-mail já está cadastrado.' :
         status === 422 ? 'Dados inválidos. Verifique os campos.' :
         status >= 500 ? 'Erro no servidor. Tente novamente.' :
         'Erro ao cadastrar. Tente novamente.');
      return Promise.reject(new Error(message));
    }
    if (error.request) {
      return Promise.reject(new Error('Sem conexão com a internet. Verifique sua rede.'));
    }
    return Promise.reject(new Error('Erro inesperado. Tente novamente.'));
  }
);

export default api;
