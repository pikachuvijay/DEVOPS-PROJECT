import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Eye, Star, Check } from 'lucide-react';
import { Product } from '@/data/products';
import { useWishlist } from '@/context/WishlistContext';
import { useCart } from '@/context/CartContext';
import { toast } from 'sonner';

const ProductCard = ({ product }: { product: Product }) => {
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const wishlisted = isInWishlist(product.id);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);
  const [isAdding, setIsAdding] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Add with first size and color as defaults
    addToCart(product, product.sizes[0], product.colors[0].name);
    
    // Show feedback
    setIsAdding(true);
    toast.success('Added to cart', {
      description: `${product.name} - ${product.sizes[0]}, ${product.colors[0].name}`,
      duration: 2000,
    });
    
    setTimeout(() => setIsAdding(false), 1500);
  };

  return (
    <div className="group relative">
      <Link to={`/product/${product.id}`} className="block">
        <div 
          className="relative aspect-[3/4] overflow-hidden bg-secondary rounded-xl"
          onMouseEnter={() => product.images.length > 1 && setCurrentImage(1)}
          onMouseLeave={() => setCurrentImage(0)}
        >
          {/* Loading skeleton */}
          {!imageLoaded && (
            <div className="absolute inset-0 bg-secondary animate-pulse" />
          )}
          
          {/* Main image */}
          <img
            src={product.images[currentImage] || product.images[0]}
            alt={product.name}
            className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-105 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            loading="lazy"
            onLoad={() => setImageLoaded(true)}
          />
          
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.isNew && (
              <span className="bg-foreground text-background text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full">
                New
              </span>
            )}
            {product.isTrending && (
              <span className="bg-accent text-accent-foreground text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full">
                Hot
              </span>
            )}
          </div>

          {/* Discount badge */}
          {product.discount > 0 && (
            <span className="absolute top-3 right-3 bg-red-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
              -{product.discount}%
            </span>
          )}

          {/* Quick actions */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            <button
              onClick={handleQuickAdd}
              disabled={isAdding}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-[10px] font-semibold tracking-wider uppercase rounded-lg shadow-lg transition-all duration-300 ${
                isAdding 
                  ? 'bg-green-500 text-white scale-95' 
                  : 'bg-background text-foreground hover:bg-accent hover:text-accent-foreground'
              }`}
            >
              {isAdding ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  Added!
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5" />
                  Quick Add
                </>
              )}
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
              className="w-10 h-10 flex items-center justify-center bg-background text-foreground rounded-lg hover:bg-secondary transition-colors shadow-lg"
              aria-label="Quick view"
            >
              <Eye className="w-4 h-4" />
            </button>
          </div>

          {/* Image dots indicator */}
          {product.images.length > 1 && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 opacity-0 group-hover:opacity-100 group-hover:bottom-16 transition-all duration-300">
              {product.images.slice(0, 3).map((_, i) => (
                <span
                  key={i}
                  className={`w-1.5 h-1.5 rounded-full transition-colors ${
                    i === currentImage ? 'bg-background' : 'bg-background/50'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Product info */}
        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground font-medium">
              {product.brand}
            </p>
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 fill-accent text-accent" />
              <span className="text-[10px] font-medium">{product.rating}</span>
            </div>
          </div>
          <h3 className="text-sm font-medium text-foreground leading-tight line-clamp-2 group-hover:text-accent transition-colors">
            {product.name}
          </h3>
          <div className="flex items-center gap-2">
            <span className="text-base font-semibold">${product.price}</span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-muted-foreground line-through">${product.originalPrice}</span>
            )}
          </div>
          
          {/* Color swatches preview */}
          <div className="flex items-center gap-1.5 pt-1">
            {product.colors.slice(0, 4).map((color) => (
              <span
                key={color.name}
                className="w-4 h-4 rounded-full border border-border shadow-sm"
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
            {product.colors.length > 4 && (
              <span className="text-[10px] text-muted-foreground">+{product.colors.length - 4}</span>
            )}
          </div>
        </div>
      </Link>

      {/* Wishlist button */}
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          if (wishlisted) {
            removeFromWishlist(product.id);
            toast.info('Removed from wishlist');
          } else {
            addToWishlist(product);
            toast.success('Added to wishlist', { description: product.name });
          }
        }}
        className={`absolute z-20 p-2.5 rounded-full transition-all duration-300 hover:scale-110 ${
          wishlisted 
            ? 'bg-red-500 text-white shadow-lg' 
            : 'bg-background/90 backdrop-blur-sm text-foreground opacity-0 group-hover:opacity-100 shadow-md hover:bg-background'
        }`}
        style={{ 
          top: product.isNew || product.isTrending ? '3rem' : '0.75rem',
          right: '0.75rem'
        }}
        aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
      >
        <Heart className={`w-4 h-4 transition-transform ${wishlisted ? 'fill-current scale-110' : ''}`} />
      </button>
    </div>
  );
};

export default ProductCard;
