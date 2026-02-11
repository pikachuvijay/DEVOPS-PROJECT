import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, X, ArrowRight } from 'lucide-react';
import { useWishlist } from '@/context/WishlistContext';
import { useCart } from '@/context/CartContext';

const WishlistPage = () => {
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <Heart className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
        <h1 className="font-display text-2xl mb-2">Your Wishlist is Empty</h1>
        <p className="text-sm text-muted-foreground mb-6">Save items you love to your wishlist.</p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-foreground text-background px-8 py-3 text-xs font-semibold tracking-[0.2em] uppercase hover:bg-foreground/90 transition-colors"
        >
          Start Shopping <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    );
  }

  const handleMoveToCart = (productId: string) => {
    const product = items.find((i) => i.id === productId);
    if (product) {
      addToCart(product, product.sizes[0], product.colors[0].name);
      removeFromWishlist(productId);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="font-display text-3xl mb-8">Wishlist ({items.length})</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {items.map((product) => (
          <div key={product.id} className="group relative">
            <Link to={`/product/${product.id}`}>
              <div className="aspect-[3/4] bg-secondary rounded-sm overflow-hidden">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="mt-3 space-y-1">
                <p className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground font-medium">{product.brand}</p>
                <h3 className="text-sm font-medium">{product.name}</h3>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold">${product.price}</span>
                  {product.originalPrice > product.price && (
                    <span className="text-xs text-muted-foreground line-through">${product.originalPrice}</span>
                  )}
                </div>
              </div>
            </Link>
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => handleMoveToCart(product.id)}
                className="flex-1 flex items-center justify-center gap-1 bg-foreground text-background py-2 text-[10px] font-semibold tracking-wider uppercase hover:bg-foreground/90 transition-colors"
              >
                <ShoppingBag className="w-3 h-3" /> Move to Cart
              </button>
              <button
                onClick={() => removeFromWishlist(product.id)}
                className="w-9 border border-border flex items-center justify-center hover:bg-secondary transition-colors"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WishlistPage;
