<template>
  <div class="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm">
    <h4 class="text-base font-bold text-slate-800 mb-6">Order Tracking Timeline</h4>

    <!-- Cancelled special case -->
    <div v-if="currentStatus === 'cancelled'" class="flex items-center gap-4 p-4 bg-rose-50 rounded-xl border border-rose-100 text-rose-800">
      <svg class="h-8 w-8 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <div>
        <h5 class="font-bold">This order has been cancelled</h5>
        <p class="text-xs text-rose-600/90 mt-0.5">Refunds (if applicable) are processed back to the original source.</p>
      </div>
    </div>

    <!-- Regular status tracking -->
    <div v-else class="relative space-y-8 py-2">
      <!-- Connector line -->
      <div class="absolute left-[11px] top-3 bottom-3 w-[2px] bg-slate-100">
        <div class="bg-indigo-600 transition-all duration-500 origin-top h-full" :style="{ height: progressPercentage + '%' }"></div>
      </div>

      <div 
        v-for="(step, idx) in steps" 
        :key="step.key"
        class="relative pl-10"
      >
        <!-- Status dot -->
        <span 
          :class="[
            isCompleted(step.key) 
              ? 'bg-indigo-600 border-indigo-600 ring-4 ring-indigo-50' 
              : isActive(step.key)
              ? 'bg-white border-indigo-600 border-4 animate-pulse'
              : 'bg-white border-slate-300 border-2'
          ]"
          class="absolute left-0 top-0.5 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 z-10"
        >
          <svg v-if="isCompleted(step.key)" class="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
          </svg>
        </span>

        <!-- Status content -->
        <div>
          <h5 
            :class="[
              isActive(step.key) || isCompleted(step.key) ? 'text-slate-800 font-bold' : 'text-slate-400 font-medium'
            ]"
            class="text-sm transition-colors duration-300"
          >
            {{ step.title }}
          </h5>
          <p class="text-xs text-slate-400 mt-1">{{ step.desc }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  currentStatus: {
    type: String,
    required: true
  }
});

const steps = [
  { key: 'pending', title: 'Order Placed', desc: 'We have received your order request.' },
  { key: 'processing', title: 'Processing', desc: 'Items are being packed at our warehouse.' },
  { key: 'shipped', title: 'Shipped', desc: 'Courier partner is transporting your items.' },
  { key: 'out_for_delivery', title: 'Out For Delivery', desc: 'Our delivery partner is on the way to your address.' },
  { key: 'delivered', title: 'Delivered', desc: 'Delivered safely to your address.' }
];

const statusFlow = ['pending', 'processing', 'shipped', 'out_for_delivery', 'delivered'];

const currentIdx = computed(() => statusFlow.indexOf(props.currentStatus));

const progressPercentage = computed(() => {
  if (currentIdx.value === -1) return 0;
  return (currentIdx.value / (statusFlow.length - 1)) * 100;
});

const isCompleted = (key) => {
  const idx = statusFlow.indexOf(key);
  return idx < currentIdx.value;
};

const isActive = (key) => {
  return key === props.currentStatus;
};
</script>
