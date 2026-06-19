<template>
  <div class="text-center py-16 px-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
    <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-50 text-slate-400 mb-4">
      <slot name="icon">
        <svg class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      </slot>
    </div>
    <h3 class="text-lg font-bold text-slate-800">{{ title }}</h3>
    <p class="mt-2 text-sm text-slate-500 max-w-sm mx-auto">{{ description }}</p>
    <div class="mt-6">
      <slot name="action"></slot>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: 'No Items Found'
  },
  description: {
    type: String,
    default: 'Check back later or try adjusting filters.'
  }
});
</script>
