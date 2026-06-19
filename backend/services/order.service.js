const { Op } = require('sequelize');
const { Order, OrderItem, Product, ProductImage, Cart, CartItem, User } = require('../models');
const { getPagination, getPagingData } = require('../utils/pagination');

class OrderService {
  static generateOrderNumber() {
    const prefix = 'SCH';
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `${prefix}-${timestamp}-${random}`;
  }

  static async placeOrder(userId, orderData) {
    let itemsToProcess = [];
    let totalAmount = 0;
    let isBuyNow = false;

    if (orderData.buy_now_product_id) {
      isBuyNow = true;
      const product = await Product.findByPk(orderData.buy_now_product_id);
      if (!product) {
        const e = new Error('Product not found'); e.statusCode = 404; throw e;
      }
      const qty = parseInt(orderData.buy_now_quantity) || 1;
      if (product.stock_quantity < qty) {
        const e = new Error(`Insufficient stock for ${product.name}`); e.statusCode = 400; throw e;
      }
      itemsToProcess.push({
        product: product,
        quantity: qty
      });
      totalAmount = parseFloat(product.price) * qty;
    } else {
      const cart = await Cart.findOne({
        where: { user_id: userId },
        include: [{ model: CartItem, as: 'items', include: [{ model: Product, as: 'product' }] }]
      });

      if (!cart || !cart.items || cart.items.length === 0) {
        const e = new Error('Cart is empty'); e.statusCode = 400; throw e;
      }

      // Validate stock
      for (const item of cart.items) {
        if (item.product.stock_quantity < item.quantity) {
          const e = new Error(`Insufficient stock for ${item.product.name}`); e.statusCode = 400; throw e;
        }
      }

      itemsToProcess = cart.items;
      totalAmount = cart.items.reduce((sum, item) => sum + (parseFloat(item.product.price) * item.quantity), 0);
    }

    const order = await Order.create({
      user_id: userId,
      order_number: this.generateOrderNumber(),
      total_amount: totalAmount,
      shipping_address: orderData.shipping_address,
      shipping_city: orderData.shipping_city,
      shipping_state: orderData.shipping_state,
      shipping_zip: orderData.shipping_zip,
      payment_method: orderData.payment_method || 'cod',
      notes: orderData.notes
    });

    // Create order items and update stock
    for (const item of itemsToProcess) {
      await OrderItem.create({
        order_id: order.id,
        product_id: item.product.id,
        product_name: item.product.name,
        product_price: item.product.price,
        quantity: item.quantity,
        subtotal: parseFloat(item.product.price) * item.quantity
      });
      await item.product.update({ stock_quantity: item.product.stock_quantity - item.quantity });
    }

    // Clear cart only if not a Buy Now order
    if (!isBuyNow) {
      const cart = await Cart.findOne({ where: { user_id: userId } });
      if (cart) {
        await CartItem.destroy({ where: { cart_id: cart.id } });
      }
    }

    return Order.findByPk(order.id, {
      include: [{ model: OrderItem, as: 'items' }]
    });
  }

  static async getOrders(query, userId = null, isAdmin = false) {
    const { page, limit, offset } = getPagination(query);
    const where = {};
    if (!isAdmin) where.user_id = userId;
    if (query.status) where.status = query.status;

    const data = await Order.findAndCountAll({
      where, limit, offset,
      order: [['created_at', 'DESC']],
      include: [
        { model: OrderItem, as: 'items' },
        { model: User, as: 'user', attributes: ['id', 'name', 'email'] }
      ],
      distinct: true
    });

    return getPagingData(data, page, limit);
  }

  static async getOrderById(orderId, userId = null, isAdmin = false) {
    const where = { id: orderId };
    if (!isAdmin) where.user_id = userId;

    const order = await Order.findOne({
      where,
      include: [
        { model: OrderItem, as: 'items', include: [{ model: Product, as: 'product', include: [{ model: ProductImage, as: 'images', where: { is_primary: true }, required: false }] }] },
        { model: User, as: 'user', attributes: ['id', 'name', 'email', 'phone'] }
      ]
    });

    if (!order) { const e = new Error('Order not found'); e.statusCode = 404; throw e; }
    return order;
  }

  static async updateStatus(orderId, status) {
    const order = await Order.findByPk(orderId);
    if (!order) { const e = new Error('Order not found'); e.statusCode = 404; throw e; }

    if (status === 'delivered') {
      await order.update({ status, payment_status: 'paid' });
    } else if (status === 'cancelled' && order.status !== 'delivered') {
      // Restore stock
      const items = await OrderItem.findAll({ where: { order_id: orderId } });
      for (const item of items) {
        await Product.increment('stock_quantity', { by: item.quantity, where: { id: item.product_id } });
      }
      await order.update({ status, payment_status: 'refunded' });
    } else {
      await order.update({ status });
    }

    return Order.findByPk(orderId, { include: [{ model: OrderItem, as: 'items' }] });
  }
}

module.exports = OrderService;
