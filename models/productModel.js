// models/productModel.js
const { Sequelize, DataTypes } = require('sequelize');
const { sequelize } = require('./userModel'); // Import existing Sequelize instance

const Product = sequelize.define('Product', {
    product_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    vendor_id: {
        type: DataTypes.INTEGER,
        references: {
            model: 'vendors', // Reference the vendors table
            key: 'vendor_id',
        },
        allowNull: false,
    },
    product_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
    },
    product_price: {
        type: DataTypes.DECIMAL(5, 2),
        allowNull: false,
    },
    product_category: {
        type: DataTypes.STRING(20),
        allowNull: false,
    },
    product_details: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    created_at: {
        type: DataTypes.DATE,
        defaultValue: Sequelize.NOW,
    },
    image_url: {
        type: DataTypes.STRING(255),
        allowNull: true,
    },
}, {
    tableName: 'products',
    timestamps: false,
});

sequelize.sync()
    .then(() => console.log('Products table has been created'))
    .catch((err) => console.log('Error creating products table:', err));

module.exports = { Product };
