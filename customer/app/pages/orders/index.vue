<template>
  <div class="min-h-screen py-8">
    <div class="max-w-5xl mx-auto space-y-8 px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="flex items-center space-x-4">
        <div class="p-3 bg-indigo-100 rounded-2xl">
          <svg class="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
        </div>
        <div>
          <h1 class="text-3xl font-extrabold text-slate-900 tracking-tight">Your Orders</h1>
          <p class="text-slate-500 text-sm mt-1">Track and manage your recent purchases</p>
        </div>
      </div>

      <div v-if="loading" class="py-24 flex justify-center items-center">
        <LoadingSpinner class="w-12 h-12 text-indigo-600" />
      </div>

      <div v-else-if="orders.length === 0" class="mt-12">
        <div class="bg-white rounded-3xl shadow-xl shadow-slate-200/50 p-12 text-center border border-slate-100 flex flex-col items-center">
          <div class="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center mb-6">
            <svg class="h-12 w-12 text-indigo-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
          </div>
          <h2 class="text-2xl font-black text-slate-800 mb-2">No Orders Found</h2>
          <p class="text-slate-500 mb-8 max-w-sm">Looks like you haven't placed any orders yet. Start exploring our collections.</p>
          <NuxtLink to="/products" class="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-full font-bold transition-all shadow-lg hover:shadow-indigo-500/30 hover:-translate-y-1">
            Start Shopping
          </NuxtLink>
        </div>
      </div>

      <div v-else class="space-y-6">
        <div 
          v-for="order in orders" 
          :key="order.id"
          class="group bg-white border border-slate-100 p-6 sm:p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div class="space-y-3 flex-grow w-full">
            <div class="flex items-center justify-between md:justify-start gap-4">
              <span class="text-lg font-black text-slate-900">Order #{{ order.order_number }}</span>
              <span 
                :class="[
                  order.status === 'delivered' ? 'bg-emerald-100 text-emerald-700 border-emerald-200' :
                  order.status === 'cancelled' ? 'bg-rose-100 text-rose-700 border-rose-200' :
                  'bg-amber-100 text-amber-700 border-amber-200'
                ]"
                class="text-xs px-3 py-1 rounded-lg font-bold uppercase tracking-wider border"
              >
                {{ order.status === 'pending' ? 'Placed' : order.status.replace(/_/g, ' ') }}
              </span>
            </div>
            
            <div class="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-sm text-slate-500">
              <p class="flex items-center gap-1.5">
                <svg class="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                {{ formatDate(order.created_at) }}
              </p>
              <div class="hidden sm:block w-1.5 h-1.5 rounded-full bg-slate-300"></div>
              <p class="font-medium">
                Total: <span class="font-black text-slate-800 text-base">₹{{ parseFloat(order.total_amount).toFixed(2) }}</span>
              </p>
            </div>

            <!-- Product Previews -->
            <div v-if="order.items && order.items.length" class="flex flex-wrap gap-2 mt-4 pt-4 border-t border-slate-100">
              <span 
                v-for="item in order.items" 
                :key="item.id"
                class="inline-flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs text-slate-700 font-semibold shadow-sm"
              >
                <span class="truncate max-w-[150px]">{{ item.product_name }}</span>
                <span class="bg-white px-1.5 py-0.5 rounded-md text-slate-500 text-xs font-bold border border-slate-100">x{{ item.quantity }}</span>
              </span>
            </div>
          </div>

          <div class="w-full md:w-auto self-end md:self-center mt-4 md:mt-0">
            <NuxtLink 
              :to="`/orders/${order.id}`"
              class="block w-full md:w-auto bg-white border-2 border-slate-200 text-slate-700 hover:border-indigo-600 hover:text-indigo-600 hover:bg-indigo-50 text-center px-6 py-3 rounded-2xl text-sm font-black transition-all shadow-sm whitespace-nowrap group-hover:scale-105"
            >
              View Details
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner.vue';
import EmptyState from '../../components/EmptyState.vue';

definePageMeta({
  middleware: 'auth'
});

const orders = ref([]);
const loading = ref(true);

const fetchOrders = async () => {
  try {
    const res = await api.get('/orders');
    orders.value = res.data.data || [];
  } catch (err) {
    console.error('Error fetching orders', err);
  } finally {
    loading.value = false;
  }
};

const formatDate = (dateStr) => {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });
};

onMounted(fetchOrders);
</script>
