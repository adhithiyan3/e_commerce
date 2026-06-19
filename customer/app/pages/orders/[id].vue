<template>
  <div class="min-h-screen py-8">
    <div class="max-w-5xl mx-auto space-y-8 px-4 sm:px-6 lg:px-8">
      
      <!-- Header Navigation -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="flex items-center gap-4">
          <NuxtLink to="/orders" class="p-2.5 bg-white border border-slate-200 rounded-2xl hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm group">
            <svg class="h-5 w-5 text-slate-500 group-hover:-translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </NuxtLink>
          <div>
            <h1 class="text-3xl font-extrabold text-slate-900 tracking-tight">Order Details</h1>
            <p v-if="order" class="text-sm text-slate-500 mt-1 font-medium flex items-center gap-2">
              ID: <span class="font-black text-slate-800">#{{ order.order_number }}</span>
              <span class="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
              Placed on {{ formatDate(order.created_at) }}
            </p>
          </div>
        </div>
      </div>

      <div v-if="loading" class="py-24 flex justify-center">
        <LoadingSpinner class="w-12 h-12 text-indigo-600" />
      </div>

      <div v-else-if="!order" class="mt-12">
        <div class="bg-white rounded-3xl shadow-xl shadow-slate-200/50 p-12 text-center border border-slate-100 flex flex-col items-center">
          <div class="w-24 h-24 bg-rose-50 rounded-full flex items-center justify-center mb-6">
            <svg class="h-12 w-12 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 class="text-2xl font-black text-slate-800 mb-2">Order Not Found</h2>
          <p class="text-slate-500 mb-8 max-w-sm">The order you are requesting does not exist or you don't have permission to view it.</p>
          <NuxtLink to="/orders" class="bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-full font-bold transition-all shadow-lg">
            Back to Orders
          </NuxtLink>
        </div>
      </div>

      <div v-else class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        
        <!-- Left Column: Details & Items -->
        <div class="lg:col-span-7 space-y-8">
          
          <!-- Order Items -->
          <div class="bg-white border border-slate-100 p-6 sm:p-8 rounded-3xl shadow-xl shadow-slate-200/40 space-y-6">
            <div class="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 class="text-xl font-black text-slate-900 flex items-center gap-2">
                <svg class="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                Items Ordered
              </h3>
              <span class="bg-slate-100 text-slate-600 px-3 py-1 rounded-xl text-xs font-bold">{{ order.items.length }} Items</span>
            </div>

            <div class="divide-y divide-slate-100">
              <div 
                v-for="item in order.items" 
                :key="item.id"
                class="flex items-center justify-between py-5 first:pt-0 last:pb-0 group"
              >
                <div class="flex items-center gap-5">
                  <div class="relative w-20 h-20 rounded-2xl bg-slate-50 border border-slate-100 overflow-hidden flex-shrink-0">
                    <img 
                      :src="getProductImage(item.product)" 
                      :alt="item.product_name"
                      class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div>
                    <h4 class="text-base font-bold text-slate-800 group-hover:text-indigo-600 transition-colors line-clamp-2">
                      <NuxtLink v-if="item.product" :to="`/products/${item.product.slug}`">{{ item.product_name }}</NuxtLink>
                      <span v-else>{{ item.product_name }}</span>
                    </h4>
                    <div class="flex items-center gap-3 mt-1.5">
                      <span class="text-sm font-black text-slate-700">₹{{ parseFloat(item.product_price).toFixed(2) }}</span>
                      <span class="text-xs font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-lg">Qty: {{ item.quantity }}</span>
                    </div>
                  </div>
                </div>
                <span class="text-lg font-black text-slate-900">₹{{ parseFloat(item.subtotal).toFixed(2) }}</span>
              </div>
            </div>
          </div>

          <!-- Shipping and Payment Details -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div class="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
              <div class="absolute top-0 right-0 p-4 opacity-5 text-indigo-900">
                <svg class="w-16 h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
              </div>
              <h4 class="text-xs font-black text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                <svg class="w-4 h-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                Shipping Address
              </h4>
              <p class="text-sm text-slate-700 leading-relaxed font-medium relative z-10">
                <span class="block text-slate-900 font-bold mb-1">{{ order.user?.name || 'Customer' }}</span>
                {{ order.shipping_address }}<br />
                {{ order.shipping_city }}, {{ order.shipping_state }}<br />
                {{ order.shipping_zip }}
              </p>
            </div>
            
            <div class="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
              <div class="absolute top-0 right-0 p-4 opacity-5 text-emerald-900">
                <svg class="w-16 h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"/></svg>
              </div>
              <h4 class="text-xs font-black text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                <svg class="w-4 h-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
                Payment Info
              </h4>
              <div class="space-y-3 relative z-10">
                <div class="flex justify-between items-center">
                  <span class="text-sm text-slate-500 font-medium">Method</span>
                  <span class="font-black text-slate-800 uppercase bg-slate-100 px-2 py-0.5 rounded-lg text-xs">{{ order.payment_method }}</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm text-slate-500 font-medium">Status</span>
                  <span 
                    :class="[order.payment_status === 'paid' ? 'bg-emerald-100 text-emerald-700 border-emerald-200' : 'bg-amber-100 text-amber-700 border-amber-200']"
                    class="font-black uppercase px-3 py-1 rounded-xl text-xs border"
                  >
                    {{ order.payment_status }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Column: Status Tracker & Price -->
        <div class="lg:col-span-5 space-y-8">
          <!-- Visual Timeline -->
          <div class="bg-white border border-slate-100 p-6 sm:p-8 rounded-3xl shadow-xl shadow-slate-200/40 relative overflow-hidden">
            <h3 class="text-xl font-black text-slate-900 mb-6 flex items-center gap-2">
              <svg class="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              Order Status
            </h3>
            <OrderTimeline :current-status="order.status" />
          </div>

          <!-- Total details -->
          <div class="bg-slate-900 text-white border border-slate-800 p-8 rounded-3xl shadow-xl relative overflow-hidden">
            <div class="absolute -right-10 -top-10 w-40 h-40 bg-indigo-500 rounded-full blur-3xl opacity-20"></div>
            <h3 class="text-lg font-black uppercase tracking-widest text-slate-300 mb-6 flex items-center gap-2 relative z-10">
              Payment Summary
            </h3>
            <div class="space-y-4 text-sm relative z-10">
              <div class="flex justify-between text-slate-400 font-medium">
                <span>Subtotal</span>
                <span class="font-bold text-white">₹{{ parseFloat(order.total_amount).toFixed(2) }}</span>
              </div>
              <div class="flex justify-between text-slate-400 font-medium">
                <span>Shipping Estimate</span>
                <span class="font-bold text-emerald-400">FREE</span>
              </div>
              <div class="flex justify-between text-slate-400 font-medium">
                <span>Tax</span>
                <span class="font-bold text-white">₹0.00</span>
              </div>
              
              <div class="border-t border-slate-700 pt-6 mt-4 flex justify-between items-end">
                <span class="text-base font-medium text-slate-300">Total Paid</span>
                <span class="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                  ₹{{ parseFloat(order.total_amount).toFixed(2) }}
                </span>
              </div>
            </div>
            
            <div class="mt-8 relative z-10">
               <button 
                  class="w-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-center py-3.5 rounded-2xl font-bold transition-all flex items-center justify-center gap-2"
                  @click="() => {}"
                >
                  <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                  Download Invoice
                </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import api from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner.vue';
import EmptyState from '../../components/EmptyState.vue';
import OrderTimeline from '../../components/OrderTimeline.vue';

definePageMeta({
  middleware: 'auth'
});

const route = useRoute();
const order = ref(null);
const loading = ref(true);

const fetchOrder = async () => {
  try {
    const res = await api.get(`/orders/${route.params.id}`);
    order.value = res.data.data.order;
  } catch (err) {
    console.error('Error fetching order', err);
  } finally {
    loading.value = false;
  }
};

const getProductImage = (prod) => {
  if (prod?.images?.length > 0) {
    const primary = prod.images.find(img => img.is_primary) || prod.images[0];
    return primary.image_url.startsWith('http') ? primary.image_url : `http://localhost:5000${primary.image_url}`;
  }
  return 'https://placehold.co/600x600/2563eb/white?text=Product';
};

const formatDate = (dateStr) => {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });
};

onMounted(fetchOrder);
</script>
