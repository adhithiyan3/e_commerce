<template>
  <nav class="bg-white border-b border-slate-200 sticky top-0 z-50">
    <div class="container mx-auto px-4">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <NuxtLink to="/" class="flex-shrink-0 flex items-center">
          <span class="text-2xl font-black bg-gradient-to-r from-indigo-600 to-indigo-400 bg-clip-text text-transparent">E-Commerce</span>
        </NuxtLink>

        <!-- Search Bar -->
        <div class="flex-1 max-w-lg mx-8 hidden md:block">
          <form @submit.prevent="handleSearch" class="relative">
            <input 
              v-model="searchQuery"
              type="text" 
              placeholder="Search products..." 
              class="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm transition-all"
            />
            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg class="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </form>
        </div>

        <!-- Links & Cart -->
        <div class="flex items-center space-x-6">
          <NuxtLink to="/products" class="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Products</NuxtLink>
          <ClientOnly>
            <NuxtLink v-if="authStore.isAuthenticated" to="/orders" class="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Orders</NuxtLink>
            
            <!-- Wishlist -->
            <NuxtLink to="/wishlist" class="relative text-slate-600 hover:text-indigo-600 transition-colors">
              <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              <span v-if="wishlistStore.items.length" class="absolute -top-2 -right-2 bg-indigo-600 text-white rounded-full text-2xs w-5 h-5 flex items-center justify-center font-bold">
                {{ wishlistStore.items.length }}
              </span>
            </NuxtLink>

            <!-- Cart -->
            <NuxtLink to="/cart" class="relative text-slate-600 hover:text-indigo-600 transition-colors">
              <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span v-if="cartStore.cart?.totalItems" class="absolute -top-2 -right-2 bg-indigo-600 text-white rounded-full text-2xs w-5 h-5 flex items-center justify-center font-bold">
                {{ cartStore.cart.totalItems }}
              </span>
            </NuxtLink>

            <!-- User Auth Actions -->
            <div v-if="authStore.isAuthenticated" class="relative flex items-center space-x-4">
              <NuxtLink to="/profile" class="text-sm font-medium text-slate-700 hover:text-indigo-600 transition-colors flex items-center space-x-1">
                <span>Hi, {{ authStore.user?.name?.split(' ')[0] }}</span>
              </NuxtLink>
              <button @click="handleLogout" class="text-sm font-medium text-slate-500 hover:text-rose-600 transition-colors">
                Logout
              </button>
            </div>
            <div v-else class="flex items-center space-x-4">
              <NuxtLink to="/auth/login" class="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Login</NuxtLink>
              <NuxtLink to="/auth/register" class="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-sm">Register</NuxtLink>
            </div>
          </ClientOnly>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useCartStore } from '../stores/cart';
import { useWishlistStore } from '../stores/wishlist';
import { useToast } from '../composables/useToast';

const authStore = useAuthStore();
const cartStore = useCartStore();
const wishlistStore = useWishlistStore();
const toast = useToast();

const searchQuery = ref('');

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    navigateTo({ path: '/products', query: { search: searchQuery.value } });
  }
};

const handleLogout = () => {
  authStore.logout();
  cartStore.resetCart();
  wishlistStore.$reset();
  toast.success('Logged out successfully.');
  navigateTo('/');
};
</script>

<style scoped>
.text-2xs {
  font-size: 0.65rem;
  line-height: 1rem;
}
</style>
