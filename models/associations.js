const { Product } = require('./productModel');
const { Vendor } = require('./vendorModel');
const { User } = require('./userModel');
const { Order } = require('./orderModel');  // Import the Order model
const { OrderItem } = require('./orderItemsModel'); // Import OrderItems model

// Define the relationship between Product and Vendor
Product.belongsTo(Vendor, {
    foreignKey: 'vendor_id', // Specify the foreign key
    targetKey: 'vendor_id', // Specify the primary key in Vendor model
});

Vendor.hasMany(Product, {
    foreignKey: 'vendor_id', // Specify the foreign key
    sourceKey: 'vendor_id', // Specify the primary key in Product model
});

// Define the relationship between Order and User
Order.belongsTo(User, {
    foreignKey: 'user_id', // Foreign key in the order table
    targetKey: 'user_id',  // Primary key in the User model
});

User.hasMany(Order, {
    foreignKey: 'user_id', // Foreign key in the order table
    sourceKey: 'user_id',  // Primary key in the User model
});


// Define the one-to-many relationship
Order.hasMany(OrderItem, {
    foreignKey: 'order_id',
    sourceKey: 'order_id',
});

OrderItem.belongsTo(Order, {
    foreignKey: 'order_id',
    targetKey: 'order_id',
});

module.exports = { Product, Vendor, User, Order };

