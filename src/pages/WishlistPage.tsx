import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, ArrowRight, ChevronRight, Star } from 'lucide-react';
import { useWishlist } from '@/context/WishlistContext';
import { useCart } from '@/context/CartContext';

const WishlistPage = () => {
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="max-w-md mx-auto text-center">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-secondary flex items-center justify-center">
            <Heart className="w-10 h-10 text-muted-foreground" />
          </div>
          <h1 className="font-display text-3xl mb-3">Your Wishlist is Empty</h1>
          <p className="text-muted-foreground mb-8">Start saving items you love to your wishlist. They'll appear here for easy access later!</p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-foreground text-background px-8 py-4 rounded-xl text-sm font-semibold tracking-wider uppercase hover:bg-accent hover:text-accent-foreground transition-all duration-300"
          >
            Explore Collections <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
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
    <div className="bg-background min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-secondary to-background py-8 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-foreground">Wishlist</span>
          </div>
          <div className="flex items-center gap-3">
            <Heart className="w-6 h-6 text-accent fill-accent" />
            <h1 className="font-display text-3xl sm:text-4xl">My Wishlist</h1>
          </div>
          <p className="text-muted-foreground mt-1">{items.length} {items.length === 1 ? 'item' : 'items'} saved</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {items.map((product) => (
            <div key={product.id} className="group relative bg-secondary/20 rounded-2xl overflow-hidden">
              <Link to={`/product/${product.id}`}>
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] tracking-[0.15em] uppercase text-accent font-semibold">{product.brand}</p>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-accent text-accent" />
                      <span className="text-[10px] font-medium">{product.rating}</span>
                    </div>
                  </div>
                  <h3 className="text-sm font-medium line-clamp-2 group-hover:text-accent transition-colors">{product.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-base font-bold">${product.price}</span>
                    {product.originalPrice > product.price && (
                      <span className="text-xs text-muted-foreground line-through">${product.originalPrice}</span>
                    )}
                  </div>
                </div>
              </Link>
              
              <div className="p-4 pt-0 flex gap-2">
                <button
                  onClick={() => handleMoveToCart(product.id)}
                  className="flex-1 flex items-center justify-center gap-2 bg-foreground text-background py-3 rounded-xl text-[10px] font-semibold tracking-wider uppercase hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                >
                  <ShoppingBag className="w-3.5 h-3.5" /> Add to Cart
                </button>
                <button
                  onClick={() => removeFromWishlist(product.id)}
                  className="w-11 border border-border flex items-center justify-center rounded-xl hover:bg-red-50 hover:border-red-200 hover:text-red-500 transition-all"
                  aria-label="Remove from wishlist"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WishlistPage;
