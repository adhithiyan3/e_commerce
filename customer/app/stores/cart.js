import { defineStore } from 'pinia';
import api from '../services/api';
import { useAuthStore } from './auth';

export const useCartStore = defineStore('cart', {
  state: () => ({
    cart: {
      items: [],
      totalAmount: 0,
      totalItems: 0
    },
    buyNowItem: null,
    loading: false,
    error: null
  }),

  actions: {
    async fetchCart() {
      const auth = useAuthStore();
      if (!auth.isAuthenticated) return;
      this.loading = true;
      try {
        const res = await api.get('/cart');
        this.cart = res.data.data.cart;
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to fetch cart';
      } finally {
        this.loading = false;
      }
    },

    async addToCart(productId, quantity = 1) {
      const auth = useAuthStore();
      if (!auth.isAuthenticated) {
        // Redirect or alert in UI
        return false;
      }
      this.loading = true;
      try {
        const res = await api.post('/cart/items', { product_id: productId, quantity });
        this.cart = res.data.data.cart;
        return true;
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to add item';
        return false;
      } finally {
        this.loading = false;
      }
    },

    async updateQuantity(itemId, quantity) {
      this.loading = true;
      try {
        const res = await api.put(`/cart/items/${itemId}`, { quantity });
        this.cart = res.data.data.cart;
        return true;
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to update quantity';
        return false;
      } finally {
        this.loading = false;
      }
    },

    async removeItem(itemId) {
      this.loading = true;
      try {
        const res = await api.delete(`/cart/items/${itemId}`);
        this.cart = res.data.data.cart;
        return true;
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to remove item';
        return false;
      } finally {
        this.loading = false;
      }
    },

    async clearCart() {
      this.loading = true;
      try {
        const res = await api.delete('/cart');
        this.cart = res.data.data.cart;
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to clear cart';
      } finally {
        this.loading = false;
      }
    },

    setBuyNowItem(product, quantity = 1) {
      this.buyNowItem = { product, quantity };
    },

    clearBuyNowItem() {
      this.buyNowItem = null;
    },

    resetCart() {
      this.cart = {
        items: [],
        totalAmount: 0,
        totalItems: 0
      };
      this.buyNowItem = null;
    }
  }
});
