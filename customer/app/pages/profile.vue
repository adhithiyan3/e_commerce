<template>
  <div class="max-w-[1400px] mx-auto space-y-8 px-4 sm:px-6 lg:px-8 py-6">
    <!-- Header Banner -->
    <div class="relative bg-gradient-to-r from-slate-900 to-indigo-950 rounded-3xl overflow-hidden shadow-xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
      <div class="absolute -top-24 -right-24 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div class="absolute -bottom-24 -left-24 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style="animation-delay: 2s;"></div>

      <div class="relative z-10 flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
        <div class="relative w-24 h-24 bg-gradient-to-tr from-indigo-500 to-indigo-600 rounded-2xl flex items-center justify-center text-white text-3xl font-black shadow-lg border-2 border-indigo-300/30">
          {{ authStore.user?.name ? authStore.user.name.split(' ').map(n=>n[0]).join('') : 'U' }}
        </div>
        <div class="space-y-2">
          <h1 class="text-3xl font-black text-white leading-tight">
            Hello, {{ authStore.user?.name }}
          </h1>
          <p class="text-indigo-200 text-sm font-medium flex items-center justify-center sm:justify-start gap-2">
            <UserIcon class="w-4.5 h-4.5" />
            {{ authStore.user?.email }}
          </p>
          <p class="text-indigo-300/70 text-xs flex items-center justify-center sm:justify-start gap-1.5 font-bold">
            <CalendarIcon class="w-4.5 h-4.5" />
            Member since {{ formatDate(authStore.user?.created_at) }}
          </p>
        </div>
      </div>

      <div class="relative z-10 flex gap-3">
        <NuxtLink to="/orders" class="px-5 py-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 rounded-xl text-xs font-bold tracking-wider uppercase transition-all shadow-md">
          Orders History
        </NuxtLink>
        <NuxtLink to="/wishlist" class="px-5 py-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 rounded-xl text-xs font-bold tracking-wider uppercase transition-all shadow-md">
          Wishlist
        </NuxtLink>
      </div>
    </div>

    <!-- Main grid -->
    <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
      
      <!-- Left navigation sidebar -->
      <div class="lg:col-span-1 space-y-4">
        <div class="bg-white border border-slate-100 p-4 rounded-3xl shadow-sm space-y-1">
          <button 
            @click="activeTab = 'overview'"
            :class="[
              activeTab === 'overview' 
                ? 'bg-indigo-50 text-indigo-700 font-bold' 
                : 'text-slate-600 hover:bg-slate-50 font-medium'
            ]"
            class="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm transition-all duration-200"
          >
            <UserIcon class="w-5 h-5" />
            <span>Overview</span>
          </button>
          
          <button 
            @click="activeTab = 'edit_profile'"
            :class="[
              activeTab === 'edit_profile' 
                ? 'bg-indigo-50 text-indigo-700 font-bold' 
                : 'text-slate-600 hover:bg-slate-50 font-medium'
            ]"
            class="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm transition-all duration-200"
          >
            <MapPinIcon class="w-5 h-5" />
            <span>Edit Profile</span>
          </button>

          <button 
            @click="activeTab = 'change_password'"
            :class="[
              activeTab === 'change_password' 
                ? 'bg-indigo-50 text-indigo-700 font-bold' 
                : 'text-slate-600 hover:bg-slate-50 font-medium'
            ]"
            class="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm transition-all duration-200"
          >
            <LockClosedIcon class="w-5 h-5" />
            <span>Change Password</span>
          </button>
        </div>
      </div>

      <!-- Right column content -->
      <div class="lg:col-span-3">
        <!-- Overview Tab -->
        <div v-if="activeTab === 'overview'" class="space-y-8">
          <!-- Statistics Row -->
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <!-- Stat 1: Orders -->
            <div class="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-3xl p-6 text-white shadow-md relative overflow-hidden group">
              <div class="absolute -right-8 -bottom-8 opacity-15 transform group-hover:scale-110 transition-transform duration-300">
                <ShoppingBagIcon class="w-32 h-32" />
              </div>
              <p class="text-xs text-indigo-100 font-bold uppercase tracking-wider">Total Orders</p>
              <h3 class="text-3xl font-black mt-2">{{ orders.length }}</h3>
              <p class="text-xs text-indigo-200/80 mt-1 font-medium">Placed in total</p>
            </div>

            <!-- Stat 2: Spent -->
            <div class="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-3xl p-6 text-white shadow-md relative overflow-hidden group">
              <div class="absolute -right-8 -bottom-8 opacity-15 transform group-hover:scale-110 transition-transform duration-300">
                <CreditCardIcon class="w-32 h-32" />
              </div>
              <p class="text-xs text-emerald-100 font-bold uppercase tracking-wider">Total Expenses</p>
              <h3 class="text-3xl font-black mt-2">₹{{ totalSpent.toFixed(2) }}</h3>
              <p class="text-xs text-emerald-200/80 mt-1 font-medium">Delivered & paid orders</p>
            </div>

            <!-- Stat 3: Wishlist -->
            <div class="bg-gradient-to-br from-rose-500 to-rose-600 rounded-3xl p-6 text-white shadow-md relative overflow-hidden group">
              <div class="absolute -right-8 -bottom-8 opacity-15 transform group-hover:scale-110 transition-transform duration-300">
                <HeartIcon class="w-32 h-32" />
              </div>
              <p class="text-xs text-rose-100 font-bold uppercase tracking-wider">Wishlist Items</p>
              <h3 class="text-3xl font-black mt-2">{{ wishlistStore.items.length }}</h3>
              <p class="text-xs text-rose-200/80 mt-1 font-medium">Products saved</p>
            </div>
          </div>

          <!-- Account Details overview -->
          <div class="bg-white border border-slate-100 p-8 rounded-3xl shadow-sm space-y-6">
            <h3 class="text-lg font-bold text-slate-800 flex items-center gap-2">
              <span class="w-1 h-5 bg-indigo-500 rounded-full"></span>
              Account Information
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              <div class="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
                <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Full Name</span>
                <p class="text-slate-800 font-bold text-base">{{ authStore.user?.name }}</p>
              </div>
              <div class="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
                <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Contact Email</span>
                <p class="text-slate-800 font-bold text-base">{{ authStore.user?.email }}</p>
              </div>
              <div class="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
                <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Phone Number</span>
                <p class="text-slate-800 font-bold text-base">{{ authStore.user?.phone || 'Not provided' }}</p>
              </div>
              <div class="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
                <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Shipping Address</span>
                <p class="text-slate-800 font-bold text-base">
                  {{ authStore.user?.address ? `${authStore.user.address}, ${authStore.user.city || ''}, ${authStore.user.state || ''} ${authStore.user.zip_code || ''}` : 'Not provided' }}
                </p>
              </div>
            </div>
          </div>

          <!-- Recent Orders section -->
          <div class="bg-white border border-slate-100 p-8 rounded-3xl shadow-sm space-y-6">
            <div class="flex items-center justify-between">
              <h3 class="text-lg font-bold text-slate-800 flex items-center gap-2">
                <span class="w-1 h-5 bg-indigo-500 rounded-full"></span>
                Recent Purchases
              </h3>
              <NuxtLink to="/orders" class="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1">
                View All Orders
                <ChevronRightIcon class="w-3.5 h-3.5" />
              </NuxtLink>
            </div>
            
            <div v-if="orders.length === 0" class="text-center py-8 text-slate-400 font-medium">
              You haven't made any purchases yet.
            </div>
            <div v-else class="space-y-4">
              <div 
                v-for="order in recentOrders" 
                :key="order.id"
                class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 bg-slate-50 hover:bg-slate-100/70 border border-slate-100 rounded-2xl transition-all"
              >
                <div>
                  <p class="font-bold text-slate-800">Order #{{ order.order_number }}</p>
                  <p class="text-xs text-slate-400 font-medium mt-1">Placed on {{ formatDate(order.created_at) }}</p>
                </div>
                <div class="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                  <span 
                    :class="[
                      order.status === 'delivered' ? 'bg-emerald-100 text-emerald-700 border-emerald-200' :
                      order.status === 'cancelled' ? 'bg-rose-100 text-rose-700 border-rose-200' :
                      'bg-amber-100 text-amber-700 border-amber-200'
                    ]"
                    class="text-xs px-2.5 py-1 rounded-lg font-bold uppercase tracking-wider border"
                  >
                    {{ order.status }}
                  </span>
                  <p class="font-black text-slate-800">₹{{ parseFloat(order.total_amount).toFixed(2) }}</p>
                  <NuxtLink :to="`/orders/${order.id}`" class="text-indigo-600 hover:text-indigo-800">
                    <ChevronRightIcon class="w-5 h-5" />
                  </NuxtLink>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Edit Profile Tab -->
        <div v-if="activeTab === 'edit_profile'" class="bg-white border border-slate-100 p-8 rounded-3xl shadow-sm space-y-6">
          <h3 class="text-lg font-bold text-slate-800 flex items-center gap-2">
            <span class="w-1 h-5 bg-indigo-500 rounded-full"></span>
            Profile Details
          </h3>
          
          <form @submit.prevent="handleUpdate" class="space-y-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Full Name</label>
                <div class="relative">
                  <span class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                    <UserIcon class="w-5 h-5" />
                  </span>
                  <input 
                    v-model="form.name"
                    type="text" 
                    required
                    class="w-full pl-12 pr-4 py-3 bg-slate-50/50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 text-sm font-semibold transition-all hover:bg-white"
                  />
                </div>
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Phone Number</label>
                <div class="relative">
                  <span class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                    <PhoneIcon class="w-5 h-5" />
                  </span>
                  <input 
                    v-model="form.phone"
                    type="text" 
                    class="w-full pl-12 pr-4 py-3 bg-slate-50/50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 text-sm font-semibold transition-all hover:bg-white"
                  />
                </div>
              </div>
            </div>

            <div>
              <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Shipping Address</label>
              <textarea 
                v-model="form.address"
                rows="3"
                class="w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 text-sm font-semibold transition-all hover:bg-white"
                placeholder="House Number, Street Name, Landmark"
              ></textarea>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">City</label>
                <input 
                  v-model="form.city"
                  type="text" 
                  class="w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 text-sm font-semibold transition-all hover:bg-white"
                />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">State</label>
                <input 
                  v-model="form.state"
                  type="text" 
                  class="w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 text-sm font-semibold transition-all hover:bg-white"
                />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">ZIP Code</label>
                <input 
                  v-model="form.zip_code"
                  type="text" 
                  class="w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 text-sm font-semibold transition-all hover:bg-white"
                />
              </div>
            </div>

            <div v-if="successMsg" class="p-3.5 bg-emerald-50 border border-emerald-100 rounded-2xl text-emerald-800 text-xs font-bold flex items-center gap-2">
              <span class="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
              {{ successMsg }}
            </div>

            <div v-if="authStore.error && !isPasswordError" class="p-3.5 bg-rose-50 border border-rose-100 rounded-2xl text-rose-800 text-xs font-bold flex items-center gap-2">
              <span class="w-1.5 h-1.5 bg-rose-500 rounded-full"></span>
              {{ authStore.error }}
            </div>

            <button 
              type="submit"
              :disabled="authStore.loading"
              class="bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white px-8 py-3.5 rounded-2xl text-sm font-black transition-all shadow-lg hover:shadow-indigo-500/30 flex items-center gap-2"
            >
              <span v-if="authStore.loading && !isPasswordLoading" class="animate-spin h-4 w-4 border-t-2 border-b-2 border-white rounded-full"></span>
              Save Changes
            </button>
          </form>
        </div>

        <!-- Change Password Tab -->
        <div v-if="activeTab === 'change_password'" class="bg-white border border-slate-100 p-8 rounded-3xl shadow-sm space-y-6">
          <h3 class="text-lg font-bold text-slate-800 flex items-center gap-2">
            <span class="w-1 h-5 bg-indigo-500 rounded-full"></span>
            Change Password
          </h3>
          
          <form @submit.prevent="handleChangePassword" class="space-y-6">
            <div>
              <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Current Password</label>
              <div class="relative">
                <span class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <LockClosedIcon class="w-5 h-5" />
                </span>
                <input 
                  v-model="passwordForm.currentPassword"
                  :type="showCurrentPassword ? 'text' : 'password'" 
                  required
                  placeholder="••••••••"
                  class="w-full pl-12 pr-12 py-3 bg-slate-50/50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 text-sm font-semibold transition-all hover:bg-white"
                />
                <button 
                  type="button"
                  @click="showCurrentPassword = !showCurrentPassword"
                  class="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <EyeIcon v-if="!showCurrentPassword" class="w-5 h-5" />
                  <EyeSlashIcon v-else class="w-5 h-5" />
                </button>
              </div>
            </div>

            <div>
              <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">New Password</label>
              <div class="relative">
                <span class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <LockClosedIcon class="w-5 h-5" />
                </span>
                <input 
                  v-model="passwordForm.newPassword"
                  :type="showNewPassword ? 'text' : 'password'" 
                  required
                  placeholder="••••••••"
                  class="w-full pl-12 pr-12 py-3 bg-slate-50/50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 text-sm font-semibold transition-all hover:bg-white"
                />
                <button 
                  type="button"
                  @click="showNewPassword = !showNewPassword"
                  class="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <EyeIcon v-if="!showNewPassword" class="w-5 h-5" />
                  <EyeSlashIcon v-else class="w-5 h-5" />
                </button>
              </div>
            </div>

            <div v-if="passwordSuccessMsg" class="p-3.5 bg-emerald-50 border border-emerald-100 rounded-2xl text-emerald-800 text-xs font-bold flex items-center gap-2">
              <span class="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
              {{ passwordSuccessMsg }}
            </div>

            <div v-if="authStore.error && isPasswordError" class="p-3.5 bg-rose-50 border border-rose-100 rounded-2xl text-rose-800 text-xs font-bold flex items-center gap-2">
              <span class="w-1.5 h-1.5 bg-rose-500 rounded-full"></span>
              {{ authStore.error }}
            </div>

            <button 
              type="submit"
              :disabled="isPasswordLoading"
              class="bg-slate-900 hover:bg-black disabled:bg-slate-300 text-white px-8 py-3.5 rounded-2xl text-sm font-black transition-all shadow-lg flex items-center gap-2"
            >
              <span v-if="isPasswordLoading" class="animate-spin h-4 w-4 border-t-2 border-b-2 border-white rounded-full"></span>
              Update Password
            </button>
          </form>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useWishlistStore } from '../stores/wishlist';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner.vue';
import { 
  EyeIcon, 
  EyeSlashIcon,
  UserIcon,
  LockClosedIcon,
  ShoppingBagIcon,
  HeartIcon,
  CreditCardIcon,
  MapPinIcon,
  PhoneIcon,
  CalendarIcon,
  ChevronRightIcon
} from '@heroicons/vue/24/outline';

definePageMeta({
  middleware: 'auth'
});

const authStore = useAuthStore();
const wishlistStore = useWishlistStore();
const successMsg = ref('');

const activeTab = ref('overview'); // 'overview', 'edit_profile', 'change_password'
const orders = ref([]);
const loadingStats = ref(true);

const form = reactive({
  name: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  zip_code: ''
});

// Password form state
const isPasswordLoading = ref(false);
const isPasswordError = ref(false);
const passwordSuccessMsg = ref('');
const showCurrentPassword = ref(false);
const showNewPassword = ref(false);
const passwordForm = reactive({
  currentPassword: '',
  newPassword: ''
});

const totalSpent = computed(() => {
  return orders.value
    .filter(order => order.payment_status === 'paid' || order.status === 'delivered')
    .reduce((sum, order) => sum + parseFloat(order.total_amount || 0), 0);
});

const recentOrders = computed(() => {
  return orders.value.slice(0, 3);
});

onMounted(async () => {
  await authStore.loadUser();
  if (authStore.user) {
    form.name = authStore.user.name || '';
    form.phone = authStore.user.phone || '';
    form.address = authStore.user.address || '';
    form.city = authStore.user.city || '';
    form.state = authStore.user.state || '';
    form.zip_code = authStore.user.zip_code || '';
  }
  
  try {
    await Promise.all([
      (async () => {
        const res = await api.get('/orders');
        orders.value = res.data.data || [];
      })(),
      wishlistStore.fetchWishlist()
    ]);
  } catch (err) {
    console.error('Error fetching dashboard stats', err);
  } finally {
    loadingStats.value = false;
  }
});

const handleUpdate = async () => {
  isPasswordError.value = false;
  successMsg.value = '';
  const success = await authStore.updateProfile(form);
  if (success) {
    successMsg.value = 'Profile updated successfully!';
  }
};

const handleChangePassword = async () => {
  isPasswordError.value = true; // Tell the template which error to show
  passwordSuccessMsg.value = '';
  isPasswordLoading.value = true;
  const success = await authStore.changePassword(passwordForm.currentPassword, passwordForm.newPassword);
  isPasswordLoading.value = false;
  if (success) {
    passwordSuccessMsg.value = 'Password changed successfully!';
    passwordForm.currentPassword = '';
    passwordForm.newPassword = '';
    showCurrentPassword.value = false;
    showNewPassword.value = false;
    isPasswordError.value = false;
  }
};

const formatDate = (dateStr) => {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });
};
</script>
