import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Heart, Minus, Plus, Star, ArrowLeft, ShoppingBag, Truck, RefreshCw, Shield, Check, ChevronRight } from 'lucide-react';
import { getProductById, getTrendingProducts } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import ProductCard from '@/components/ProductCard';
import { toast } from 'sonner';

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = getProductById(id!);
  const { addToCart } = useCart();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const relatedProducts = getTrendingProducts().filter(p => p.id !== id).slice(0, 4);

  const [selectedImage, setSelectedImage] = useState(0);
  // Auto-select first size and color for better UX
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] || '');
  const [selectedColor, setSelectedColor] = useState(product?.colors[0]?.name || '');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'reviews'>('details');
  const [addedToCart, setAddedToCart] = useState(false);

  // When navigating between product detail pages (same component, different id),
  // reset local UI state and scroll to top for a fresh view.
  useEffect(() => {
    setSelectedImage(0);
    setSelectedSize(product?.sizes[0] || '');
    setSelectedColor(product?.colors[0]?.name || '');
    setQuantity(1);
    setActiveTab('details');
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [id]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-secondary flex items-center justify-center">
          <ShoppingBag className="w-8 h-8 text-muted-foreground" />
        </div>
        <h1 className="font-display text-2xl mb-3">Product Not Found</h1>
        <p className="text-muted-foreground mb-6">The product you're looking for doesn't exist or has been removed.</p>
        <Link to="/" className="inline-flex items-center gap-2 bg-foreground text-background px-6 py-3 rounded-lg text-sm font-medium hover:bg-foreground/90 transition-colors">
          Continue Shopping
        </Link>
      </div>
    );
  }

  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      toast.error('Please select size and color');
      return;
    }
    for (let i = 0; i < quantity; i++) {
      addToCart(product, selectedSize, selectedColor);
    }
    setAddedToCart(true);
    toast.success('Added to cart!', {
      description: `${product.name} - ${selectedSize}, ${selectedColor} × ${quantity}`,
    });
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="bg-background">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to={`/category/${product.category}`} className="hover:text-foreground transition-colors capitalize">{product.category}</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-foreground truncate max-w-[150px]">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Images */}
          <div className="space-y-4">
            <div className="aspect-[3/4] bg-secondary rounded-2xl overflow-hidden relative group">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {product.isNew && (
                <span className="absolute top-4 left-4 bg-foreground text-background text-[10px] font-semibold tracking-wider uppercase px-3 py-1.5 rounded-full">
                  New Arrival
                </span>
              )}
              {product.discount > 0 && (
                <span className="absolute top-4 right-4 bg-red-500 text-white text-[10px] font-bold px-3 py-1.5 rounded-full">
                  Save {product.discount}%
                </span>
              )}
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-20 h-24 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                    selectedImage === i ? 'border-accent ring-2 ring-accent/20' : 'border-transparent hover:border-border'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="lg:py-4">
            <p className="text-xs tracking-[0.2em] uppercase text-accent font-semibold mb-2">{product.brand}</p>
            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl mb-4">{product.name}</h1>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1.5 bg-secondary px-3 py-1.5 rounded-full">
                <Star className="w-4 h-4 fill-accent text-accent" />
                <span className="text-sm font-semibold">{product.rating}</span>
                <span className="text-xs text-muted-foreground">({product.reviewCount} reviews)</span>
              </div>
              {product.isTrending && (
                <span className="text-xs font-medium text-accent bg-accent/10 px-3 py-1.5 rounded-full">Trending</span>
              )}
            </div>

            <div className="flex items-baseline gap-3 mb-8 pb-6 border-b border-border">
              <span className="text-3xl font-bold">${product.price}</span>
              {product.originalPrice > product.price && (
                <>
                  <span className="text-xl text-muted-foreground line-through">${product.originalPrice}</span>
                  <span className="text-sm font-semibold text-green-600 bg-green-50 px-2 py-1 rounded">
                    Save ${(product.originalPrice - product.price).toFixed(0)}
                  </span>
                </>
              )}
            </div>

            {/* Color */}
            <div className="mb-6">
              <p className="text-sm font-semibold mb-3">
                Color: {selectedColor && <span className="font-normal text-muted-foreground">{selectedColor}</span>}
              </p>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={`w-10 h-10 rounded-full border-2 transition-all relative ${
                      selectedColor === color.name 
                        ? 'border-foreground ring-2 ring-offset-2 ring-foreground/20' 
                        : 'border-border hover:border-muted-foreground'
                    }`}
                    style={{ backgroundColor: color.hex }}
                    aria-label={color.name}
                    title={color.name}
                  >
                    {selectedColor === color.name && (
                      <Check className={`absolute inset-0 m-auto w-4 h-4 ${color.hex === '#FFFFFF' || color.hex === '#F7E7CE' ? 'text-foreground' : 'text-white'}`} />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-semibold">Size</p>
                <button className="text-xs text-accent hover:underline">Size Guide</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[3.5rem] px-4 py-3 text-sm font-medium rounded-lg border transition-all ${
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
            <div className="flex items-center gap-6 mb-8">
              <p className="text-sm font-semibold">Quantity</p>
              <div className="flex items-center border border-border rounded-lg">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))} 
                  className="px-4 py-3 hover:bg-secondary transition-colors rounded-l-lg"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-6 py-3 text-sm font-semibold min-w-[4rem] text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)} 
                  className="px-4 py-3 hover:bg-secondary transition-colors rounded-r-lg"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mb-8">
              <button
                onClick={handleAddToCart}
                disabled={!selectedSize || !selectedColor}
                className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-semibold tracking-wider uppercase rounded-xl transition-all duration-300 ${
                  addedToCart
                    ? 'bg-green-500 text-white'
                    : 'bg-foreground text-background hover:bg-accent hover:text-accent-foreground disabled:opacity-40 disabled:cursor-not-allowed'
                }`}
              >
                {addedToCart ? (
                  <>
                    <Check className="w-5 h-5" /> Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" /> Add to Cart
                  </>
                )}
              </button>
              <button
                onClick={() => wishlisted ? removeFromWishlist(product.id) : addToWishlist(product)}
                className={`w-14 border rounded-xl flex items-center justify-center transition-all ${
                  wishlisted 
                    ? 'bg-accent border-accent text-accent-foreground' 
                    : 'border-border hover:bg-secondary'
                }`}
                aria-label="Toggle wishlist"
              >
                <Heart className={`w-5 h-5 ${wishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-4 p-4 bg-secondary rounded-xl mb-8">
              {[
                { icon: Truck, text: 'Free Shipping' },
                { icon: RefreshCw, text: '30-Day Returns' },
                { icon: Shield, text: 'Secure Checkout' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex flex-col items-center gap-2 text-center">
                  <Icon className="w-5 h-5 text-accent" />
                  <span className="text-[10px] font-medium text-muted-foreground">{text}</span>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div className="border-t border-border pt-8">
              <div className="flex gap-8 mb-6">
                {(['details', 'reviews'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`text-sm font-semibold uppercase tracking-wider pb-2 border-b-2 transition-colors ${
                      activeTab === tab 
                        ? 'border-accent text-foreground' 
                        : 'border-transparent text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {tab === 'reviews' ? `Reviews (${product.reviewCount})` : tab}
                  </button>
                ))}
              </div>
              {activeTab === 'details' ? (
                <div className="prose prose-sm max-w-none">
                  <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                  <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                    <div className="flex justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">Category</span>
                      <span className="font-medium capitalize">{product.category}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">Subcategory</span>
                      <span className="font-medium">{product.subcategory}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {[
                    { name: 'Alex M.', rating: 5, comment: 'Exceptional quality. Fits perfectly and looks even better in person!', date: '2 weeks ago' },
                    { name: 'Sarah K.', rating: 4, comment: 'Beautiful piece, runs slightly large. Recommend sizing down.', date: '1 month ago' },
                    { name: 'James L.', rating: 5, comment: 'Worth every penny. The craftsmanship is outstanding.', date: '1 month ago' },
                  ].map((review) => (
                    <div key={review.name} className="border border-border rounded-xl p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-sm font-semibold">
                            {review.name.charAt(0)}
                          </div>
                          <div>
                            <p className="text-sm font-medium">{review.name}</p>
                            <div className="flex">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star key={i} className={`w-3 h-3 ${i < review.rating ? 'fill-accent text-accent' : 'text-border'}`} />
                              ))}
                            </div>
                          </div>
                        </div>
                        <span className="text-xs text-muted-foreground">{review.date}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{review.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-20 pt-12 border-t border-border">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl">You May Also Like</h2>
              <p className="text-muted-foreground text-sm mt-1">Handpicked items based on your taste</p>
            </div>
            <Link to={`/category/${product.category}`} className="text-xs font-semibold tracking-wider uppercase text-accent hover:text-foreground transition-colors flex items-center gap-1">
              View More <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ProductDetailPage;
