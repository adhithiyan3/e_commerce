<template>
  <footer class="bg-slate-900 text-slate-400 py-12 mt-20 border-t border-slate-800">
    <div class="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
      <div>
        <span class="text-xl font-bold text-white bg-gradient-to-r from-indigo-400 to-indigo-300 bg-clip-text text-transparent">E-Commerce</span>
        <p class="mt-4 text-sm text-slate-400">A modern, production-ready full-stack eCommerce platform designed for scaling digital products and retail commerce.</p>
      </div>
      <div>
        <h4 class="text-sm font-semibold text-slate-200 uppercase tracking-wider">Shop</h4>
        <ul class="mt-4 space-y-2 text-sm">
          <li><NuxtLink to="/products" class="hover:text-white transition-colors">All Products</NuxtLink></li>
          <li><NuxtLink to="/products?featured=true" class="hover:text-white transition-colors">Featured</NuxtLink></li>
        </ul>
      </div>
      <div>
        <h4 class="text-sm font-semibold text-slate-200 uppercase tracking-wider">Support</h4>
        <ul class="mt-4 space-y-2 text-sm">
          <li><a href="#" class="hover:text-white transition-colors">Contact Us</a></li>
          <li><a href="#" class="hover:text-white transition-colors">FAQs</a></li>
          <li><a href="#" class="hover:text-white transition-colors">Terms of Service</a></li>
        </ul>
      </div>
      <div>
        <h4 class="text-sm font-semibold text-slate-200 uppercase tracking-wider">Account</h4>
        <ul class="mt-4 space-y-2 text-sm">
          <li><NuxtLink to="/profile" class="hover:text-white transition-colors">Manage Profile</NuxtLink></li>
          <li><NuxtLink to="/orders" class="hover:text-white transition-colors">Order History</NuxtLink></li>
        </ul>
      </div>
    </div>
    <div class="container mx-auto px-4 mt-8 pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
      &copy; 2026 E-Commerce Hub. All rights reserved. Built with Nuxt.js, Express.js & MySQL.
    </div>
  </footer>
</template>
