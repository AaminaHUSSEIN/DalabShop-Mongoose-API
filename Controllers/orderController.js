const Order = require('../Models/orderModel');

const findAll = async (req, res) => {
    try {
        const orders = await Order.find().populate('productId'); 
        res.json(orders);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch orders" });
    }
};

const getById = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id).populate('productId');
        if (!order) return res.status(404).json({ error: "Order not found" });
        res.json(order);
    } catch (err) {
        res.status(500).json({ error: "Invalid order ID" });
    }
};

const createOrder = async (req, res) => {
    try {
        const { customerName, productId, quantity, totalAmount } = req.body;

        const order = new Order({
            customerName,
            productId,
            quantity,
            totalAmount,
            status: "Pending"
        });

        await order.save();

        res.status(201).json({
            is_success: true,
            newId: order._id
        });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

const updateOrder = async (req, res) => {
    try {
        const order = await Order.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!order) return res.status(404).json({ error: "Order not found" });
        res.json({ is_success: true, matchedCount: 1 });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

const updateStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );
        if (!order) return res.status(404).json({ error: "Order not found" });
        res.json({ is_success: true, matchedCount: 1 });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

const deleteOrder = async (req, res) => {
    try {
        const order = await Order.findByIdAndDelete(req.params.id);
        if (!order) return res.status(404).json({ error: "Order not found" });
        res.json({ is_success: true, deletedCount: 1 });
    } catch (err) {
        res.status(500).json({ error: "Failed to delete order" });
    }
};

module.exports = {
    findAll,
    getById,
    createOrder,
    updateOrder,
    updateStatus,
    deleteOrder
};