const Product = require('../Models/productModel');

const findAll = async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch products" });
    }
};

const getById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ error: "Product not found" });
        res.json(product);
    } catch (err) {
        res.status(500).json({ error: "Invalid product ID" });
    }
};

const createProduct = async (req, res) => {
    try {
        const { name, price, category, stock } = req.body;

        const product = new Product({ name, price, category, stock });
        await product.save();

        res.status(201).json({
            is_success: true,
            newId: product._id
        });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

const updateProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!product) return res.status(404).json({ error: "Product not found" });
        res.json({ is_success: true, matchedCount: 1 });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) return res.status(404).json({ error: "Product not found" });
        res.json({ is_success: true, deletedCount: 1 });
    } catch (err) {
        res.status(500).json({ error: "Failed to delete product" });
    }
};

module.exports = { findAll, getById, createProduct, updateProduct, deleteProduct };