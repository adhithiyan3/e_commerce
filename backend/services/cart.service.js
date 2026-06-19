const { Cart, CartItem, Product, ProductImage } = require('../models');

class CartService {
  static async getOrCreateCart(userId) {
    let cart = await Cart.findOne({ where: { user_id: userId } });
    if (!cart) {
      cart = await Cart.create({ user_id: userId });
    }
    return cart;
  }

  static async getCart(userId) {
    const cart = await Cart.findOne({
      where: { user_id: userId },
      include: [{
        model: CartItem,
        as: 'items',
        include: [{
          model: Product,
          as: 'product',
          include: [{ model: ProductImage, as: 'images', where: { is_primary: true }, required: false }]
        }]
      }]
    });

    if (!cart) {
      return { items: [], totalAmount: 0, totalItems: 0 };
    }

    const totalAmount = cart.items.reduce((sum, item) => {
      return sum + (parseFloat(item.product.price) * item.quantity);
    }, 0);

    const totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);

    return {
      id: cart.id,
      items: cart.items,
      totalAmount: parseFloat(totalAmount.toFixed(2)),
      totalItems
    };
  }

  static async addItem(userId, productId, quantity = 1) {
    const product = await Product.findByPk(productId);
    if (!product) {
      const error = new Error('Product not found');
      error.statusCode = 404;
      throw error;
    }

    if (product.status !== 'active') {
      const error = new Error('Product is not available');
      error.statusCode = 400;
      throw error;
    }

    if (product.stock_quantity < quantity) {
      const error = new Error('Insufficient stock');
      error.statusCode = 400;
      throw error;
    }

    const cart = await this.getOrCreateCart(userId);

    // Check if item already in cart
    let cartItem = await CartItem.findOne({
      where: { cart_id: cart.id, product_id: productId }
    });

    if (cartItem) {
      const newQty = cartItem.quantity + quantity;
      if (newQty > product.stock_quantity) {
        const error = new Error('Cannot add more than available stock');
        error.statusCode = 400;
        throw error;
      }
      await cartItem.update({ quantity: newQty });
    } else {
      cartItem = await CartItem.create({
        cart_id: cart.id,
        product_id: productId,
        quantity
      });
    }

    return this.getCart(userId);
  }

  static async updateItem(userId, itemId, quantity) {
    const cart = await Cart.findOne({ where: { user_id: userId } });
    if (!cart) {
      const error = new Error('Cart not found');
      error.statusCode = 404;
      throw error;
    }

    const cartItem = await CartItem.findOne({
      where: { id: itemId, cart_id: cart.id },
      include: [{ model: Product, as: 'product' }]
    });

    if (!cartItem) {
      const error = new Error('Cart item not found');
      error.statusCode = 404;
      throw error;
    }

    if (quantity > cartItem.product.stock_quantity) {
      const error = new Error('Insufficient stock');
      error.statusCode = 400;
      throw error;
    }

    if (quantity <= 0) {
      await cartItem.destroy();
    } else {
      await cartItem.update({ quantity });
    }

    return this.getCart(userId);
  }

  static async removeItem(userId, itemId) {
    const cart = await Cart.findOne({ where: { user_id: userId } });
    if (!cart) {
      const error = new Error('Cart not found');
      error.statusCode = 404;
      throw error;
    }

    const cartItem = await CartItem.findOne({
      where: { id: itemId, cart_id: cart.id }
    });

    if (!cartItem) {
      const error = new Error('Cart item not found');
      error.statusCode = 404;
      throw error;
    }

    await cartItem.destroy();
    return this.getCart(userId);
  }

  static async clearCart(userId) {
    const cart = await Cart.findOne({ where: { user_id: userId } });
    if (cart) {
      await CartItem.destroy({ where: { cart_id: cart.id } });
    }
    return { items: [], totalAmount: 0, totalItems: 0 };
  }
}

module.exports = CartService;
