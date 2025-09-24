// authController.js

const { User } = require('../models/userModel');
const bcrypt = require("bcrypt");
// Register user function
// Register user function

const saltRounds = 10;
exports.registerUser = async (req, res) => {
    const { firstname, lastname, email, password, phoneNumber, address } = req.body;

    console.log(phoneNumber);

    // Determine the role based on the URL
    const role = req.baseUrl.includes('admin') ? 'admin' : 'customer';

    // Validation: Check if required fields are provided
    if (!firstname || !lastname || !email || !password) {
        return res.status(400).send('First name, last name, email, and password are required');
    }

    try {
        // Hash the password asynchronously
        const password_hash = await bcrypt.hash(password, saltRounds);

        // Create a new user in the database
        const newUser = await User.create({
            firstname,
            lastname,
            email,
            password_hash,
            phone_number:phoneNumber,
            address,
            role,
        });

        // After successful registration, redirect to the login page
        res.redirect('/login'); // Redirecting to the login page

    } catch (err) {
        console.error("Error registering user:", err);

        // Handle unique constraint violation (e.g., email already exists)
        if (err.name === 'SequelizeUniqueConstraintError') {
            return res.status(400).send('Email already exists');
        }

        res.status(500).send('Error registering user');
    }
};



exports.loginUser = async (req, res) => {
    const { email, password } = req.body;
    console.log(email, password);

    // Validation: Check if email and password are provided
    if (!email || !password) {
        return res.status(400).send('Email and password are required');
    }

    try {
        // Find the user by email
        const user = await User.findOne({ where: { email } });

        // Check if the user exists
        if (!user) {
            return res.status(404).send('User not found');
        }

        // Compare the password with the stored hash
        const isPasswordValid = await bcrypt.compare(password, user.password_hash);

        if (isPasswordValid) {
            // Save user ID in session
            req.session.userId = user.user_id;

            // Redirect based on user role
            if (user.role === 'admin') {
                return res.redirect('/admin/dashboard'); // Admin dashboard route
            } else {
                return res.redirect('/home'); // Main website home page
            }
        } else {
            return res.status(401).send('Invalid credentials');
        }
    } catch (err) {
        console.error("Error logging in user:", err);
        return res.status(500).send('Error logging in user');
    }
};

