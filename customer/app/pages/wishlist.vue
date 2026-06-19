<template>
  <div class="space-y-8">
    <h1 class="text-3xl font-black text-slate-900 flex items-center gap-2">
      <span class="w-1.5 h-8 bg-indigo-600 rounded-full"></span>
      Your Wishlist
    </h1>

    <div v-if="wishlistStore.loading && !wishlistStore.items.length">
      <LoadingSpinner />
    </div>

    <div v-else-if="wishlistStore.items.length === 0" class="max-w-2xl mx-auto">
      <EmptyState title="Your Wishlist is Empty" description="Mark items with a heart to keep track of products you like.">
        <template #icon>
          <svg class="h-8 w-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </template>
        <template #action>
          <NuxtLink to="/products" class="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-sm">
            Discover Products
          </NuxtLink>
        </template>
      </EmptyState>
    </div>

    <div v-else>
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <div 
          v-for="item in wishlistStore.items" 
          :key="item.id"
          class="relative"
        >
          <ProductCard :product="item.product" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useWishlistStore } from '../stores/wishlist';
import LoadingSpinner from '../components/LoadingSpinner.vue';
import EmptyState from '../components/EmptyState.vue';
import ProductCard from '../components/ProductCard.vue';

definePageMeta({
  middleware: 'auth'
});

const wishlistStore = useWishlistStore();

onMounted(() => {
  wishlistStore.fetchWishlist();
});
</script>
