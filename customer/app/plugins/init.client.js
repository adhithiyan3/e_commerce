import { useAuthStore } from '../stores/auth';
import { useCartStore } from '../stores/cart';
import { useWishlistStore } from '../stores/wishlist';

export default defineNuxtPlugin((nuxtApp) => {
  const auth = useAuthStore();
  const cart = useCartStore();
  const wishlist = useWishlistStore();

  if (auth.isAuthenticated) {
    auth.loadUser().then(() => {
      cart.fetchCart();
      wishlist.fetchWishlist();
    });
  }
});
