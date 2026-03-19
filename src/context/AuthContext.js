import React, { createContext, useContext, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as authService from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(false);

  async function signUp(name, email, password) {
    setLoading(true);
    try {
      const result = await authService.register({ name, email, password });
      setUser(result.user);
      setToken(result.token);
      if (result.token) {
        await AsyncStorage.setItem('@carimbou:token', result.token);
      }
      return result;
    } finally {
      setLoading(false);
    }
  }

  async function signIn(email, password) {
    setLoading(true);
    try {
      const result = await authService.login({ email, password });
      setUser(result.user);
      setToken(result.token);
      if (result.token) {
        await AsyncStorage.setItem('@carimbou:token', result.token);
      }
      return result;
    } finally {
      setLoading(false);
    }
  }

  async function signOut() {
    setUser(null);
    setToken(null);
    await AsyncStorage.removeItem('@carimbou:token');
  }

  return (
    <AuthContext.Provider value={{ user, token, loading, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
