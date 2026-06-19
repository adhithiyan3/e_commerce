<template>
  <div class="min-h-screen py-8">
    <div class="max-w-6xl mx-auto space-y-8">
      
      <!-- Header -->
      <div class="flex items-center space-x-4">
        <div class="p-3 bg-indigo-100 rounded-2xl">
          <svg class="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
        </div>
        <div>
          <h1 class="text-3xl font-extrabold text-slate-900 tracking-tight">Checkout</h1>
          <p class="text-slate-500 text-sm mt-1">Complete your order securely</p>
        </div>
      </div>

      <div v-if="placingOrder" class="py-24 flex flex-col items-center justify-center bg-white rounded-3xl shadow-sm border border-slate-100">
        <LoadingSpinner class="w-12 h-12 text-indigo-600 mb-6" />
        <h3 class="text-xl font-bold text-slate-800">Processing your order</h3>
        <p class="text-slate-500 mt-2">Please don't close this window...</p>
      </div>

      <div v-else class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        <!-- Left Column: Forms -->
        <div class="lg:col-span-7 xl:col-span-8 space-y-6">
          <form @submit.prevent="handleSubmit" id="checkout-form" class="space-y-6">
            
            <!-- Shipping Card -->
            <div class="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-slate-100 transition-all hover:shadow-md">
              <div class="flex items-center gap-3 mb-6">
                <div class="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-bold">1</div>
                <h3 class="text-xl font-bold text-slate-800">Shipping Information</h3>
              </div>
              
              <div class="space-y-5">
                <div class="group">
                  <label class="block text-sm font-semibold text-slate-700 mb-1.5 transition-colors group-focus-within:text-indigo-600">Full Address</label>
                  <textarea 
                    v-model="form.shipping_address"
                    required
                    rows="3"
                    class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 text-sm transition-all resize-none"
                    placeholder="House Number, Street Name, Landmark"
                  ></textarea>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div class="group">
                    <label class="block text-sm font-semibold text-slate-700 mb-1.5 transition-colors group-focus-within:text-indigo-600">City</label>
                    <input 
                      v-model="form.shipping_city"
                      type="text" 
                      required
                      class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 text-sm transition-all"
                      placeholder="e.g. Mumbai"
                    />
                  </div>
                  <div class="group">
                    <label class="block text-sm font-semibold text-slate-700 mb-1.5 transition-colors group-focus-within:text-indigo-600">State</label>
                    <input 
                      v-model="form.shipping_state"
                      type="text" 
                      required
                      class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 text-sm transition-all"
                      placeholder="e.g. Maharashtra"
                    />
                  </div>
                  <div class="group">
                    <label class="block text-sm font-semibold text-slate-700 mb-1.5 transition-colors group-focus-within:text-indigo-600">PIN Code</label>
                    <input 
                      v-model="form.shipping_zip"
                      type="text" 
                      required
                      class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 text-sm transition-all"
                      placeholder="e.g. 400001"
                    />
                  </div>
                </div>
              </div>
            </div>

            <!-- Payment Card -->
            <div class="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-slate-100 transition-all hover:shadow-md">
              <div class="flex items-center gap-3 mb-6">
                <div class="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 font-bold">2</div>
                <h3 class="text-xl font-bold text-slate-800">Payment Method</h3>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label :class="['relative flex flex-col items-center gap-3 p-5 border-2 rounded-2xl cursor-pointer transition-all duration-200', form.payment_method === 'cod' ? 'border-indigo-600 bg-indigo-50/30 shadow-sm' : 'border-slate-100 hover:border-indigo-200 bg-white hover:bg-slate-50']">
                  <input v-model="form.payment_method" type="radio" value="cod" class="sr-only" />
                  <div class="p-3 bg-white rounded-full shadow-sm" :class="form.payment_method === 'cod' ? 'text-indigo-600' : 'text-slate-400'">
                    <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                  </div>
                  <span class="text-sm font-bold" :class="form.payment_method === 'cod' ? 'text-indigo-900' : 'text-slate-600'">Cash on Delivery</span>
                  <div v-if="form.payment_method === 'cod'" class="absolute top-3 right-3 text-indigo-600">
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>
                  </div>
                </label>
                
                <label :class="['relative flex flex-col items-center gap-3 p-5 border-2 rounded-2xl cursor-pointer transition-all duration-200', form.payment_method === 'upi' ? 'border-indigo-600 bg-indigo-50/30 shadow-sm' : 'border-slate-100 hover:border-indigo-200 bg-white hover:bg-slate-50']">
                  <input v-model="form.payment_method" type="radio" value="upi" class="sr-only" />
                  <div class="p-3 bg-white rounded-full shadow-sm" :class="form.payment_method === 'upi' ? 'text-indigo-600' : 'text-slate-400'">
                    <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
                  </div>
                  <span class="text-sm font-bold" :class="form.payment_method === 'upi' ? 'text-indigo-900' : 'text-slate-600'">UPI</span>
                  <div v-if="form.payment_method === 'upi'" class="absolute top-3 right-3 text-indigo-600">
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>
                  </div>
                </label>
                
                <label :class="['relative flex flex-col items-center gap-3 p-5 border-2 rounded-2xl cursor-pointer transition-all duration-200', form.payment_method === 'card' ? 'border-indigo-600 bg-indigo-50/30 shadow-sm' : 'border-slate-100 hover:border-indigo-200 bg-white hover:bg-slate-50']">
                  <input v-model="form.payment_method" type="radio" value="card" class="sr-only" />
                  <div class="p-3 bg-white rounded-full shadow-sm" :class="form.payment_method === 'card' ? 'text-indigo-600' : 'text-slate-400'">
                    <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>
                  </div>
                  <span class="text-sm font-bold" :class="form.payment_method === 'card' ? 'text-indigo-900' : 'text-slate-600'">Credit/Debit Card</span>
                  <div v-if="form.payment_method === 'card'" class="absolute top-3 right-3 text-indigo-600">
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>
                  </div>
                </label>
              </div>
            </div>

          </form>
        </div>

        <!-- Right Column: Order Summary -->
        <div class="lg:col-span-5 xl:col-span-4">
          <div class="bg-white p-6 rounded-3xl shadow-xl shadow-indigo-100/50 border border-indigo-50 sticky top-8">
            <h3 class="text-xl font-bold text-slate-900 mb-6 flex items-center justify-between">
              <span>Order Summary</span>
              <span class="text-sm font-medium px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full">
                {{ isBuyNow && cartStore.buyNowItem ? 1 : cartStore.cart?.items?.length || 0 }} Items
              </span>
            </h3>

            <div class="space-y-4 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar mb-6">
              <!-- Buy Now item -->
              <div v-if="isBuyNow && cartStore.buyNowItem" class="flex gap-4 p-3 bg-slate-50 rounded-2xl">
                <div class="w-16 h-16 bg-white rounded-xl border border-slate-200 flex-shrink-0 flex items-center justify-center overflow-hidden">
                  <img v-if="cartStore.buyNowItem.product?.images?.length" :src="cartStore.buyNowItem.product.images[0].url" class="w-full h-full object-cover" />
                  <svg v-else class="w-8 h-8 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                </div>
                <div class="flex-1 min-w-0 flex flex-col justify-center">
                  <h4 class="text-sm font-bold text-slate-800 truncate">{{ cartStore.buyNowItem.product?.name }}</h4>
                  <p class="text-xs text-slate-500 mt-0.5">Qty: {{ cartStore.buyNowItem.quantity }}</p>
                  <p class="text-sm font-bold text-indigo-600 mt-1">₹{{ (parseFloat(cartStore.buyNowItem.product?.price) * cartStore.buyNowItem.quantity).toFixed(2) }}</p>
                </div>
              </div>

              <!-- Normal cart items -->
              <template v-else>
                <div 
                  v-for="item in cartStore.cart.items" 
                  :key="item.id"
                  class="flex gap-4 p-3 bg-slate-50 rounded-2xl"
                >
                  <div class="w-16 h-16 bg-white rounded-xl border border-slate-200 flex-shrink-0 flex items-center justify-center overflow-hidden">
                    <img v-if="item.product?.images?.length" :src="item.product.images[0].url" class="w-full h-full object-cover" />
                    <svg v-else class="w-8 h-8 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                  </div>
                  <div class="flex-1 min-w-0 flex flex-col justify-center">
                    <h4 class="text-sm font-bold text-slate-800 truncate">{{ item.product?.name }}</h4>
                    <p class="text-xs text-slate-500 mt-0.5">Qty: {{ item.quantity }}</p>
                    <p class="text-sm font-bold text-indigo-600 mt-1">₹{{ (parseFloat(item.product?.price) * item.quantity).toFixed(2) }}</p>
                  </div>
                </div>
              </template>
            </div>

            <div class="border-t border-slate-100 py-4 space-y-3">
              <div class="flex justify-between text-sm text-slate-500">
                <span>Subtotal</span>
                <span class="font-medium text-slate-700">
                  <template v-if="isBuyNow && cartStore.buyNowItem">₹{{ (parseFloat(cartStore.buyNowItem.product?.price) * cartStore.buyNowItem.quantity).toFixed(2) }}</template>
                  <template v-else>₹{{ cartStore.cart?.totalAmount?.toFixed(2) || '0.00' }}</template>
                </span>
              </div>
              <div class="flex justify-between text-sm text-slate-500">
                <span>Shipping</span>
                <span class="font-medium text-emerald-600">Free</span>
              </div>
            </div>

            <div class="border-t border-slate-100 pt-4 pb-6 flex justify-between items-end">
              <span class="text-base font-bold text-slate-800">Total</span>
              <span class="text-2xl font-black text-indigo-600">
                <template v-if="isBuyNow && cartStore.buyNowItem">₹{{ (parseFloat(cartStore.buyNowItem.product?.price) * cartStore.buyNowItem.quantity).toFixed(2) }}</template>
                <template v-else>₹{{ cartStore.cart?.totalAmount?.toFixed(2) || '0.00' }}</template>
              </span>
            </div>

            <button 
              form="checkout-form"
              type="submit"
              class="w-full relative group overflow-hidden bg-slate-900 text-white py-4 rounded-2xl font-bold transition-all shadow-lg shadow-slate-900/20 hover:shadow-slate-900/30 hover:-translate-y-0.5"
            >
              <div class="absolute inset-0 w-full h-full bg-gradient-to-r from-indigo-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div class="relative flex items-center justify-center gap-2">
                <span>Confirm Order</span>
                <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </div>
            </button>
            
            <p class="text-xs text-center text-slate-400 mt-4 flex items-center justify-center gap-1">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
              Secure Checkout
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from 'vue';
import { useRoute } from 'vue-router';
import { useCartStore } from '../stores/cart';
import { useAuthStore } from '../stores/auth';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner.vue';
import { useToast } from '../composables/useToast';

definePageMeta({
  middleware: 'auth'
});

const route = useRoute();
const cartStore = useCartStore();
const authStore = useAuthStore();
const toast = useToast();

const placingOrder = ref(false);
const isBuyNow = computed(() => route.query.buyNow === 'true');

const form = reactive({
  shipping_address: '',
  shipping_city: '',
  shipping_state: '',
  shipping_zip: '',
  payment_method: 'cod',
  notes: ''
});

onMounted(async () => {
  await authStore.loadUser();
  if (authStore.user) {
    form.shipping_address = authStore.user.address || '';
    form.shipping_city = authStore.user.city || '';
    form.shipping_state = authStore.user.state || '';
    form.shipping_zip = authStore.user.zip_code || '';
  }

  if (isBuyNow.value) {
    if (!cartStore.buyNowItem) {
      toast.error('No items selected for checkout.');
      navigateTo('/products');
    }
  } else {
    await cartStore.fetchCart();
    if (cartStore.cart?.items?.length === 0) {
      navigateTo('/cart');
    }
  }
});

const handleSubmit = async () => {
  placingOrder.value = true;
  try {
    let payload = { ...form };
    
    if (isBuyNow.value && cartStore.buyNowItem) {
      payload.buy_now_product_id = cartStore.buyNowItem.product.id;
      payload.buy_now_quantity = cartStore.buyNowItem.quantity;
    }

    const res = await api.post('/orders', payload);
    const orderId = res.data.data.order.id;
    
    if (isBuyNow.value) {
      cartStore.clearBuyNowItem();
    } else {
      cartStore.clearCart();
    }
    
    toast.success('Order placed successfully!');
    navigateTo(`/orders/${orderId}`);
  } catch (err) {
    console.error('Error placing order', err);
    toast.error(err.response?.data?.message || 'Failed to place order');
  } finally {
    placingOrder.value = false;
  }
};
</script>
