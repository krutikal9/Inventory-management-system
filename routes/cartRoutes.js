const express = require('express');
const { Order } = require('../models/orderModel');
const { Product } = require('../models/productModel');
const { User } = require('../models/userModel');
const { OrderItem } = require('../models/orderItemsModel'); // Import OrderItems model
const router = express.Router();

// Add item to the cart
router.post('/add-to-cart/:productId', (req, res) => {
    const { productId } = req.params;
    const { quantity } = req.body;

    // Check if the cart already exists in the session
    if (!req.session.cart) {
        req.session.cart = [];  // Initialize cart if it doesn't exist
    }

    // Find if the product is already in the cart
    const productIndex = req.session.cart.findIndex(item => item.productId === parseInt(productId));

    if (productIndex >= 0) {
        // Update quantity if product already exists in the cart
        req.session.cart[productIndex].quantity += parseInt(quantity);
    } else {
        // Add new product to the cart
        req.session.cart.push({ productId: parseInt(productId), quantity: parseInt(quantity) });
    }
    const redirectTo = req.get('referer') || '/';
    res.redirect(redirectTo);  // Redirect to cart page to view the updated cart
});

// View the cart
// In cartRoutes.js or wherever you handle the cart route
// View the cart
router.get('/', async (req, res) => {
    const cart = req.session.cart || [];  // Fetch the cart from session (or empty array if no cart exists)

    // Get all the product IDs in the cart
    const productIds = cart.map(item => item.productId);

    try {
        const products = await Product.findAll({
            where: { product_id: productIds }
        });

        // Map over the cart to add product details to each cart item
        const cartWithDetails = cart.map(item => {
            const product = products.find(p => p.product_id === item.productId);
            return {
                ...item,
                product_name: product ? product.product_name : 'Unknown Product',
                product_price: product ? parseFloat(product.product_price) : 0  // Ensure it's a number
            };
        });

        // Render the cart view with the product details included
        res.render('cart', { cart: cartWithDetails });
    } catch (err) {
        console.error('Error fetching products:', err);
        res.status(500).send('Something went wrong while fetching product details.');
    }
});


// Remove an item from the cart (AJAX version)
router.post('/remove/:productId', (req, res) => {
    const { productId } = req.params;

    // Remove the product from the cart
    req.session.cart = req.session.cart.filter(item => item.productId !== parseInt(productId));
    const redirectTo = req.get('referer') || '/';
    res.redirect(redirectTo);  // Redirect to cart page
});


// Update quantity of an item in the cart
router.post('/update/:productId', (req, res) => {
    const { productId } = req.params;
    const { quantity } = req.body;

    // Find the product in the cart and update its quantity
    const product = req.session.cart.find(item => item.productId === parseInt(productId));

    if (product) {
        product.quantity = parseInt(quantity);
    }
    const redirectTo = req.get('referer') || '/';
    res.redirect(redirectTo);  // Redirect to cart page
});


// Handle order confirmation
router.post('/confirm', async (req, res) => {
    const userId = req.session.userId;  // Assuming the user is logged in and userId is stored in the session
    const cart = req.session.cart || [];  // Assuming the cart is stored in the session

    console.log(userId);
    console.log(cart);

    if (!userId || cart.length === 0) {
        return res.status(400).send('No items in cart or user not logged in');
    }

    let totalOrderPrice = 0;  // Variable to calculate the total order price

    try {
        // Create a new order with price set to 0 initially (we'll update this later)
        const order = await Order.create({
            user_id: userId,
            price: 0, // This will be updated after calculating the total price
            status: 'P', // Pending status
            quantity: 0, // To be updated based on cart items
            confirmation_code: generateConfirmationCode(), // Generate a unique confirmation code
        });

        // Loop through the cart to add order items
        for (const item of cart) {
            // Fetch the product details for the current item
            const product = await Product.findByPk(item.productId);

            if (!product) {
                return res.status(404).send('Product not found');
            }

            // Calculate total price for this item
            const itemTotalPrice = parseFloat(product.product_price) * item.quantity;

            // Accumulate the total order price
            totalOrderPrice += itemTotalPrice;

            // Create the order item record, including product details
            await OrderItem.create({
                order_id: order.order_id,         // The ID of the order being created
                product_id: item.productId,       // The ID of the product being ordered
                product_name: product.product_name, // Store the product name
                quantity: item.quantity,          // The quantity from the cart
                price: product.product_price, // The price per product
                total_price: itemTotalPrice,      // Total price for this product (quantity * price)
            });
        }

        // Update the total order price in the Order table after processing all items
        await order.update({
            price: totalOrderPrice,  // Set the total price for the entire order
            quantity: cart.reduce((acc, item) => acc + item.quantity, 0),  // Total quantity of all items
        });

        // Clear the cart after the order is confirmed
        req.session.cart = [];

        // Redirect to the order confirmation page (this can be customized based on your app flow)
        res.redirect(`/cart/confirmation?orderId=${order.order_id}`);
    } catch (err) {
        console.error("Error confirming order:", err);
        res.status(500).send('Error confirming order');
    }
});


// Function to generate a random confirmation code
function generateConfirmationCode() {
    return Math.random().toString(36).substr(2, 5).toUpperCase(); // Generates a random 5 character code
}

// routes/cartRoutes.js (Add this below the previous route)
router.get('/confirmation', (req, res) => {
    const { orderId } = req.query; // Extract the order ID from query parameters

    if (!orderId) {
        return res.status(400).send('No order ID provided');
    }

    // Render the confirmation page and pass the order ID
    res.render('confirmation', { orderId });
});


module.exports = router;
