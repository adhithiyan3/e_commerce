<template>
  <div class="min-h-screen bg-slate-50/50 py-12">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      
      <!-- Breadcrumbs / Back button -->
      <div class="flex items-center justify-between">
        <NuxtLink to="/products" class="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-slate-950 transition-colors group">
          <svg class="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Catalog
        </NuxtLink>
      </div>

      <div v-if="loading" class="py-32 flex justify-center items-center">
        <LoadingSpinner class="w-16 h-16 text-indigo-600" />
      </div>

      <div v-else-if="!product" class="py-32 flex justify-center">
        <div class="bg-white rounded-3xl p-16 text-center border border-slate-100 shadow-xl max-w-2xl w-full">
          <EmptyState title="Product Not Found" description="The product you are looking for does not exist or has been removed." />
        </div>
      </div>

      <!-- Main Product Grid -->
      <div v-else class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        <!-- Left: Image Gallery -->
        <div class="lg:col-span-5 space-y-6 lg:sticky lg:top-8 h-fit">
          <div class="w-full max-w-md mx-auto aspect-square bg-white rounded-[32px] overflow-hidden border border-slate-100 shadow-sm relative group">
            <img 
              :src="activeImage" 
              :alt="product.name" 
              class="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-700 ease-out"
            />
            <!-- Wishlist Float -->
            <button 
              @click="toggleWishlist"
              class="absolute top-6 right-6 z-20 p-4 bg-white/90 backdrop-blur-md rounded-full shadow-sm hover:bg-white hover:scale-105 active:scale-95 transition-all duration-300 group/wish"
            >
              <svg 
                :class="[isWishlisted ? 'fill-rose-500 text-rose-500' : 'text-slate-400 group-hover/wish:text-rose-500']"
                class="h-5 w-5 transition-colors" 
                fill="none" viewBox="0 0 24 24" stroke="currentColor"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
          </div>

          <!-- Thumbnails slider -->
          <div v-if="product.images?.length > 1" class="flex gap-4 justify-center overflow-x-auto pb-2 custom-scrollbar">
            <button 
              v-for="img in product.images" 
              :key="img.id"
              @click="activeImage = img.image_url.startsWith('http') ? img.image_url : `http://localhost:5000${img.image_url}`"
              :class="[activeImage === (img.image_url.startsWith('http') ? img.image_url : `http://localhost:5000${img.image_url}`) ? 'ring-2 ring-slate-950 border-transparent scale-102' : 'border-slate-200 hover:border-slate-400']"
              class="w-16 h-16 flex-shrink-0 bg-white rounded-2xl overflow-hidden border transition-all duration-300"
            >
              <img 
                :src="img.image_url.startsWith('http') ? img.image_url : `http://localhost:5000${img.image_url}`" 
                class="w-full h-full object-cover"
              />
            </button>
          </div>
        </div>

        <!-- Right: Info Panel -->
        <div class="lg:col-span-7 flex flex-col justify-between py-2 space-y-8">
          <div class="space-y-6">
            <div class="space-y-3">
              <span class="inline-block px-3 py-1 bg-slate-100 text-slate-600 font-medium text-xs rounded-full uppercase tracking-wider">
                {{ product.category?.name }}
              </span>
              <h1 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">{{ product.name }}</h1>
              
              <!-- Ratings summary -->
              <div class="flex items-center gap-3">
                <div class="flex items-center text-amber-500 font-bold text-sm bg-amber-500/10 px-2 py-0.5 rounded-lg">
                  {{ productRating.toFixed(1) }} ★
                </div>
                <a href="#reviews" class="text-xs font-semibold text-slate-500 hover:text-slate-955 hover:underline transition-colors">
                  {{ productReviewsCount }} Reviews
                </a>
              </div>
            </div>

            <!-- Pricing -->
            <div class="flex items-baseline gap-3">
              <span class="text-3xl font-extrabold text-slate-900">₹{{ parseFloat(product.price).toFixed(2) }}</span>
              <span v-if="product.compare_price" class="text-lg font-medium text-slate-400 line-through">
                ₹{{ parseFloat(product.compare_price).toFixed(2) }}
              </span>
              <span v-if="product.compare_price" class="px-2 py-0.5 bg-rose-50 border border-rose-100 text-rose-600 text-xs font-bold rounded-lg">
                {{ Math.round(((parseFloat(product.compare_price) - parseFloat(product.price)) / parseFloat(product.compare_price)) * 100) }}% OFF
              </span>
            </div>

            <hr class="border-slate-100" />

            <p class="text-sm text-slate-600 leading-relaxed font-medium">
              {{ product.description }}
            </p>

            <hr class="border-slate-100" />

            <!-- Dynamic action card -->
            <div class="space-y-4">
              <!-- Stock status -->
              <div class="flex items-center justify-between text-xs font-bold uppercase tracking-wider">
                <div class="flex items-center gap-2 text-slate-500">
                  <span class="relative flex h-2 w-2">
                    <span v-if="product.stock_quantity > 0" class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span :class="[product.stock_quantity > 0 ? 'bg-emerald-500' : 'bg-rose-500']" class="relative inline-flex rounded-full h-2 w-2"></span>
                  </span>
                  <span>{{ product.stock_quantity > 0 ? 'In Stock' : 'Out of Stock' }}</span>
                </div>
                <span v-if="product.stock_quantity > 0 && product.stock_quantity < 10" class="text-rose-500 bg-rose-50 px-2.5 py-1 rounded-lg">
                  Only {{ product.stock_quantity }} left!
                </span>
              </div>

              <!-- Quantity Selector -->
              <div v-if="product.stock_quantity > 0" class="flex items-center justify-between border border-slate-200 rounded-2xl p-1 max-w-[160px]">
                <button @click="qty = Math.max(1, qty - 1)" class="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-slate-100 text-slate-600 transition-colors font-bold">-</button>
                <span class="w-12 text-center text-sm font-bold text-slate-800">{{ qty }}</span>
                <button @click="qty = Math.min(product.stock_quantity, qty + 1)" class="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-slate-100 text-slate-600 transition-colors font-bold">+</button>
              </div>

              <!-- Action Buttons -->
              <div class="flex flex-col sm:flex-row gap-3 pt-2">
                <button 
                  :disabled="product.stock_quantity <= 0"
                  @click="handleAddToCart"
                  class="flex-1 bg-white border border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white disabled:border-slate-200 disabled:text-slate-400 disabled:bg-slate-50 disabled:cursor-not-allowed py-3.5 rounded-2xl font-bold transition-all text-center flex items-center justify-center gap-2 text-sm shadow-sm"
                >
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                  Add to Cart
                </button>
                <button 
                  :disabled="product.stock_quantity <= 0"
                  @click="handleBuyNow"
                  class="flex-1 bg-slate-950 text-white hover:bg-slate-900 disabled:bg-slate-300 disabled:cursor-not-allowed py-3.5 rounded-2xl font-bold transition-all text-center flex items-center justify-center gap-2 text-sm shadow-sm"
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>

          <div v-if="product.sku" class="text-xs font-semibold text-slate-400 pt-4 border-t border-slate-100">
            SKU: <span class="text-slate-600 font-bold">{{ product.sku }}</span>
          </div>
        </div>
      </div>

      <!-- Specs & Reviews Grid -->
      <div v-if="product" class="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12 border-t border-slate-100">
        
        <!-- Minimal Specifications -->
        <div class="lg:col-span-4 space-y-6">
          <div class="bg-slate-900 text-white p-8 rounded-[32px] border border-slate-800 shadow-xl relative overflow-hidden">
            <div class="absolute -right-16 -top-16 w-32 h-32 bg-indigo-500/20 rounded-full blur-3xl opacity-50"></div>
            <h3 class="text-sm font-extrabold text-white mb-6 flex items-center gap-2.5 uppercase tracking-wider relative z-10">
              <span class="p-1.5 bg-slate-800 rounded-lg">
                <svg class="h-4 w-4 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </span>
              Product Specifications
            </h3>
            <dl class="grid grid-cols-1 gap-2.5 relative z-10">
              <div 
                v-for="(val, key) in productSpecifications" 
                :key="key" 
                class="flex items-center justify-between p-3.5 bg-slate-800/40 hover:bg-slate-800 rounded-2xl border border-slate-800/50 transition-all duration-300 group/spec"
              >
                <div class="flex items-center gap-3">
                  <div class="p-2 bg-slate-950 rounded-xl border border-slate-800 group-hover/spec:scale-105 transition-transform duration-300">
                    <svg v-if="key.toLowerCase().includes('brand')" class="w-3.5 h-3.5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                    <svg v-else-if="key.toLowerCase().includes('warranty')" class="w-3.5 h-3.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <svg v-else-if="key.toLowerCase().includes('stock')" class="w-3.5 h-3.5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                    <svg v-else-if="key.toLowerCase().includes('sku') || key.toLowerCase().includes('model')" class="w-3.5 h-3.5 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <svg v-else-if="key.toLowerCase().includes('category')" class="w-3.5 h-3.5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                    <svg v-else class="w-3.5 h-3.5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <span class="font-semibold text-slate-400 text-[10px] tracking-wider uppercase">{{ key }}</span>
                </div>
                <span class="text-slate-100 font-extrabold text-xs text-right">{{ val }}</span>
              </div>
            </dl>
          </div>
        </div>

        <!-- Reviews Column -->
        <div id="reviews" class="lg:col-span-8 space-y-8">
          <div class="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-8">
            <div class="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 class="text-lg font-bold text-slate-900">Reviews ({{ productReviewsCount }})</h3>
            </div>

            <!-- Rating Stats Summary -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8 bg-slate-50/50 p-6 rounded-2xl border border-slate-100">
              <div class="flex flex-col items-center justify-center text-center py-2 md:border-r border-slate-100">
                <span class="text-5xl font-black text-slate-900">{{ productRating.toFixed(1) }}</span>
                <div class="flex text-amber-500 my-2">
                  <svg v-for="i in 5" :key="i" :class="[i <= Math.round(productRating) ? 'fill-current' : 'text-slate-200']" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
                <span class="text-xs font-bold text-slate-400 uppercase tracking-widest">Average Score</span>
              </div>
              
              <div class="md:col-span-2 space-y-2 flex flex-col justify-center">
                <div v-for="stars in [5, 4, 3, 2, 1]" :key="stars" class="flex items-center text-xs text-slate-500 font-bold">
                  <span class="w-8">{{ stars }} ★</span>
                  <div class="flex-grow mx-3 h-2 bg-white rounded-full overflow-hidden border border-slate-100 shadow-inner">
                    <div 
                      :style="{ width: `${reviews.length ? (reviews.filter(r => r.rating === stars).length / reviews.length * 100) : 0}%` }"
                      class="h-full bg-slate-900 rounded-full"
                    ></div>
                  </div>
                  <span class="w-6 text-right text-slate-400">{{ reviews.filter(r => r.rating === stars).length }}</span>
                </div>
              </div>
            </div>

            <!-- Write Review Form -->
            <div v-if="isEligible || isEditingReview" class="bg-indigo-50/50 border border-indigo-100/50 p-6 rounded-2xl space-y-6">
              <h4 class="text-base font-bold text-indigo-955">{{ isEditingReview ? 'Edit Your Review' : 'Share Your Review' }}</h4>
              <form @submit.prevent="handleSubmitReview" class="space-y-4">
                
                <!-- Rating Input -->
                <div>
                  <div class="flex gap-1.5 bg-white inline-flex p-1.5 rounded-xl border border-indigo-100 shadow-sm">
                    <button 
                      v-for="star in 5" 
                      :key="star"
                      type="button"
                      @click="newRating = star"
                      class="text-2xl transition-transform hover:scale-110 active:scale-95 focus:outline-none"
                    >
                      <svg :class="[star <= newRating ? 'text-amber-500 fill-current' : 'text-slate-200']" class="h-6 w-6 transition-colors" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </button>
                  </div>
                </div>

                <!-- Comment Input -->
                <div>
                  <textarea 
                    id="comment"
                    v-model="newComment"
                    rows="3"
                    placeholder="Write your feedback..."
                    class="w-full p-4 border border-indigo-100/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 bg-white text-sm font-medium text-slate-700 shadow-inner resize-none"
                  ></textarea>
                </div>

                <!-- Photo Upload -->
                <div class="space-y-2">
                  <div class="flex flex-wrap gap-3 items-center">
                    <!-- Photo Trigger -->
                    <label 
                      class="w-16 h-16 bg-white hover:bg-slate-50 border border-dashed border-indigo-200 hover:border-indigo-400 rounded-xl flex flex-col items-center justify-center cursor-pointer transition-all shadow-sm"
                    >
                      <svg class="w-5 h-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                      </svg>
                      <input 
                        type="file" 
                        multiple 
                        accept="image/*" 
                        @change="handleFileChange" 
                        class="hidden" 
                      />
                    </label>

                    <!-- Previews -->
                    <div 
                      v-for="(preview, index) in reviewFilePreviews" 
                      :key="index"
                      class="relative w-16 h-16 rounded-xl overflow-hidden border border-indigo-100 shadow-sm"
                    >
                      <img :src="preview" class="w-full h-full object-cover" />
                      <button 
                        type="button"
                        @click="removeReviewFile(index)"
                        class="absolute top-1 right-1 bg-black/75 hover:bg-black text-white p-0.5 rounded-full transition-colors"
                      >
                        <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>

                <!-- Existing Photos (Editing) -->
                <div v-if="isEditingReview && existingImages.length" class="space-y-2">
                  <span class="text-xs font-bold text-slate-500 uppercase tracking-wider block">Current Photos</span>
                  <div class="flex flex-wrap gap-3">
                    <div 
                      v-for="(img, index) in existingImages" 
                      :key="index"
                      class="relative w-16 h-16 rounded-xl overflow-hidden border border-indigo-100 shadow-sm"
                    >
                      <img :src="`${apiBase}${img}`" class="w-full h-full object-cover" />
                      <button 
                        type="button"
                        @click="removeExistingImage(index)"
                        class="absolute top-1 right-1 bg-black/75 hover:bg-black text-white p-0.5 rounded-full transition-colors"
                      >
                        <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>

                <div class="flex gap-2">
                  <button 
                    type="submit" 
                    :disabled="submittingReview"
                    class="bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-400 text-white px-6 py-2.5 rounded-xl font-bold transition-all shadow-sm text-sm"
                  >
                    {{ submittingReview ? 'Submitting...' : (isEditingReview ? 'Save Changes' : 'Submit Review') }}
                  </button>
                  <button 
                    v-if="isEditingReview"
                    type="button"
                    @click="cancelEditingReview"
                    class="bg-slate-200 hover:bg-slate-300 text-slate-700 px-6 py-2.5 rounded-xl font-bold transition-all text-sm"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>

            <!-- Eligibility / Auth warnings -->
            <div v-else-if="alreadyReviewed && !isEditingReview" class="bg-slate-50 border border-slate-100 p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
              <span class="text-sm font-semibold text-slate-600">You've already reviewed this product.</span>
              <button 
                type="button"
                @click="startEditingReview"
                class="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2 rounded-xl font-bold transition-all text-xs"
              >
                Edit Review
              </button>
            </div>
            <div v-else-if="!authStore.isAuthenticated" class="bg-slate-50 border border-slate-100 p-6 rounded-2xl text-center">
              <p class="text-sm text-slate-500 font-semibold mb-3">Login to share your thoughts on this product.</p>
              <NuxtLink to="/auth/login" class="inline-block bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-xl font-bold text-xs transition-all shadow-sm">
                Login to Review
              </NuxtLink>
            </div>
            <div v-else class="bg-slate-50 border border-slate-100 p-6 rounded-2xl text-center">
              <p class="text-xs font-semibold text-slate-400">
                You must purchase this product to write a review.
              </p>
            </div>

            <!-- Recent reviews feed -->
            <div class="space-y-6 pt-4">
              <div v-if="reviews.length === 0" class="text-center py-12 border border-slate-100 rounded-2xl bg-slate-50/50">
                <p class="text-sm font-bold text-slate-400">No reviews yet</p>
              </div>
              
              <div class="space-y-4">
                <div 
                  v-for="rev in reviews" 
                  :key="rev.id"
                  class="border-b border-slate-50 pb-6 last:border-0 last:pb-0"
                >
                  <div class="flex items-center justify-between mb-2">
                    <div class="flex items-center gap-3">
                      <div class="w-8 h-8 rounded-full bg-slate-100 border border-slate-200/50 flex items-center justify-center font-bold text-sm text-slate-700 uppercase">
                        {{ rev.user?.name?.charAt(0) }}
                      </div>
                      <div>
                        <span class="text-xs font-bold text-slate-900 block">{{ rev.user?.name }}</span>
                        <div class="flex text-amber-500">
                          <svg v-for="i in 5" :key="i" :class="[i <= rev.rating ? 'fill-current' : 'text-slate-200']" class="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <span class="text-[10px] text-slate-400 font-bold">{{ formatDate(rev.created_at) }}</span>
                  </div>
                  
                  <p class="text-xs text-slate-600 leading-relaxed font-medium pl-11">
                    "{{ rev.comment || 'No review comment provided.' }}"
                  </p>
                  
                  <!-- Review Images -->
                  <div v-if="rev.images && rev.images.length" class="flex flex-wrap gap-2 mt-3 pl-11">
                    <div 
                      v-for="(img, idx) in rev.images" 
                      :key="idx"
                      class="relative w-12 h-12 rounded-lg overflow-hidden border border-slate-100 shadow-sm cursor-zoom-in"
                      @click="activeZoomImage = img"
                    >
                      <img :src="`${apiBase}${img}`" class="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Image Zoom Modal -->
    <div v-if="activeZoomImage" class="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" @click="activeZoomImage = null">
      <div class="relative max-w-4xl max-h-[90vh] bg-white rounded-3xl overflow-hidden shadow-2xl p-2" @click.stop>
        <button 
          @click="activeZoomImage = null"
          class="absolute top-4 right-4 bg-black/60 hover:bg-black text-white p-2 rounded-full transition-colors z-10"
        >
          <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <img :src="`${apiBase}${activeZoomImage}`" class="max-w-full max-h-[85vh] object-contain rounded-2xl" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import api from '../../services/api';
import { useAuthStore } from '../../stores/auth';
import { useCartStore } from '../../stores/cart';
import { useWishlistStore } from '../../stores/wishlist';
import LoadingSpinner from '../../components/LoadingSpinner.vue';
import EmptyState from '../../components/EmptyState.vue';
import { useToast } from '../../composables/useToast';

const route = useRoute();
const authStore = useAuthStore();
const cartStore = useCartStore();
const wishlistStore = useWishlistStore();
const toast = useToast();

const product = ref(null);
const loading = ref(true);
const qty = ref(1);
const activeImage = ref('');

const reviews = ref([]);
const isEligible = ref(false);
const hasPurchased = ref(false);
const alreadyReviewed = ref(false);
const newRating = ref(5);
const newComment = ref('');
const submittingReview = ref(false);

const reviewFiles = ref([]);
const reviewFilePreviews = ref([]);
const activeZoomImage = ref(null);
const apiBase = 'http://localhost:5000';

const isEditingReview = ref(false);
const existingImages = ref([]);

const startEditingReview = () => {
  const myReview = reviews.value.find(r => r.user_id === authStore.user?.id);
  if (myReview) {
    newRating.value = myReview.rating;
    newComment.value = myReview.comment || '';
    existingImages.value = [...(myReview.images || [])];
    reviewFiles.value = [];
    reviewFilePreviews.value = [];
    isEditingReview.value = true;
  }
};

const cancelEditingReview = () => {
  isEditingReview.value = false;
  newRating.value = 5;
  newComment.value = '';
  existingImages.value = [];
  reviewFiles.value = [];
  reviewFilePreviews.value = [];
};

const removeExistingImage = (index) => {
  existingImages.value.splice(index, 1);
};

const handleFileChange = (e) => {
  const files = Array.from(e.target.files);
  if (reviewFiles.value.length + files.length > 5) {
    toast.error('You can upload a maximum of 5 photos.');
    return;
  }
  for (const file of files) {
    reviewFiles.value.push(file);
    const reader = new FileReader();
    reader.onload = (event) => {
      reviewFilePreviews.value.push(event.target.result);
    };
    reader.readAsDataURL(file);
  }
};

const removeReviewFile = (index) => {
  reviewFiles.value.splice(index, 1);
  reviewFilePreviews.value.splice(index, 1);
};

const isWishlisted = computed(() => product.value ? wishlistStore.isInWishlist(product.value.id) : false);

const productRating = computed(() => {
  return parseFloat(product.value?.avg_rating || 0);
});

const productReviewsCount = computed(() => {
  return parseInt(product.value?.total_reviews || 0);
});

const productSpecifications = computed(() => {
  if (product.value?.specifications) {
    try {
      return typeof product.value.specifications === 'string' 
        ? JSON.parse(product.value.specifications) 
        : product.value.specifications;
    } catch (e) {
      console.error(e);
    }
  }
  return {
    'Brand': 'Premium Brands',
    'Category': product.value?.category?.name || 'General',
    'Stock Status': product.value?.stock_quantity > 0 ? 'In Stock' : 'Out of Stock',
    'Warranty': '1 Year Domestic Warranty',
    'Model SKU': product.value?.sku || 'N/A'
  };
});

const fetchReviews = async () => {
  if (!product.value) return;
  try {
    const res = await api.get(`/products/${product.value.id}/reviews`);
    reviews.value = res.data.data.reviews || [];
  } catch (err) {
    console.error('Error fetching reviews', err);
  }
};

const checkEligibility = async () => {
  if (!authStore.isAuthenticated) {
    isEligible.value = false;
    hasPurchased.value = false;
    alreadyReviewed.value = false;
    return;
  }
  if (!product.value) return;
  try {
    const res = await api.get(`/products/${product.value.id}/reviews/eligibility`);
    isEligible.value = res.data.data.eligible;
    hasPurchased.value = res.data.data.hasPurchased;
    alreadyReviewed.value = res.data.data.alreadyReviewed;
  } catch (err) {
    console.error('Error checking eligibility', err);
  }
};

const fetchProduct = async () => {
  loading.value = true;
  try {
    const res = await api.get(`/products/${route.params.slug}`);
    product.value = res.data.data.product;
    if (product.value?.images?.length > 0) {
      const primary = product.value.images.find(img => img.is_primary) || product.value.images[0];
      activeImage.value = primary.image_url.startsWith('http') ? primary.image_url : `http://localhost:5000${primary.image_url}`;
    }
    await fetchReviews();
    await checkEligibility();
  } catch (err) {
    console.error('Error fetching product', err);
  } finally {
    loading.value = false;
  }
};

const handleAddToCart = async () => {
  if (!authStore.isAuthenticated) {
    toast.error('Please log in to add items to your cart.');
    navigateTo('/auth/login');
    return;
  }
  if (product.value) {
    const success = await cartStore.addToCart(product.value.id, qty.value);
    if (success) {
      toast.success(`${product.value.name} added to cart.`);
    } else {
      toast.error(cartStore.error || 'Failed to add item to cart.');
    }
  }
};

const handleBuyNow = () => {
  if (!authStore.isAuthenticated) {
    toast.error('Please log in to purchase products.');
    navigateTo('/auth/login');
    return;
  }
  if (product.value) {
    if (product.value.stock_quantity < qty.value) {
      toast.error('Insufficient stock for the requested quantity.');
      return;
    }
    cartStore.setBuyNowItem(product.value, qty.value);
    toast.success('Proceeding to checkout...');
    navigateTo('/checkout?buyNow=true');
  }
};

const toggleWishlist = () => {
  if (product.value) {
    wishlistStore.toggleWishlist(product.value.id);
  }
};

const handleSubmitReview = async () => {
  if (newRating.value < 1 || newRating.value > 5) {
    toast.error('Please select a rating between 1 and 5 stars.');
    return;
  }
  submittingReview.value = true;
  try {
    const formData = new FormData();
    formData.append('rating', newRating.value);
    formData.append('comment', newComment.value);
    reviewFiles.value.forEach(file => {
      formData.append('images', file);
    });

    const url = `/products/${product.value.id}/reviews`;

    if (isEditingReview.value) {
      formData.append('existing_images', JSON.stringify(existingImages.value));
      await api.put(url, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      toast.success('Your review has been updated successfully.');
      isEditingReview.value = false;
    } else {
      await api.post(url, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      toast.success('Thank you! Your review has been submitted.');
    }

    newComment.value = '';
    newRating.value = 5;
    reviewFiles.value = [];
    reviewFilePreviews.value = [];
    existingImages.value = [];
    await fetchReviews();
    await checkEligibility();
    
    // Refresh product details for dynamic stats update
    const res = await api.get(`/products/${route.params.slug}`);
    product.value = res.data.data.product;
  } catch (err) {
    console.error(err);
    toast.error(err.response?.data?.message || 'Failed to submit review.');
  } finally {
    submittingReview.value = false;
  }
};

const formatDate = (dateStr) => {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });
};

onMounted(fetchProduct);
</script>
