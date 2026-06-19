const { Wishlist, Product, ProductImage } = require('../models');

class WishlistService {
  static async getWishlist(userId) {
    return Wishlist.findAll({
      where: { user_id: userId },
      include: [{
        model: Product, as: 'product',
        include: [{ model: ProductImage, as: 'images', where: { is_primary: true }, required: false }]
      }],
      order: [['created_at', 'DESC']]
    });
  }

  static async addToWishlist(userId, productId) {
    const product = await Product.findByPk(productId);
    if (!product) { const e = new Error('Product not found'); e.statusCode = 404; throw e; }
    const existing = await Wishlist.findOne({ where: { user_id: userId, product_id: productId } });
    if (existing) { const e = new Error('Already in wishlist'); e.statusCode = 409; throw e; }
    await Wishlist.create({ user_id: userId, product_id: productId });
    return this.getWishlist(userId);
  }

  static async removeFromWishlist(userId, productId) {
    const item = await Wishlist.findOne({ where: { user_id: userId, product_id: productId } });
    if (!item) { const e = new Error('Not in wishlist'); e.statusCode = 404; throw e; }
    await item.destroy();
    return this.getWishlist(userId);
  }
}

module.exports = WishlistService;
