const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Product Name is required']
    },
    code: {
        type: String,
        required: [true, 'Product Code is required'],
        unique: true
    },
    category: {
        type: String,
        enum: ['Electronics', 'Clothing', 'Food', 'Furniture', 'Other'],
        required: true
    },
    supplierName: {
        type: String,
        required: [true, 'Supplier Name is required']
    },
    quantityInStock: {
        type: Number,
        required: true,
        min: [0, 'Quantity in Stock must be a non-negative number']
    },
    reorderLevel: {
        type: Number,
        required: true,
        min: [1, 'Reorder Level must be greater than 0']
    },
    unitPrice: {
        type: Number,
        required: true,
        min: [0.01, 'Unit Price must be a positive value']
    },
    manufactureDate: {
        type: Date,
        required: true
    },
    productType: {
        type: String,
        enum: ['Perishable', 'Non-Perishable'],
        required: true
    },
    status: {
        type: String,
        enum: ['Available', 'Out of Stock'],
        default: 'Available'
    }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
