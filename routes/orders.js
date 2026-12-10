const express = require('express');
const Order = require('../models/Order');
const Product = require('../models/Product');
const { protect } = require('../middleware/auth');
const router = express.Router();

// POST /api/orders - naya order (login zaroori)
router.post('/', protect, async (req, res) => {
  try {
    const { items } = req.body; // [{ product: "id", qty: 2 }]

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'No items in order' });
    }

    const orderItems = [];
    let totalPrice = 0;

    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }
      const qty = Number(item.qty);
      if (!qty || qty < 1) {
        return res.status(400).json({ message: 'Invalid quantity' });
      }
      if (product.stock < qty) {
        return res.status(400).json({ message: `Not enough stock for ${product.name}` });
      }

      const unitPrice = product.discountPrice || product.price;

      orderItems.push({
        product: product._id,
        name: product.name,
        price: unitPrice,
        qty,
      });
      totalPrice += unitPrice * qty;

      product.stock -= qty;
      await product.save();
    }

    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      totalPrice,
    });

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/orders/my - mere orders
router.get('/my', protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;