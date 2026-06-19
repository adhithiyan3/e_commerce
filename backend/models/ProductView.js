const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ProductView = sequelize.define('ProductView', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  product_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  ip_address: {
    type: DataTypes.STRING(45),
    allowNull: true
  }
}, {
  tableName: 'product_views',
  updatedAt: false
});

module.exports = ProductView;
