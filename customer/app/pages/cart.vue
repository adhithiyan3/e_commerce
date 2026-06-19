<template>
  <div class="min-h-screen py-8">
    <div class="max-w-6xl mx-auto space-y-8 px-4 sm:px-6 lg:px-8">
      
      <!-- Header -->
      <div class="flex items-center space-x-4">
        <div class="p-3 bg-indigo-100 rounded-2xl">
          <svg class="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
        </div>
        <div>
          <h1 class="text-3xl font-extrabold text-slate-900 tracking-tight">Shopping Cart</h1>
          <p class="text-slate-500 text-sm mt-1">Review your items before checkout</p>
        </div>
      </div>

      <div v-if="cartStore.loading && !cartStore.cart?.items?.length" class="py-24 flex justify-center">
        <LoadingSpinner class="w-12 h-12 text-indigo-600" />
      </div>

      <div v-else-if="!cartStore.cart?.items?.length" class="max-w-2xl mx-auto mt-12">
        <div class="bg-white rounded-3xl shadow-xl shadow-slate-200/50 p-12 text-center border border-slate-100 flex flex-col items-center">
          <div class="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center mb-6">
            <svg class="h-12 w-12 text-indigo-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <h2 class="text-2xl font-black text-slate-800 mb-2">Your Cart is Empty</h2>
          <p class="text-slate-500 mb-8 max-w-sm">Looks like you haven't added anything to your cart yet. Discover our latest collections.</p>
          <NuxtLink to="/products" class="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-full font-bold transition-all shadow-lg hover:shadow-indigo-500/30 hover:-translate-y-1">
            Start Shopping
          </NuxtLink>
        </div>
      </div>

      <div v-else class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <!-- Items Column -->
        <div class="lg:col-span-7 xl:col-span-8 space-y-4">
          <div 
            v-for="item in cartStore.cart.items" 
            :key="item.id"
            class="group bg-white border border-slate-100 p-5 sm:p-6 rounded-3xl shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
          >
            <div class="flex items-center gap-5 w-full sm:w-auto">
              <div class="relative w-24 h-24 rounded-2xl bg-slate-50 border border-slate-100 overflow-hidden flex-shrink-0">
                <img 
                  :src="getProductImage(item.product)" 
                  :alt="item.product?.name"
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div class="flex-1 min-w-0">
                <h4 class="text-lg font-bold text-slate-800 hover:text-indigo-600 transition-colors line-clamp-2">
                  <NuxtLink :to="`/products/${item.product?.slug}`">{{ item.product?.name }}</NuxtLink>
                </h4>
                <p class="text-sm font-bold text-indigo-600 mt-1">₹{{ parseFloat(item.product?.price).toFixed(2) }}</p>
                <p v-if="item.product?.stock_quantity < 5" class="text-xs text-amber-500 font-semibold mt-1">
                  Only {{ item.product.stock_quantity }} left in stock!
                </p>
              </div>
            </div>

            <!-- Quantity selection and remove -->
            <div class="flex items-center justify-between w-full sm:w-auto gap-6 sm:gap-4 mt-4 sm:mt-0">
              <div class="flex items-center bg-slate-50 border border-slate-200 rounded-xl overflow-hidden p-1">
                <button 
                  @click="updateQty(item, item.quantity - 1)"
                  class="w-8 h-8 flex items-center justify-center rounded-lg text-slate-500 hover:bg-white hover:text-slate-900 hover:shadow-sm font-bold transition-all"
                  :disabled="item.quantity <= 1"
                  :class="{'opacity-50 cursor-not-allowed': item.quantity <= 1}"
                >
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"/></svg>
                </button>
                <span class="w-10 text-center text-sm font-black text-slate-800">{{ item.quantity }}</span>
                <button 
                  @click="updateQty(item, item.quantity + 1)"
                  class="w-8 h-8 flex items-center justify-center rounded-lg text-slate-500 hover:bg-white hover:text-slate-900 hover:shadow-sm font-bold transition-all"
                >
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
                </button>
              </div>

              <div class="flex flex-col items-end gap-2">
                <span class="font-black text-slate-900 hidden sm:block">₹{{ (parseFloat(item.product?.price) * item.quantity).toFixed(2) }}</span>
                <button 
                  @click="removeItem(item)"
                  class="text-slate-400 hover:text-rose-500 p-2 rounded-xl hover:bg-rose-50 transition-all flex items-center gap-1 group/btn"
                >
                  <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  <span class="text-xs font-bold opacity-0 group-hover/btn:opacity-100 transition-opacity hidden md:block">Remove</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Order Summary Card -->
        <div class="lg:col-span-5 xl:col-span-4">
          <div class="bg-white border border-indigo-50 p-6 sm:p-8 rounded-3xl shadow-xl shadow-indigo-100/50 sticky top-8 space-y-6">
            <h3 class="text-xl font-bold text-slate-900">Order Summary</h3>
            
            <div class="space-y-4 border-b border-slate-100 pb-6">
              <div class="flex justify-between text-sm text-slate-500">
                <span>Total Items</span>
                <span class="font-bold text-slate-800 bg-slate-100 px-2.5 py-0.5 rounded-full">{{ cartStore.cart.totalItems }}</span>
              </div>
              <div class="flex justify-between text-sm text-slate-500">
                <span>Subtotal</span>
                <span class="font-semibold text-slate-700">₹{{ cartStore.cart.totalAmount?.toFixed(2) || '0.00' }}</span>
              </div>
              <div class="flex justify-between text-sm text-slate-500">
                <span>Shipping Estimate</span>
                <span class="font-bold text-emerald-600">FREE</span>
              </div>
            </div>

            <div class="flex justify-between items-end">
              <span class="text-base font-bold text-slate-800">Total</span>
              <span class="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                ₹{{ cartStore.cart.totalAmount?.toFixed(2) || '0.00' }}
              </span>
            </div>

            <NuxtLink 
              to="/checkout"
              class="block w-full relative group overflow-hidden bg-slate-900 text-white text-center py-4 rounded-2xl font-bold transition-all shadow-lg hover:shadow-slate-900/30 hover:-translate-y-0.5"
            >
              <div class="absolute inset-0 w-full h-full bg-gradient-to-r from-indigo-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div class="relative flex items-center justify-center gap-2">
                <span>Proceed to Checkout</span>
                <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
              </div>
            </NuxtLink>

            <p class="text-xs text-center text-slate-400 mt-4 flex items-center justify-center gap-1">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
              Secure & Encrypted Checkout
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useCartStore } from '../stores/cart';
import LoadingSpinner from '../components/LoadingSpinner.vue';
import EmptyState from '../components/EmptyState.vue';
import { useToast } from '../composables/useToast';

definePageMeta({
  middleware: 'auth'
});

const cartStore = useCartStore();
const toast = useToast();

const getProductImage = (prod) => {
  if (prod?.images?.length > 0) {
    const primary = prod.images.find(img => img.is_primary) || prod.images[0];
    return primary.image_url.startsWith('http') ? primary.image_url : `http://localhost:5000${primary.image_url}`;
  }
  return 'https://placehold.co/600x600/2563eb/white?text=Product';
};

const updateQty = async (item, q) => {
  if (q <= 0) {
    await removeItem(item);
    return;
  }
  if (q > item.product.stock_quantity) {
    toast.error(`Only ${item.product.stock_quantity} items are available in stock.`);
    return;
  }
  const success = await cartStore.updateQuantity(item.id, q);
  if (success) {
    toast.success(`Updated ${item.product?.name} quantity.`);
  } else {
    toast.error(cartStore.error || 'Failed to update quantity.');
  }
};

const removeItem = async (item) => {
  const success = await cartStore.removeItem(item.id);
  if (success) {
    toast.success(`Removed ${item.product?.name} from cart.`);
  } else {
    toast.error(cartStore.error || 'Failed to remove item.');
  }
};

onMounted(() => {
  cartStore.fetchCart();
});
</script>
