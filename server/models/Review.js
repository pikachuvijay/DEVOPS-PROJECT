import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  product: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Product', 
    required: true 
  },
  rating: { 
    type: Number, 
    required: true, 
    min: 1, 
    max: 5 
  },
  title: { type: String, maxlength: 100 },
  comment: { type: String, required: true, maxlength: 1000 },
  images: [{ type: String }],
  isVerifiedPurchase: { type: Boolean, default: false },
  helpful: { type: Number, default: 0 },
  isApproved: { type: Boolean, default: true }
}, { 
  timestamps: true,
  toJSON: { virtuals: true }
});

// Ensure one review per user per product
reviewSchema.index({ user: 1, product: 1 }, { unique: true });

// Update product rating after review save
reviewSchema.post('save', async function() {
  await this.constructor.calculateAverageRating(this.product);
});

reviewSchema.post('remove', async function() {
  await this.constructor.calculateAverageRating(this.product);
});

// Static method to calculate average rating
reviewSchema.statics.calculateAverageRating = async function(productId) {
  const Product = mongoose.model('Product');
  
  const stats = await this.aggregate([
    { $match: { product: productId, isApproved: true } },
    { $group: {
      _id: '$product',
      avgRating: { $avg: '$rating' },
      count: { $sum: 1 }
    }}
  ]);

  if (stats.length > 0) {
    await Product.findByIdAndUpdate(productId, {
      rating: Math.round(stats[0].avgRating * 10) / 10,
      reviewCount: stats[0].count
    });
  } else {
    await Product.findByIdAndUpdate(productId, {
      rating: 0,
      reviewCount: 0
    });
  }
};

const Review = mongoose.model('Review', reviewSchema);

export default Review;
