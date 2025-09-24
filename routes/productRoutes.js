// routes/productRoutes.js
const express = require('express');
const router = express.Router();
const { Product } = require('../models/productModel');

const { Vendor } = require('../models/vendorModel'); // Import Vendor model




// Route to fetch products by category
router.get('/category/:categoryName', async (req, res) => {
    const { categoryName } = req.params;
    const cart = req.session.cart || [];  // Fetch the cart from session (or empty array if no cart exists)

    const productIds = cart.map(item => item.productId);
    try {
        const products = await Product.findAll({ where: { product_category: categoryName } });
        const cartProducts = await Product.findAll({
            where: { product_id: productIds }
        });
        const cartWithDetails = cart.map(item => {
            const product = cartProducts.find(p => p.product_id === item.productId);
            return {
                ...item,
                product_name: product ? product.product_name : 'Unknown Product',
                product_price: product ? parseFloat(product.product_price) : 0  // Ensure it's a number
            };

        });


        res.render('category', { products,categoryName,cart: cartWithDetails});
    } catch (err) {
        console.error('Error fetching category:', err);
        res.status(500).send('Something went wrong.');
    }
});


module.exports = router;
