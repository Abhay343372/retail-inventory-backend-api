const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// Search product by name (must be before /:id)
// GET /products/search?name=xyz
router.get('/search', productController.searchProductsByName);

// Filter by category (must be before /:id)
// GET /products/category?cat=xyz
router.get('/category', productController.filterProductsByCategory);

// Add a new product
// POST /products
router.post('/', productController.createProduct);

// Get all products
// GET /products
router.get('/', productController.getAllProducts);

// Get product by ID
// GET /products/:id
router.get('/:id', productController.getProductById);

// Update product details
// PUT /products/:id
router.put('/:id', productController.updateProduct);

// Delete a product
// DELETE /products/:id
router.delete('/:id', productController.deleteProduct);

module.exports = router;
