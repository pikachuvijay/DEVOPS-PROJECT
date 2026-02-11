import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { Product } from '@/data/products';
import { useWishlist } from '@/context/WishlistContext';

const ProductCard = ({ product }: { product: Product }) => {
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const wishlisted = isInWishlist(product.id);

  return (
    <div className="group relative">
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-secondary rounded-sm">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          {product.isNew && (
            <span className="absolute top-3 left-3 bg-foreground text-background text-[10px] font-semibold tracking-wider uppercase px-2 py-1">
              New
            </span>
          )}
          {product.discount > 0 && (
            <span className="absolute top-3 right-3 bg-accent text-accent-foreground text-[10px] font-semibold px-2 py-1">
              -{product.discount}%
            </span>
          )}
        </div>
        <div className="mt-3 space-y-1">
          <p className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground font-medium">{product.brand}</p>
          <h3 className="text-sm font-medium text-foreground leading-tight">{product.name}</h3>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold">${product.price}</span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-muted-foreground line-through">${product.originalPrice}</span>
            )}
          </div>
        </div>
      </Link>
      <button
        onClick={(e) => {
          e.preventDefault();
          wishlisted ? removeFromWishlist(product.id) : addToWishlist(product);
        }}
        className="absolute top-3 right-3 z-10 p-1.5 bg-background/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
        aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        style={{ top: product.discount > 0 ? '2.5rem' : '0.75rem' }}
      >
        <Heart className={`w-4 h-4 ${wishlisted ? 'fill-accent text-accent' : 'text-foreground'}`} />
      </button>
    </div>
  );
};

export default ProductCard;
