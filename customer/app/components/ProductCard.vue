<template>
  <div 
    @click="navigateToProduct"
    class="group relative bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-full cursor-pointer"
  >
    <!-- Image Area -->
    <div class="relative w-full aspect-square bg-slate-100 overflow-hidden">
      <img 
        :src="imageUrl" 
        :alt="product.name" 
        class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
      />
      <!-- Wishlist Toggle -->
      <button 
        @click.stop.prevent="toggleWishlist" 
        class="absolute top-4 right-4 p-2 bg-white/95 backdrop-blur-sm rounded-full shadow hover:scale-110 active:scale-95 transition-all"
      >
        <svg 
          :class="[isWishlisted ? 'fill-rose-500 text-rose-500' : 'text-slate-400']"
          class="h-5 w-5 transition-colors" 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      </button>
    </div>

    <!-- Product Details -->
    <div class="p-5 flex flex-col flex-grow">
      <span v-if="product.category?.name" class="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-1">
        {{ product.category.name }}
      </span>
      <h3 class="text-sm font-bold text-slate-800 hover:text-indigo-600 transition-colors line-clamp-1 mb-1">
        <NuxtLink :to="`/products/${product.slug}`">{{ product.name }}</NuxtLink>
      </h3>
      
      <!-- Rating Display -->
      <div class="flex items-center gap-1 mb-2 text-xs">
        <div class="flex text-amber-400">
          <svg v-for="i in 5" :key="i" :class="[i <= Math.round(productRating) ? 'fill-current' : 'text-slate-200']" class="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        </div>
        <span class="font-bold text-slate-700 text-2xs">{{ productRating.toFixed(1) }}</span>
        <span class="text-slate-400 text-2xs">({{ productReviewsCount }})</span>
      </div>

      <p class="text-xs text-slate-500 line-clamp-2 mb-4 flex-grow">
        {{ product.short_description || product.description }}
      </p>

      <!-- Price & Actions -->
      <div class="flex flex-col gap-3 mt-auto pt-3 border-t border-slate-50">
        <div class="flex items-baseline gap-2">
          <span class="text-base font-black text-slate-900">₹{{ parseFloat(product.price).toFixed(2) }}</span>
          <span v-if="product.compare_price" class="text-xs text-slate-400 line-through">
            ₹{{ parseFloat(product.compare_price).toFixed(2) }}
          </span>
        </div>
        
        <div v-if="product.stock_quantity > 0" class="flex gap-2">
          <button 
            @click.stop.prevent="handleAddToCart"
            class="flex-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1"
          >
            Add
          </button>
          <button 
            @click.stop.prevent="handleBuyNow"
            class="flex-1 bg-slate-900 hover:bg-slate-800 text-white py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 shadow-sm"
          >
            Buy Now
          </button>
        </div>
        <span v-else class="text-xs font-bold text-center text-rose-500 bg-rose-50 py-2 rounded-xl">
          Out of Stock
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useCartStore } from '../stores/cart';
import { useWishlistStore } from '../stores/wishlist';
import { useToast } from '../composables/useToast';

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
});

const authStore = useAuthStore();
const cartStore = useCartStore();
const wishlistStore = useWishlistStore();
const toast = useToast();

const imageUrl = computed(() => {
  if (props.product.images?.length > 0) {
    const primary = props.product.images.find(img => img.is_primary) || props.product.images[0];
    return primary.image_url.startsWith('http') ? primary.image_url : `http://localhost:5000${primary.image_url}`;
  }
  return 'https://placehold.co/600x600/2563eb/white?text=Product';
});

const isWishlisted = computed(() => wishlistStore.isInWishlist(props.product.id));

const productRating = computed(() => {
  return parseFloat(props.product.avg_rating || 0);
});

const productReviewsCount = computed(() => {
  return parseInt(props.product.total_reviews || 0);
});

const toggleWishlist = () => {
  wishlistStore.toggleWishlist(props.product.id);
};

const handleAddToCart = async () => {
  if (!authStore.isAuthenticated) {
    toast.error('Please log in to add items to your cart.');
    navigateTo('/auth/login');
    return;
  }
  const success = await cartStore.addToCart(props.product.id, 1);
  if (success) {
    toast.success(`${props.product.name} added to cart.`);
  } else {
    toast.error(cartStore.error || 'Failed to add item to cart.');
  }
};

const handleBuyNow = () => {
  if (!authStore.isAuthenticated) {
    toast.error('Please log in to purchase products.');
    navigateTo('/auth/login');
    return;
  }
  if (props.product.stock_quantity < 1) {
    toast.error('Product is out of stock.');
    return;
  }
  cartStore.setBuyNowItem(props.product, 1);
  toast.success('Proceeding to checkout...');
  navigateTo('/checkout?buyNow=true');
};

const navigateToProduct = () => {
  navigateTo(`/products/${props.product.slug}`);
};
</script>
