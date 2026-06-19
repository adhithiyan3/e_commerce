import { defineStore } from 'pinia';
import api from '../services/api';
import { useAuthStore } from './auth';

export const useWishlistStore = defineStore('wishlist', {
  state: () => ({
    items: [],
    loading: false,
    error: null
  }),

  actions: {
    async fetchWishlist() {
      const auth = useAuthStore();
      if (!auth.isAuthenticated) return;
      this.loading = true;
      try {
        const res = await api.get('/wishlist');
        this.items = res.data.data.wishlist || [];
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to fetch wishlist';
      } finally {
        this.loading = false;
      }
    },

    async toggleWishlist(productId) {
      const auth = useAuthStore();
      if (!auth.isAuthenticated) return false;

      const exists = this.items.some(item => item.product_id === productId);
      this.loading = true;
      try {
        if (exists) {
          const res = await api.delete(`/wishlist/${productId}`);
          this.items = res.data.data.wishlist || [];
        } else {
          const res = await api.post('/wishlist', { product_id: productId });
          this.items = res.data.data.wishlist || [];
        }
        return true;
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to update wishlist';
        return false;
      } finally {
        this.loading = false;
      }
    },

    isInWishlist(productId) {
      return this.items.some(item => item.product_id === productId);
    }
  }
});
