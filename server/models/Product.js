import mongoose from 'mongoose';

const colorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  hex: { type: String, required: true }
}, { _id: false });

const productSchema = new mongoose.Schema({
  productId: { type: String, unique: true, required: true },
  name: { type: String, required: true, index: true },
  brand: { type: String, required: true, index: true },
  price: { type: Number, required: true },
  originalPrice: { type: Number, required: true },
  discount: { type: Number, default: 0 },
  category: { 
    type: String, 
    required: true, 
    enum: ['men', 'women', 'kids', 'accessories'],
    index: true 
  },
  subcategory: { type: String, required: true },
  sizes: [{ type: String }],
  colors: [colorSchema],
  images: [{ type: String }],
  rating: { type: Number, default: 0, min: 0, max: 5 },
  reviewCount: { type: Number, default: 0 },
  description: { type: String, required: true },
  isNew: { type: Boolean, default: false },
  isTrending: { type: Boolean, default: false },
  isFeatured: { type: Boolean, default: false },
  stock: { type: Number, default: 100 },
  tags: [{ type: String }],
}, { 
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for discount percentage
productSchema.virtual('savings').get(function() {
  return this.originalPrice - this.price;
});

// Text search index
productSchema.index({ name: 'text', brand: 'text', description: 'text' });

const Product = mongoose.model('Product', productSchema);

export default Product;
