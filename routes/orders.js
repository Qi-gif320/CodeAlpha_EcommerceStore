const express = require('express');
const mongoose = require('mongoose');
const Order = require('../models/Order');
const Product = require('../models/Product');
const { protect } = require('../middleware/auth');
const router = express.Router();

const FREE_SHIPPING_OVER = 100;
const SHIPPING_FEE = 8;

// POST /api/orders - naya order (login zaroori)
router.post('/', protect, async (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'No items in order' });
    }

    const a = shippingAddress || {};
    const required = ['fullName', 'phone', 'address', 'city', 'postalCode', 'country'];
    for (const field of required) {
      if (!a[field] || !String(a[field]).trim()) {
        return res.status(400).json({ message: 'Please complete the shipping address' });
      }
    }
    if (paymentMethod && paymentMethod !== 'COD') {
      return res.status(400).json({ message: 'Only Cash on Delivery is available right now' });
    }

    const products = {};
    const wanted = {};
    const orderItems = [];
    let itemsPrice = 0;

    for (const item of items) {
      const qty = Number(item.qty);
      if (!Number.isInteger(qty) || qty < 1) {
        return res.status(400).json({ message: 'Invalid quantity' });
      }
      if (!mongoose.isValidObjectId(item.product)) {
        return res.status(404).json({ message: 'A product in your bag is no longer available' });
      }

      let product = products[item.product];
      if (!product) {
        product = await Product.findById(item.product);
        if (!product) {
          return res.status(404).json({ message: 'A product in your bag is no longer available' });
        }
        products[item.product] = product;
      }

      if (product.sizes.length && !product.sizes.includes(item.size)) {
        return res.status(400).json({ message: `Please choose a valid size for ${product.name}` });
      }

      wanted[item.product] = (wanted[item.product] || 0) + qty;
      if (product.stock < wanted[item.product]) {
        return res.status(400).json({ message: `Not enough stock for ${product.name}` });
      }

      const unitPrice =
        product.discountPrice && product.discountPrice < product.price
          ? product.discountPrice
          : product.price;

      orderItems.push({
        product: product._id,
        name: product.name,
        price: unitPrice,
        qty,
        size: item.size || '',
        color: item.color || '',
        image: (product.images || [])[0] || '',
      });
      itemsPrice += unitPrice * qty;
    }

    const shippingPrice = itemsPrice >= FREE_SHIPPING_OVER ? 0 : SHIPPING_FEE;
    const totalPrice = Math.round((itemsPrice + shippingPrice) * 100) / 100;

    // Sab check pass hone ke baad hi stock kam karo
    for (const id of Object.keys(wanted)) {
      await Product.updateOne({ _id: id }, { $inc: { stock: -wanted[id] } });
    }

    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      shippingAddress: {
        fullName: String(a.fullName).trim(),
        phone: String(a.phone).trim(),
        address: String(a.address).trim(),
        city: String(a.city).trim(),
        postalCode: String(a.postalCode).trim(),
        country: String(a.country).trim(),
      },
      paymentMethod: 'COD',
      itemsPrice: Math.round(itemsPrice * 100) / 100,
      shippingPrice,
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