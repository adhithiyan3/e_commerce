import { defineStore } from 'pinia';
import api from '../services/api';

export const useAuthStore = defineStore('auth', {
  state: () => {
    const tokenCookie = useCookie('token');
    return {
      user: null,
      token: tokenCookie.value || null,
      loading: false,
      error: null
    };
  },

  getters: {
    isAuthenticated: (state) => !!state.token,
    isAdmin: (state) => state.user?.role === 'admin'
  },

  actions: {
    async register(name, email, password, phone) {
      this.loading = true;
      this.error = null;
      try {
        const res = await api.post('/auth/register', { name, email, password, phone });
        this.token = res.data.data.token;
        this.user = res.data.data.user;
        
        const tokenCookie = useCookie('token', { maxAge: 60 * 60 * 24 * 7 });
        tokenCookie.value = this.token;
        
        if (typeof window !== 'undefined') {
          localStorage.setItem('token', this.token);
        }
        return true;
      } catch (err) {
        this.error = err.response?.data?.message || 'Registration failed';
        return false;
      } finally {
        this.loading = false;
      }
    },

    async login(email, password) {
      this.loading = true;
      this.error = null;
      try {
        const res = await api.post('/auth/login', { email, password });
        this.token = res.data.data.token;
        this.user = res.data.data.user;
        
        const tokenCookie = useCookie('token', { maxAge: 60 * 60 * 24 * 7 });
        tokenCookie.value = this.token;

        if (typeof window !== 'undefined') {
          localStorage.setItem('token', this.token);
        }
        return true;
      } catch (err) {
        this.error = err.response?.data?.message || 'Login failed';
        return false;
      } finally {
        this.loading = false;
      }
    },

    async loadUser() {
      if (!this.token) return;
      this.loading = true;
      try {
        const res = await api.get('/auth/me');
        this.user = res.data.data.user;
      } catch (err) {
        this.logout();
      } finally {
        this.loading = false;
      }
    },

    async updateProfile(profileData) {
      this.loading = true;
      try {
        const res = await api.put('/users/profile', profileData);
        this.user = res.data.data.user;
        return true;
      } catch (err) {
        this.error = err.response?.data?.message || 'Update failed';
        return false;
      } finally {
        this.loading = false;
      }
    },

    async changePassword(currentPassword, newPassword) {
      this.loading = true;
      this.error = null;
      try {
        await api.put('/users/change-password', { currentPassword, newPassword });
        return true;
      } catch (err) {
        this.error = err.response?.data?.message || 'Password change failed';
        return false;
      } finally {
        this.loading = false;
      }
    },

    logout() {
      this.user = null;
      this.token = null;
      
      const tokenCookie = useCookie('token');
      tokenCookie.value = null;

      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
      }
    }
  }
});
