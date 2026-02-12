import mongoose from 'mongoose';

const cartItemSchema = new mongoose.Schema({
  product: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Product', 
    required: true 
  },
  quantity: { 
    type: Number, 
    required: true, 
    min: 1, 
    default: 1 
  },
  selectedSize: { type: String, required: true },
  selectedColor: { type: String, required: true },
  price: { type: Number, required: true }
}, { timestamps: true });

const cartSchema = new mongoose.Schema({
  user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true,
    unique: true
  },
  items: [cartItemSchema],
  couponCode: { type: String },
  discount: { type: Number, default: 0 }
}, { 
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for total items count
cartSchema.virtual('totalItems').get(function() {
  return this.items.reduce((sum, item) => sum + item.quantity, 0);
});

// Virtual for subtotal
cartSchema.virtual('subtotal').get(function() {
  return this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
});

// Virtual for total with discount
cartSchema.virtual('total').get(function() {
  const subtotal = this.subtotal;
  return subtotal - (subtotal * this.discount / 100);
});

// Method to add item
cartSchema.methods.addItem = async function(productId, quantity, size, color, price) {
  const existingIndex = this.items.findIndex(
    item => item.product.toString() === productId && 
            item.selectedSize === size && 
            item.selectedColor === color
  );

  if (existingIndex > -1) {
    this.items[existingIndex].quantity += quantity;
  } else {
    this.items.push({
      product: productId,
      quantity,
      selectedSize: size,
      selectedColor: color,
      price
    });
  }

  return this.save();
};

// Method to remove item
cartSchema.methods.removeItem = function(productId, size, color) {
  this.items = this.items.filter(
    item => !(item.product.toString() === productId && 
              item.selectedSize === size && 
              item.selectedColor === color)
  );
  return this.save();
};

// Method to update quantity
cartSchema.methods.updateItemQuantity = function(productId, size, color, quantity) {
  const item = this.items.find(
    item => item.product.toString() === productId && 
            item.selectedSize === size && 
            item.selectedColor === color
  );

  if (item) {
    if (quantity <= 0) {
      return this.removeItem(productId, size, color);
    }
    item.quantity = quantity;
  }

  return this.save();
};

// Method to clear cart
cartSchema.methods.clearCart = function() {
  this.items = [];
  this.couponCode = undefined;
  this.discount = 0;
  return this.save();
};

const Cart = mongoose.model('Cart', cartSchema);

export default Cart;
