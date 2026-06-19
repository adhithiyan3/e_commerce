<template>
  <div class="min-h-screen py-8">
    <div class="max-w-[1400px] mx-auto space-y-8 px-4 sm:px-6 lg:px-8">
      
      <!-- Header -->
      <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-slate-100">
        <div class="flex items-center gap-4">
          <div class="p-3.5 bg-indigo-100 rounded-2xl hidden sm:block">
            <svg class="w-7 h-7 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </div>
          <div>
            <h1 class="text-3xl font-extrabold text-slate-900 tracking-tight">Explore Collection</h1>
            <p class="text-slate-500 text-sm mt-1">Discover premium products tailored to you</p>
          </div>
        </div>
        
        <!-- Sort Selector -->
        <div class="flex items-center gap-3 w-full md:w-auto bg-slate-50 p-2 rounded-2xl border border-slate-200">
          <span class="text-sm text-slate-500 font-bold ml-2">Sort:</span>
          <select 
            v-model="filters.sort" 
            @change="updateQueryParams"
            class="bg-white border-none rounded-xl text-sm px-4 py-2.5 font-bold focus:outline-none focus:ring-4 focus:ring-indigo-500/10 text-slate-700 w-full md:w-48 shadow-sm cursor-pointer"
          >
            <option value="newest">New Arrivals</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="top_selling">Best Sellers</option>
            <option value="rating_desc">Highest Rated</option>
            <option value="name_asc">Name: A to Z</option>
            <option value="name_desc">Name: Z to A</option>
          </select>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <!-- Sidebar Filters -->
        <div class="lg:col-span-3 xl:col-span-3">
          <div class="bg-white border border-slate-100 p-6 sm:p-8 rounded-3xl shadow-xl shadow-slate-200/40 space-y-8 sticky top-8">
            <!-- Categories -->
            <div class="space-y-4">
              <h4 class="text-xs font-black tracking-widest text-slate-400 uppercase flex items-center gap-2">
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
                Categories
              </h4>
              <div class="space-y-2 max-h-64 overflow-y-auto custom-scrollbar pr-2">
                <button 
                  @click="selectCategory(null)"
                  :class="[filters.category_id === null ? 'text-indigo-700 font-bold bg-indigo-50/80 border-indigo-200/50 shadow-inner' : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50 border-transparent']"
                  class="w-full text-left px-4 py-3 border rounded-2xl text-sm font-semibold transition-all duration-200"
                >
                  All Categories
                </button>
                <button 
                  v-for="cat in categories" 
                  :key="cat.id"
                  @click="selectCategory(cat.id)"
                  :class="[filters.category_id === cat.id ? 'text-indigo-700 font-bold bg-indigo-50/80 border-indigo-200/50 shadow-inner' : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50 border-transparent']"
                  class="w-full text-left px-4 py-3 border rounded-2xl text-sm font-semibold transition-all duration-200"
                >
                  {{ cat.name }}
                </button>
              </div>
            </div>

            <!-- Price Range -->
            <div class="space-y-6">
              <div class="flex items-center justify-between">
                <h4 class="text-xs font-black tracking-widest text-slate-400 uppercase flex items-center gap-2">
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  Price Range
                </h4>
              </div>
              
              <div class="flex items-center justify-between gap-3 mb-4">
                <div class="bg-slate-50 px-3 py-2 rounded-xl border border-slate-200 w-full text-center">
                  <span class="text-xs text-slate-400 block mb-0.5 font-bold">Min</span>
                  <span class="text-sm font-bold text-slate-800">₹{{ tempMinPrice }}</span>
                </div>
                <span class="text-slate-300">-</span>
                <div class="bg-slate-50 px-3 py-2 rounded-xl border border-slate-200 w-full text-center">
                  <span class="text-xs text-slate-400 block mb-0.5 font-bold">Max</span>
                  <span class="text-sm font-bold text-slate-800">₹{{ tempMaxPrice }}</span>
                </div>
              </div>
              
              <div class="relative w-full h-8 flex items-center slider-container px-2">
                <div class="absolute h-1.5 bg-slate-100 rounded-full w-full left-0 right-0"></div>
                <div class="absolute h-1.5 bg-indigo-600 rounded-full" :style="{ left: percentMin + '%', width: (percentMax - percentMin) + '%' }"></div>
                <input type="range" v-model.number="tempMinPrice" :min="minLimit" :max="maxLimit" step="100" @input="handleMinInput" @change="handleSliderChange" class="absolute pointer-events-none appearance-none bg-transparent w-full h-1.5 left-0" />
                <input type="range" v-model.number="tempMaxPrice" :min="minLimit" :max="maxLimit" step="100" @input="handleMaxInput" @change="handleSliderChange" class="absolute pointer-events-none appearance-none bg-transparent w-full h-1.5 left-0" />
              </div>
            </div>

            <!-- Rating Filter -->
            <div class="space-y-6">
              <div class="flex items-center justify-between">
                <h4 class="text-xs font-black tracking-widest text-slate-400 uppercase flex items-center gap-2">
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>
                  Reviews
                </h4>
                <span class="text-xs font-bold text-indigo-600 bg-indigo-50/70 border border-indigo-100/50 px-2.5 py-1 rounded-lg">
                  {{ filters.rating ? filters.rating + '★ & Up' : 'All' }}
                </span>
              </div>

              <div class="relative w-full h-8 flex items-center slider-container px-2">
                <div class="absolute h-1.5 bg-slate-100 rounded-full w-full left-0 right-0"></div>
                <div class="absolute h-1.5 bg-amber-400 rounded-full" :style="{ left: '0%', width: ((tempRating / 5) * 100) + '%' }"></div>
                <input type="range" v-model.number="tempRating" min="0" max="5" step="1" @change="handleRatingSliderChange" class="absolute appearance-none bg-transparent w-full h-1.5 cursor-pointer left-0" />
              </div>
              <div class="flex justify-between text-xs font-bold text-slate-400 px-1 mt-2">
                <span>All</span>
                <span>1★</span>
                <span>3★</span>
                <span>5★</span>
              </div>
            </div>

            <!-- Collections -->
            <div class="space-y-4">
              <h4 class="text-xs font-black tracking-widest text-slate-400 uppercase flex items-center gap-2">
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                Collections
              </h4>
              <div class="space-y-2">
                <label 
                  :class="[filters.new_arrivals ? 'bg-indigo-50/70 border-indigo-200/50 text-indigo-900 shadow-inner' : 'border-slate-100 text-slate-600 hover:bg-slate-50 hover:text-slate-800']"
                  class="flex items-center gap-4 px-4 py-3 border rounded-2xl cursor-pointer transition-all duration-200"
                >
                  <input type="checkbox" v-model="filters.new_arrivals" @change="updateQueryParams" class="sr-only" />
                  <div 
                    :class="[filters.new_arrivals ? 'border-indigo-600 bg-indigo-600' : 'border-slate-300 bg-white']"
                    class="w-5 h-5 rounded-lg border flex items-center justify-center transition-all duration-200"
                  >
                    <svg v-if="filters.new_arrivals" class="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span class="text-sm font-bold">New Arrivals</span>
                </label>

                <label 
                  :class="[filters.top_selling ? 'bg-indigo-50/70 border-indigo-200/50 text-indigo-900 shadow-inner' : 'border-slate-100 text-slate-600 hover:bg-slate-50 hover:text-slate-800']"
                  class="flex items-center gap-4 px-4 py-3 border rounded-2xl cursor-pointer transition-all duration-200"
                >
                  <input type="checkbox" v-model="filters.top_selling" @change="updateQueryParams" class="sr-only" />
                  <div 
                    :class="[filters.top_selling ? 'border-indigo-600 bg-indigo-600' : 'border-slate-300 bg-white']"
                    class="w-5 h-5 rounded-lg border flex items-center justify-center transition-all duration-200"
                  >
                    <svg v-if="filters.top_selling" class="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span class="text-sm font-bold">Top Selling</span>
                </label>
              </div>
            </div>

            <!-- Reset -->
            <button 
              @click="resetFilters"
              class="w-full bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 py-3 rounded-2xl text-sm font-bold transition-all flex items-center justify-center gap-2 group"
            >
              <svg class="w-4 h-4 group-hover:rotate-180 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Reset Filters
            </button>
          </div>
        </div>

        <!-- Products Column -->
        <div class="lg:col-span-9 xl:col-span-9">
          <div v-if="loading" class="py-24 flex justify-center">
            <LoadingSpinner class="w-12 h-12 text-indigo-600" />
          </div>
          <div v-else>
            <div v-if="products.length === 0" class="bg-white rounded-3xl p-12 text-center border border-slate-100 shadow-sm mt-8">
              <EmptyState title="No Products Found" description="Try adjusting your filters or search query to find what you're looking for." />
            </div>
            <div v-else class="space-y-10">
              <ProductGrid :products="products" />
              
              <div v-if="pagination.totalPages > 1" class="flex justify-center pt-8 border-t border-slate-200">
                <Pagination 
                  :current-page="pagination.currentPage" 
                  :total-pages="pagination.totalPages" 
                  @page-change="handlePageChange"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '../../services/api';
import ProductGrid from '../../components/ProductGrid.vue';
import LoadingSpinner from '../../components/LoadingSpinner.vue';
import EmptyState from '../../components/EmptyState.vue';
import Pagination from '../../components/Pagination.vue';

const route = useRoute();
const router = useRouter();

const products = ref([]);
const categories = ref([]);
const loading = ref(true);

const filters = reactive({
  search: route.query.search || '',
  category_id: route.query.category_id ? parseInt(route.query.category_id) : null,
  min_price: route.query.min_price || '',
  max_price: route.query.max_price || '',
  featured: route.query.featured || '',
  rating: route.query.rating || '',
  new_arrivals: route.query.new_arrivals === 'true',
  top_selling: route.query.top_selling === 'true',
  sort: route.query.sort || 'newest',
  page: route.query.page ? parseInt(route.query.page) : 1,
  limit: 12
});

const pagination = ref({
  currentPage: 1,
  totalPages: 1
});

// Price Range Slider State
const minLimit = 0;
const maxLimit = 10000;
const tempMinPrice = ref(filters.min_price ? parseInt(filters.min_price) : minLimit);
const tempMaxPrice = ref(filters.max_price ? parseInt(filters.max_price) : maxLimit);

// Rating Slider State
const tempRating = ref(filters.rating ? parseInt(filters.rating) : 0);

// Sync temp values when filters/query changes
watch(() => filters.min_price, (newVal) => {
  tempMinPrice.value = newVal ? parseInt(newVal) : minLimit;
});
watch(() => filters.max_price, (newVal) => {
  tempMaxPrice.value = newVal ? parseInt(newVal) : maxLimit;
});
watch(() => filters.rating, (newVal) => {
  tempRating.value = newVal ? parseInt(newVal) : 0;
});

const percentMin = computed(() => {
  return ((tempMinPrice.value - minLimit) / (maxLimit - minLimit)) * 100;
});
const percentMax = computed(() => {
  return ((tempMaxPrice.value - minLimit) / (maxLimit - minLimit)) * 100;
});

const handleMinInput = () => {
  if (tempMinPrice.value > tempMaxPrice.value - 200) {
    tempMinPrice.value = tempMaxPrice.value - 200;
  }
};
const handleMaxInput = () => {
  if (tempMaxPrice.value < tempMinPrice.value + 200) {
    tempMaxPrice.value = tempMinPrice.value + 200;
  }
};

const handleSliderChange = () => {
  filters.min_price = tempMinPrice.value === minLimit ? '' : String(tempMinPrice.value);
  filters.max_price = tempMaxPrice.value === maxLimit ? '' : String(tempMaxPrice.value);
  filters.page = 1;
  updateQueryParams();
};

const handleRatingSliderChange = () => {
  filters.rating = tempRating.value === 0 ? '' : String(tempRating.value);
  filters.page = 1;
  updateQueryParams();
};

const fetchCategories = async () => {
  try {
    const res = await api.get('/categories');
    categories.value = res.data.data.categories || [];
  } catch (err) {
    console.error('Error fetching categories', err);
  }
};

const fetchProducts = async () => {
  loading.value = true;
  try {
    const params = {
      page: filters.page,
      limit: filters.limit,
      sort: filters.sort
    };
    if (filters.search) params.search = filters.search;
    if (filters.category_id) params.category_id = filters.category_id;
    if (filters.min_price) params.min_price = filters.min_price;
    if (filters.max_price) params.max_price = filters.max_price;
    if (filters.featured) params.featured = filters.featured;
    if (filters.rating) params.rating = filters.rating;
    if (filters.new_arrivals) params.new_arrivals = true;
    if (filters.top_selling) params.top_selling = true;

    const res = await api.get('/products', { params });
    products.value = res.data.data || [];
    if (res.data.pagination) {
      pagination.value = res.data.pagination;
    }
  } catch (err) {
    console.error('Error fetching products', err);
  } finally {
    loading.value = false;
  }
};

const updateQueryParams = () => {
  const query = {
    ...route.query,
    search: filters.search || undefined,
    category_id: filters.category_id || undefined,
    min_price: filters.min_price || undefined,
    max_price: filters.max_price || undefined,
    featured: filters.featured || undefined,
    rating: filters.rating || undefined,
    new_arrivals: filters.new_arrivals ? 'true' : undefined,
    top_selling: filters.top_selling ? 'true' : undefined,
    sort: filters.sort !== 'newest' ? filters.sort : undefined,
    page: filters.page !== 1 ? filters.page : undefined
  };
  
  // Remove undefined/empty string properties
  Object.keys(query).forEach(key => {
    if (query[key] === undefined || query[key] === '') {
      delete query[key];
    }
  });

  router.push({ query });
};

const selectCategory = (catId) => {
  filters.category_id = catId;
  filters.page = 1;
  updateQueryParams();
};

const handlePageChange = (page) => {
  filters.page = page;
  updateQueryParams();
};

const resetFilters = () => {
  filters.search = '';
  filters.category_id = null;
  filters.min_price = '';
  filters.max_price = '';
  filters.featured = '';
  filters.rating = '';
  filters.new_arrivals = false;
  filters.top_selling = false;
  filters.sort = 'newest';
  filters.page = 1;
  tempMinPrice.value = minLimit;
  tempMaxPrice.value = maxLimit;
  tempRating.value = 0;
  updateQueryParams();
};

watch(() => route.query, (newQuery) => {
  filters.search = newQuery.search || '';
  filters.category_id = newQuery.category_id ? parseInt(newQuery.category_id) : null;
  filters.featured = newQuery.featured || '';
  filters.min_price = newQuery.min_price || '';
  filters.max_price = newQuery.max_price || '';
  filters.rating = newQuery.rating || '';
  filters.new_arrivals = newQuery.new_arrivals === 'true';
  filters.top_selling = newQuery.top_selling === 'true';
  filters.sort = newQuery.sort || 'newest';
  filters.page = newQuery.page ? parseInt(newQuery.page) : 1;
  fetchProducts();
}, { deep: true });

onMounted(() => {
  fetchCategories();
  fetchProducts();
});
</script>

<style scoped>
.slider-container input[type="range"] {
  outline: none;
}
.slider-container input[type="range"]::-webkit-slider-thumb {
  pointer-events: auto;
  appearance: none;
  width: 18px;
  height: 18px;
  border-radius: 9999px;
  background: #4f46e5;
  cursor: pointer;
  border: 3px solid #ffffff;
  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  transition: transform 0.1s ease, background-color 0.1s ease;
}
.slider-container input[type="range"]::-webkit-slider-thumb:hover {
  transform: scale(1.15);
  background: #4338ca;
}
.slider-container input[type="range"]::-moz-range-thumb {
  pointer-events: auto;
  appearance: none;
  width: 18px;
  height: 18px;
  border-radius: 9999px;
  background: #4f46e5;
  cursor: pointer;
  border: 3px solid #ffffff;
  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  transition: transform 0.1s ease, background-color 0.1s ease;
}
.slider-container input[type="range"]::-moz-range-thumb:hover {
  transform: scale(1.15);
  background: #4338ca;
}
</style>
