import { create } from 'zustand';
import axiosInstance from '../api/axiosInstance';

const savedUser = localStorage.getItem('rv_user');
const savedToken = localStorage.getItem('rv_token');

export const useAuthStore = create((set) => ({
  user: savedUser ? JSON.parse(savedUser) : null,
  token: savedToken || null,
  isAuthenticated: Boolean(savedToken && savedUser),
  loading: false,
  error: null,

  login: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const res = await axiosInstance.post('/auth/login', {
        email: email.trim(),
        password,
      });
      localStorage.setItem('rv_token', res.data.token);
      localStorage.setItem('rv_user', JSON.stringify(res.data.user));
      set({
        user: res.data.user,
        token: res.data.token,
        isAuthenticated: true,
        loading: false,
      });
      return { ok: true, user: res.data.user };
    } catch (err) {
      const msg = err.response?.data?.message || 'Sign in failed.';
      set({ loading: false, error: msg });
      return { ok: false, message: msg };
    }
  },

  register: async ({ name, email, password, role = 'User' }) => {
    set({ loading: true, error: null });
    try {
      const res = await axiosInstance.post('/auth/register', {
        name: name.trim(),
        email: email.trim(),
        password,
        role,
      });
      set({ loading: false });
      return {
        ok: true,
        message: res.data.message || 'Account created successfully. Please sign in.',
      };
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed.';
      set({ loading: false, error: msg });
      return { ok: false, message: msg };
    }
  },

  verifySession: async () => {
    const token = localStorage.getItem('rv_token');
    if (!token) {
      set({ user: null, token: null, isAuthenticated: false, loading: false });
      return;
    }
    set({ loading: true });
    try {
      const res = await axiosInstance.get('/auth/me');
      localStorage.setItem('rv_user', JSON.stringify(res.data.user));
      set({
        user: res.data.user,
        token,
        isAuthenticated: true,
        loading: false,
      });
    } catch {
      localStorage.removeItem('rv_token');
      localStorage.removeItem('rv_user');
      set({ user: null, token: null, isAuthenticated: false, loading: false });
    }
  },

  logout: () => {
    localStorage.removeItem('rv_token');
    localStorage.removeItem('rv_user');
    set({ user: null, token: null, isAuthenticated: false, error: null });
  },

  clearError: () => set({ error: null }),
}));