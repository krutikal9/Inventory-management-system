// models/vendorModel.js
const { Sequelize, DataTypes } = require('sequelize');
const { sequelize } = require('./userModel'); // Import existing Sequelize instance

const Vendor = sequelize.define('Vendor', {
    vendor_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    vendor_name: {
        type: DataTypes.STRING(30),
        allowNull: false,
    },
    vendor_details: {
        type: DataTypes.STRING(50),
        allowNull: true,
    },
}, {
    tableName: 'vendors',
    timestamps: false,
});

sequelize.sync()
    .then(() => console.log('Vendors table has been created'))
    .catch((err) => console.log('Error creating vendors table:', err));

module.exports = { Vendor };
