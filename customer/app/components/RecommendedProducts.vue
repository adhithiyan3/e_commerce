<template>
  <div v-if="recommendations.length || alsoBought.length" class="space-y-16 mt-16 border-t border-slate-200 pt-16">
    <!-- Recommendations based on category -->
    <div v-if="recommendations.length">
      <h3 class="text-2xl font-black text-slate-900 mb-8 flex items-center gap-2">
        <span class="w-1.5 h-7 bg-indigo-600 rounded-full"></span>
        Recommended Products
      </h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        <ProductCard 
          v-for="product in recommendations" 
          :key="product.id" 
          :product="product" 
        />
      </div>
    </div>

    <!-- People also bought -->
    <div v-if="alsoBought.length">
      <h3 class="text-2xl font-black text-slate-900 mb-8 flex items-center gap-2">
        <span class="w-1.5 h-7 bg-indigo-600 rounded-full"></span>
        People Also Bought
      </h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        <ProductCard 
          v-for="product in alsoBought" 
          :key="product.id" 
          :product="product" 
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';
import api from '../services/api';
import ProductCard from './ProductCard.vue';

const props = defineProps({
  productId: {
    type: Number,
    required: true
  }
});

const recommendations = ref([]);
const alsoBought = ref([]);

const fetchRecommendations = async () => {
  if (!props.productId) return;
  try {
    const res = await api.get(`/products/${props.productId}/recommendations`);
    recommendations.value = res.data.data.recommendations || [];
    alsoBought.value = res.data.data.alsoBought || [];
  } catch (err) {
    console.error('Error loading recommendations', err);
  }
};

watch(() => props.productId, fetchRecommendations, { immediate: true });
</script>
