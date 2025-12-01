const Order = require('../models/Order');

exports.createOrder = async (req, res) => {
    try {
        const order = await Order.create(req.body);
        res.json({ message: "Order created", order });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

exports.getOrders = async (req, res) => {
    const orders = await Order.find().populate("user");
    res.json(orders);
};
