import express from 'express';
import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import { protect, optionalAuth } from '../middleware/auth.js';

const router = express.Router();

// @route   GET /api/cart
// @desc    Get user's cart
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id })
      .populate('items.product', 'name price images originalPrice productId');

    if (!cart) {
      cart = await Cart.create({ user: req.user._id, items: [] });
    }

    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/cart/add
// @desc    Add item to cart
// @access  Private
router.post('/add', protect, async (req, res) => {
  try {
    const { productId, quantity = 1, color, size } = req.body;

    // Find product by productId or _id
    const product = await Product.findOne({
      $or: [{ _id: productId }, { productId: productId }]
    });

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Check stock
    if (product.stock < quantity) {
      return res.status(400).json({ message: 'Insufficient stock' });
    }

    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      cart = new Cart({ user: req.user._id, items: [] });
    }

    await cart.addItem(product._id, quantity, color, size);

    // Populate and return
    await cart.populate('items.product', 'name price images originalPrice productId');
    res.json(cart);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   PUT /api/cart/update
// @desc    Update cart item quantity
// @access  Private
router.put('/update', protect, async (req, res) => {
  try {
    const { productId, quantity, color, size } = req.body;

    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    // Find the product first
    const product = await Product.findOne({
      $or: [{ _id: productId }, { productId: productId }]
    });

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    await cart.updateItemQuantity(product._id, quantity, color, size);

    await cart.populate('items.product', 'name price images originalPrice productId');
    res.json(cart);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   DELETE /api/cart/remove
// @desc    Remove item from cart
// @access  Private
router.delete('/remove', protect, async (req, res) => {
  try {
    const { productId, color, size } = req.body;

    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    // Find the product first
    const product = await Product.findOne({
      $or: [{ _id: productId }, { productId: productId }]
    });

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    await cart.removeItem(product._id, color, size);

    await cart.populate('items.product', 'name price images originalPrice productId');
    res.json(cart);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   DELETE /api/cart/clear
// @desc    Clear entire cart
// @access  Private
router.delete('/clear', protect, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    await cart.clearCart();
    res.json({ message: 'Cart cleared', cart });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/cart/sync
// @desc    Sync local cart with server cart (for when user logs in)
// @access  Private
router.post('/sync', protect, async (req, res) => {
  try {
    const { items } = req.body; // Array of { productId, quantity, color, size }

    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      cart = new Cart({ user: req.user._id, items: [] });
    }

    // Add each item from local storage
    for (const item of items) {
      const product = await Product.findOne({
        $or: [{ _id: item.productId }, { productId: item.productId }]
      });

      if (product && product.stock >= item.quantity) {
        await cart.addItem(product._id, item.quantity, item.color, item.size);
      }
    }

    await cart.populate('items.product', 'name price images originalPrice productId');
    res.json(cart);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
