<template>
  <div class="min-h-screen flex items-center justify-center bg-slate-900 px-4 py-12 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8 bg-slate-800 p-8 rounded-2xl shadow-xl border border-slate-700">
      <div class="text-center">
        <NuxtLink to="/" class="inline-block text-3xl font-extrabold text-indigo-400 hover:text-indigo-300 transition-colors">
          E-Commerce Hub
        </NuxtLink>
      </div>
      <slot />
    </div>
  </div>
</template>
