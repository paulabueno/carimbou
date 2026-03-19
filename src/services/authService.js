import api from './api';

/**
 * Register a new user.
 * @param {{ name: string, email: string, password: string }} data
 * @returns {Promise<{ user: object, token: string }>}
 */
export async function register({ name, email, password }) {
  if (!name || !name.trim()) throw new Error('Informe seu nome.');
  if (!email || !email.trim()) throw new Error('Informe seu e-mail.');
  if (!isValidEmail(email)) throw new Error('E-mail inválido.');
  if (!password || password.length < 6) throw new Error('A senha deve ter pelo menos 6 caracteres.');

  const { data } = await api.post('/auth/register', {
    name: name.trim(),
    email: email.trim().toLowerCase(),
    password,
  });

  return data;
}

/**
 * Login with email and password.
 * @param {{ email: string, password: string }} data
 * @returns {Promise<{ user: object, token: string }>}
 */
export async function login({ email, password }) {
  if (!email || !email.trim()) throw new Error('Informe seu e-mail.');
  if (!password) throw new Error('Informe sua senha.');

  const { data } = await api.post('/auth/login', {
    email: email.trim().toLowerCase(),
    password,
  });

  return data;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
