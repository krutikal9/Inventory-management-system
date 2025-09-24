const { Sequelize, DataTypes } = require('sequelize');
require('dotenv').config(); // Load environment variables

// Initialize Sequelize with PostgreSQL connection
const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        dialect: 'postgres',
    }
);

// Define the User model based on the new schema
const User = sequelize.define('User', {
    user_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    firstname: {
        type: DataTypes.STRING(25),
        allowNull: false,
    },
    lastname: {
        type: DataTypes.STRING(25),
        allowNull: false,
    },
    email: {
        type: DataTypes.STRING(20),
        allowNull: false,
        unique: true,
    },
    password_hash: {
        type: DataTypes.STRING(255), // Increased to handle larger password hashes
        allowNull: false,
    },
    phone_number: {
        type: DataTypes.STRING(15), // Use string for phone numbers
        allowNull: true,
    },
    role: {
        type: DataTypes.ENUM('admin', 'customer'),
        allowNull: false,
    },
    address: {
        type: DataTypes.STRING(30),
        allowNull: true,
    },
    created_at: {
        type: DataTypes.DATE,
        defaultValue: Sequelize.NOW,
    },
}, {
    tableName: 'users', // Ensure the table name matches
    timestamps: false,  // Disable Sequelize's automatic timestamps
});

// Sync the model with the database (development purposes)
sequelize.sync()
    .then(() => console.log("Users table has been created"))
    .catch((err) => console.log("Error creating table:", err));

module.exports = { sequelize, User }; // Export Sequelize instance and User model
