const { Sequelize, DataTypes } = require('sequelize');
const { sequelize } = require('./userModel'); // Assuming you're using sequelize for DB connection

const OrderItem = sequelize.define('OrderItem', {
    order_item_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    order_id: {
        type: DataTypes.INTEGER,
        references: {
            model: 'orders', // Assuming orders table exists
            key: 'order_id',
        },
    },
    product_id: {
        type: DataTypes.INTEGER,
        references: {
            model: 'products', // Assuming products table exists
            key: 'product_id',
        },
    },
    product_name: {
        type: DataTypes.STRING,
    },
    quantity: {
        type: DataTypes.INTEGER,
    },
    product_price: {
        type: DataTypes.DECIMAL(10, 2),
    },
    total_price: {
        type: DataTypes.DECIMAL(10, 2),
    },
}, {
    tableName: 'order_items',
    timestamps: false,
});

module.exports = { OrderItem };
