const Product = require('../models/Product');

// Add a new product
// POST /products
exports.createProduct = async (req, res) => {
    try {
        const product = new Product(req.body);
        const savedProduct = await product.save();
        res.status(201).json(savedProduct);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get all products
// GET /products
exports.getAllProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: 'Server error while fetching products', error: error.message });
    }
};

// Search product by name
// GET /products/search?name=xyz
exports.searchProductsByName = async (req, res) => {
    try {
        const nameQuery = req.query.name;
        if (!nameQuery) {
            return res.status(400).json({ message: 'Please provide a search term using ?name=searchTerm' });
        }
        
        // Case insensitive search using regex
        const products = await Product.find({ name: { $regex: nameQuery, $options: 'i' } });
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: 'Server error while searching products', error: error.message });
    }
};

// Filter by category
// GET /products/category?cat=xyz
exports.filterProductsByCategory = async (req, res) => {
    try {
        const categoryQuery = req.query.cat;
        if (!categoryQuery) {
            return res.status(400).json({ message: 'Please provide a category using ?cat=categoryName' });
        }
        
        // Case insensitive perfect match or adjust based on exact needs
        const products = await Product.find({ category: new RegExp('^' + categoryQuery + '$', 'i') });
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: 'Server error while filtering products', error: error.message });
    }
};

// Get product by ID
// GET /products/:id
exports.getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: 'Server error while fetching product', error: error.message });
    }
};

// Update product details
// PUT /products/:id
exports.updateProduct = async (req, res) => {
    try {
        // Use runValidators to ensure enum & min/max are checked on updating
        const updatedProduct = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!updatedProduct) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.status(200).json(updatedProduct);
    } catch (error) {
        res.status(400).json({ message: 'Error updating product', error: error.message });
    }
};

// Delete a product
// DELETE /products/:id
exports.deleteProduct = async (req, res) => {
    try {
        const deletedProduct = await Product.findByIdAndDelete(req.params.id);
        if (!deletedProduct) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.status(200).json({ message: 'Product deleted successfully', product: deletedProduct });
    } catch (error) {
        res.status(500).json({ message: 'Server error while deleting product', error: error.message });
    }
};
