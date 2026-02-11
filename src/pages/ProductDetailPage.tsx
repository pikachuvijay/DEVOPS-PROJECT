import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Heart, Minus, Plus, Star, ArrowLeft } from 'lucide-react';
import { getProductById } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = getProductById(id!);
  const { addToCart } = useCart();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'reviews'>('details');

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="text-muted-foreground">Product not found.</p>
      </div>
    );
  }

  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) return;
    for (let i = 0; i < quantity; i++) {
      addToCart(product, selectedSize, selectedColor);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground mb-6 transition-colors">
        <ArrowLeft className="w-3 h-3" /> Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
        {/* Images */}
        <div className="space-y-4">
          <div className="aspect-[3/4] bg-secondary rounded-sm overflow-hidden">
            <img
              src={product.images[selectedImage]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex gap-3">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedImage(i)}
                className={`w-16 h-20 rounded-sm overflow-hidden border-2 transition-colors ${
                  selectedImage === i ? 'border-foreground' : 'border-transparent'
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground font-medium mb-2">{product.brand}</p>
          <h1 className="font-display text-2xl sm:text-3xl mb-3">{product.name}</h1>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-accent text-accent" />
              <span className="text-sm font-medium">{product.rating}</span>
            </div>
            <span className="text-xs text-muted-foreground">({product.reviewCount} reviews)</span>
          </div>

          <div className="flex items-baseline gap-3 mb-8">
            <span className="text-2xl font-semibold">${product.price}</span>
            {product.originalPrice > product.price && (
              <>
                <span className="text-lg text-muted-foreground line-through">${product.originalPrice}</span>
                <span className="text-sm text-accent font-semibold">-{product.discount}%</span>
              </>
            )}
          </div>

          {/* Color */}
          <div className="mb-6">
            <p className="text-xs font-semibold tracking-[0.15em] uppercase mb-3">
              Color {selectedColor && <span className="font-normal text-muted-foreground">— {selectedColor}</span>}
            </p>
            <div className="flex gap-2">
              {product.colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color.name)}
                  className={`w-8 h-8 rounded-full border-2 transition-colors ${
                    selectedColor === color.name ? 'border-foreground' : 'border-border'
                  }`}
                  style={{ backgroundColor: color.hex }}
                  aria-label={color.name}
                />
              ))}
            </div>
          </div>

          {/* Size */}
          <div className="mb-8">
            <p className="text-xs font-semibold tracking-[0.15em] uppercase mb-3">Size</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-[3rem] px-3 py-2 text-xs font-medium border transition-colors ${
                    selectedSize === size
                      ? 'bg-foreground text-background border-foreground'
                      : 'border-border hover:border-foreground'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-4 mb-8">
            <p className="text-xs font-semibold tracking-[0.15em] uppercase">Qty</p>
            <div className="flex items-center border border-border">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-3 py-2 hover:bg-secondary transition-colors">
                <Minus className="w-3 h-3" />
              </button>
              <span className="px-4 py-2 text-sm font-medium min-w-[3rem] text-center">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="px-3 py-2 hover:bg-secondary transition-colors">
                <Plus className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 mb-10">
            <button
              onClick={handleAddToCart}
              disabled={!selectedSize || !selectedColor}
              className="flex-1 bg-foreground text-background py-3 text-xs font-semibold tracking-[0.2em] uppercase hover:bg-foreground/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Add to Cart
            </button>
            <button
              onClick={() => wishlisted ? removeFromWishlist(product.id) : addToWishlist(product)}
              className="w-12 border border-border flex items-center justify-center hover:bg-secondary transition-colors"
              aria-label="Toggle wishlist"
            >
              <Heart className={`w-4 h-4 ${wishlisted ? 'fill-accent text-accent' : ''}`} />
            </button>
          </div>

          {/* Tabs */}
          <div className="border-t border-border pt-6">
            <div className="flex gap-6 mb-4">
              {(['details', 'reviews'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`text-xs font-semibold tracking-[0.15em] uppercase pb-2 border-b-2 transition-colors ${
                    activeTab === tab ? 'border-foreground text-foreground' : 'border-transparent text-muted-foreground'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            {activeTab === 'details' ? (
              <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>
            ) : (
              <div className="space-y-4">
                {[
                  { name: 'Alex M.', rating: 5, comment: 'Exceptional quality. Fits perfectly.' },
                  { name: 'Sarah K.', rating: 4, comment: 'Beautiful piece, runs slightly large.' },
                ].map((review) => (
                  <div key={review.name} className="border-b border-border pb-4">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="flex">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={`w-3 h-3 ${i < review.rating ? 'fill-accent text-accent' : 'text-border'}`} />
                        ))}
                      </div>
                      <span className="text-xs font-medium">{review.name}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{review.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
