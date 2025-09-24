// models/orderModel.js
const { Sequelize, DataTypes } = require('sequelize');
const { sequelize } = require('./userModel'); // Assuming userModel exports the sequelize instance

const Order = sequelize.define('Order', {
    order_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    user_id: {
        type: DataTypes.INTEGER,
        references: {
            model: 'users',
            key: 'user_id',
        },
        allowNull: false,
    },
    price: {
        type: DataTypes.DECIMAL(5, 2),
        allowNull: false,
    },
    order_date: {
        type: DataTypes.DATE,
        defaultValue: Sequelize.NOW,
    },
    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    status: {
        type: DataTypes.CHAR(1),
        allowNull: false,
        validate: {
            isIn: [['D', 'P', 'C']], // D - Delivered, P - Pending, F - Failed
        },
    },
    confirmation_code: {
        type: DataTypes.STRING(5),
        allowNull: true,
    },
    last_updated: {
        type: DataTypes.DATE,
        defaultValue: Sequelize.NOW,
    },
}, {
    tableName: 'orders',
    timestamps: false,
});

sequelize.sync()
    .then(() => console.log('Orders table has been created'))
    .catch((err) => console.log('Error creating orders table:', err));

module.exports = { Order };
