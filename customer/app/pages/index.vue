<template>
  <div class="space-y-20 pb-20">
    
    <!-- Hero Section -->
    <section class="relative rounded-3xl overflow-hidden bg-slate-900 mt-6 shadow-2xl">
      <div class="absolute inset-0">
        <div class="absolute inset-0 bg-gradient-to-r from-indigo-600/90 to-purple-800/90 mix-blend-multiply z-10"></div>
        <img src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=2070" alt="Hero background" class="w-full h-full object-cover object-center" />
      </div>
      <div class="relative z-20 px-8 py-24 sm:px-16 sm:py-32 lg:px-24 flex flex-col items-start justify-center min-h-[400px]">
        <span class="inline-block py-1 px-3 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold tracking-wider uppercase mb-6 border border-white/30">
          New Collection 2026
        </span>
        <h1 class="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-tight max-w-3xl drop-shadow-lg">
          Discover the Next <br/><span class="text-transparent bg-clip-text bg-gradient-to-r from-teal-200 to-indigo-200">Level of Shopping</span>
        </h1>
        <p class="mt-6 text-lg text-indigo-100 max-w-2xl font-medium drop-shadow-md">
          Explore our handpicked selection of premium products designed to elevate your everyday life. Unbeatable quality, undeniable style.
        </p>
        <div class="mt-10 flex gap-4">
          <NuxtLink to="/products" class="px-8 py-4 bg-white text-indigo-900 rounded-full font-bold shadow-xl hover:bg-indigo-50 hover:scale-105 transition-all duration-300">
            Shop Now
          </NuxtLink>
          <NuxtLink to="/products?featured=true" class="px-8 py-4 bg-black/30 backdrop-blur-md text-white border border-white/30 rounded-full font-bold shadow-xl hover:bg-black/50 transition-all duration-300">
            View Featured
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Categories section -->
    <section class="space-y-10 px-4 sm:px-0">
      <div class="text-center space-y-3">
        <h2 class="text-4xl font-black text-slate-900">Shop by Category</h2>
        <p class="text-slate-500 font-medium">Find exactly what you're looking for</p>
      </div>
      
      <div v-if="loadingCategories" class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
        <div v-for="i in 6" :key="i" class="h-40 bg-white rounded-3xl animate-pulse border border-slate-100 shadow-sm"></div>
      </div>
      <div v-else class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
        <NuxtLink 
          v-for="cat in categories" 
          :key="cat.id" 
          :to="`/products?category_id=${cat.id}`"
          class="group relative bg-white border border-slate-100 p-8 rounded-3xl text-center shadow-sm hover:shadow-xl hover:shadow-indigo-500/10 hover:-translate-y-1 transition-all duration-300 flex flex-col items-center justify-center gap-4 overflow-hidden"
        >
          <div class="absolute inset-0 bg-gradient-to-br from-indigo-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div class="relative w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white group-hover:scale-110 transition-all duration-300 shadow-inner">
            <svg class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
            </svg>
          </div>
          <span class="relative text-sm font-black text-slate-800 group-hover:text-indigo-700 transition-colors">{{ cat.name }}</span>
        </NuxtLink>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="space-y-10 px-4 sm:px-0">
      <div class="flex items-end justify-between border-b border-slate-200 pb-6">
        <div class="space-y-2">
          <h2 class="text-4xl font-black text-slate-900">Featured Products</h2>
          <p class="text-slate-500 font-medium">Handpicked deals just for you</p>
        </div>
        <NuxtLink to="/products?featured=true" class="group flex items-center gap-2 px-5 py-2.5 bg-indigo-50 text-indigo-700 font-bold rounded-full hover:bg-indigo-600 hover:text-white transition-colors duration-300">
          View All
          <svg class="h-4 w-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </NuxtLink>
      </div>
      
      <div v-if="loadingProducts" class="py-12 flex justify-center">
        <LoadingSpinner class="w-12 h-12 text-indigo-600" />
      </div>
      <ProductGrid v-else :products="featuredProducts" class="mt-8" />
    </section>

    <!-- Newsletter / Promo Section -->
    <section class="bg-gradient-to-br from-slate-900 to-indigo-950 rounded-3xl p-12 lg:p-20 text-center shadow-2xl relative overflow-hidden">
      <div class="absolute -top-24 -right-24 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      <div class="absolute -bottom-24 -left-24 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style="animation-delay: 2s;"></div>
      
      <div class="relative z-10 max-w-2xl mx-auto space-y-8">
        <h2 class="text-3xl sm:text-5xl font-black text-white">Join the Community</h2>
        <p class="text-indigo-100 text-lg">Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
        <form class="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" @submit.prevent>
          <input type="email" placeholder="Enter your email" class="flex-1 px-6 py-4 rounded-full border-none focus:ring-4 focus:ring-indigo-500/50 bg-white/10 text-white placeholder-indigo-200 backdrop-blur-sm transition-all" required />
          <button type="submit" class="px-8 py-4 bg-indigo-500 text-white font-bold rounded-full shadow-lg hover:bg-indigo-400 hover:scale-105 transition-all duration-300">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '../services/api';
import ProductGrid from '../components/ProductGrid.vue';
import LoadingSpinner from '../components/LoadingSpinner.vue';

const categories = ref([]);
const featuredProducts = ref([]);
const loadingCategories = ref(true);
const loadingProducts = ref(true);

onMounted(async () => {
  try {
    const [catRes, prodRes] = await Promise.all([
      api.get('/categories'),
      api.get('/products?featured=true&limit=8')
    ]);
    categories.value = catRes.data.data.categories || [];
    featuredProducts.value = prodRes.data.data || [];
  } catch (err) {
    console.error('Error loading homepage data', err);
  } finally {
    loadingCategories.value = false;
    loadingProducts.value = false;
  }
});
</script>
