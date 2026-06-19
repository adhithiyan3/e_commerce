<template>
  <div class="space-y-6">
    <div class="text-center">
      <h2 class="text-2xl font-black text-white">Create a new account</h2>
      <p class="mt-2 text-sm text-slate-400">
        Or
        <NuxtLink to="/auth/login" class="font-bold text-indigo-400 hover:text-indigo-300 transition-colors">
          sign in to existing account
        </NuxtLink>
      </p>
    </div>

    <form @submit.prevent="handleRegister" class="mt-8 space-y-4">
      <div>
        <label class="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Full Name</label>
        <input 
          v-model="name" 
          type="text" 
          required 
          placeholder="John Doe"
          class="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm transition-all"
        />
      </div>

      <div>
        <label class="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Email Address</label>
        <input 
          v-model="email" 
          type="email" 
          required 
          placeholder="you@example.com"
          class="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm transition-all"
        />
      </div>

      <div>
        <label class="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Phone Number</label>
        <input 
          v-model="phone" 
          type="text" 
          placeholder="9876543210"
          class="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm transition-all"
        />
      </div>
      
      <div>
        <label class="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Password</label>
        <div class="relative">
          <input 
            v-model="password" 
            :type="showPassword ? 'text' : 'password'" 
            required 
            placeholder="••••••••"
            class="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm transition-all"
          />
          <button 
            type="button"
            @click="showPassword = !showPassword"
            class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
          >
            <EyeIcon v-if="!showPassword" class="w-5 h-5" />
            <EyeSlashIcon v-else class="w-5 h-5" />
          </button>
        </div>
      </div>

      <div v-if="authStore.error" class="p-3.5 bg-rose-500/10 border border-rose-500/25 rounded-xl text-rose-400 text-xs font-semibold">
        {{ authStore.error }}
      </div>

      <button 
        type="submit" 
        :disabled="authStore.loading"
        class="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-700 text-white py-3.5 rounded-xl font-bold transition-all shadow-md flex items-center justify-center gap-2 mt-6"
      >
        <span v-if="authStore.loading" class="animate-spin h-5 w-5 border-t-2 border-b-2 border-white rounded-full"></span>
        Register Account
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useAuthStore } from '../../stores/auth';
import { useToast } from '../../composables/useToast';
import { EyeIcon, EyeSlashIcon } from '@heroicons/vue/24/outline';

definePageMeta({
  layout: 'auth',
  middleware: 'guest'
});

const authStore = useAuthStore();
const toast = useToast();
const name = ref('');
const email = ref('');
const phone = ref('');
const password = ref('');
const showPassword = ref(false);

const handleRegister = async () => {
  const success = await authStore.register(name.value, email.value, password.value, phone.value);
  if (success) {
    toast.success('Account registered successfully!');
    navigateTo('/');
  }
};
</script>
