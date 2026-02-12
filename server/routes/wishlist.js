import express from 'express';
import Wishlist from '../models/Wishlist.js';
import Product from '../models/Product.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// @route   GET /api/wishlist
// @desc    Get user's wishlist
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    let wishlist = await Wishlist.findOne({ user: req.user._id })
      .populate('products', 'name price images originalPrice productId rating reviewCount brand category');

    if (!wishlist) {
      wishlist = await Wishlist.create({ user: req.user._id, products: [] });
    }

    res.json(wishlist);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/wishlist/add
// @desc    Add product to wishlist
// @access  Private
router.post('/add', protect, async (req, res) => {
  try {
    const { productId } = req.body;

    // Find product
    const product = await Product.findOne({
      $or: [{ _id: productId }, { productId: productId }]
    });

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    let wishlist = await Wishlist.findOne({ user: req.user._id });

    if (!wishlist) {
      wishlist = new Wishlist({ user: req.user._id, products: [] });
    }

    await wishlist.addProduct(product._id);

    await wishlist.populate('products', 'name price images originalPrice productId rating reviewCount brand category');
    res.json(wishlist);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   DELETE /api/wishlist/remove
// @desc    Remove product from wishlist
// @access  Private
router.delete('/remove', protect, async (req, res) => {
  try {
    const { productId } = req.body;

    const wishlist = await Wishlist.findOne({ user: req.user._id });

    if (!wishlist) {
      return res.status(404).json({ message: 'Wishlist not found' });
    }

    // Find the product first
    const product = await Product.findOne({
      $or: [{ _id: productId }, { productId: productId }]
    });

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    await wishlist.removeProduct(product._id);

    await wishlist.populate('products', 'name price images originalPrice productId rating reviewCount brand category');
    res.json(wishlist);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   GET /api/wishlist/check/:productId
// @desc    Check if product is in wishlist
// @access  Private
router.get('/check/:productId', protect, async (req, res) => {
  try {
    const wishlist = await Wishlist.findOne({ user: req.user._id });

    if (!wishlist) {
      return res.json({ inWishlist: false });
    }

    // Find the product first
    const product = await Product.findOne({
      $or: [{ _id: req.params.productId }, { productId: req.params.productId }]
    });

    if (!product) {
      return res.json({ inWishlist: false });
    }

    const inWishlist = wishlist.hasProduct(product._id);
    res.json({ inWishlist });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   DELETE /api/wishlist/clear
// @desc    Clear entire wishlist
// @access  Private
router.delete('/clear', protect, async (req, res) => {
  try {
    const wishlist = await Wishlist.findOne({ user: req.user._id });

    if (!wishlist) {
      return res.status(404).json({ message: 'Wishlist not found' });
    }

    wishlist.products = [];
    await wishlist.save();

    res.json({ message: 'Wishlist cleared', wishlist });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/wishlist/sync
// @desc    Sync local wishlist with server wishlist
// @access  Private
router.post('/sync', protect, async (req, res) => {
  try {
    const { productIds } = req.body;

    let wishlist = await Wishlist.findOne({ user: req.user._id });

    if (!wishlist) {
      wishlist = new Wishlist({ user: req.user._id, products: [] });
    }

    for (const productId of productIds) {
      const product = await Product.findOne({
        $or: [{ _id: productId }, { productId: productId }]
      });

      if (product) {
        await wishlist.addProduct(product._id);
      }
    }

    await wishlist.populate('products', 'name price images originalPrice productId rating reviewCount brand category');
    res.json(wishlist);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
