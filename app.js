const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const session = require('express-session');
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const { sequelize } = require('./models/userModel');
require('./models/associations'); // Import associations
const cartRoutes = require('./routes/cartRoutes');
const adminRoutes = require('./admin/routes/adminRoutes');


const app = express();

// Set EJS as the view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files from the "public" directory
app.use(express.static(path.join(__dirname, 'public')));
// Serve static files for admin panel
app.use('/admin', express.static(path.join(__dirname, 'admin')));


// Set up body parser middleware to parse form data
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Set up session middleware
app.use(session({
    secret: 'your-secret-key', // Used to sign the session ID cookie
    resave: false,  // Don't save session if it's unmodified
    saveUninitialized: true,  // Create session if it doesn't exist
    cookie: { secure: false } // Use `secure: true` if using HTTPS
}));

// Use the authentication routes
app.use(authRoutes);
app.use('/products', productRoutes);
app.use('/cart', cartRoutes);




// Admin views
// Admin views setup middleware
app.use('/admin', (req, res, next) => {
    req.app.set('views', path.join(__dirname, 'admin/views')); // Admin-specific views
    next();
}, adminRoutes); // Register admin routes after views are set

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

sequelize.authenticate()
    .then(() => console.log('Database connected successfully'))
    .catch((err) => console.log('Database connection error:', err));
