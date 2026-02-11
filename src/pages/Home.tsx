import { Link } from 'react-router-dom';
import { ArrowRight, Truck, RefreshCw, Award, Star } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { getProductsByCategory, getTrendingProducts, getTopOffers } from '@/data/products';

const HomePage = () => {
  const trending = getTrendingProducts();
  const topOffers = getTopOffers();
  const accessories = getProductsByCategory('accessories');

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[80vh] min-h-[500px] bg-foreground overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1920&h=1080&fit=crop"
          alt="Fashion collection"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-lg animate-fade-in">
            <p className="text-background/70 text-xs tracking-[0.3em] uppercase mb-4 font-medium">Spring / Summer 2026</p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-background leading-tight mb-6">
              Redefine Your Style
            </h1>
            <p className="text-background/70 text-sm sm:text-base mb-8 leading-relaxed">
              Discover curated collections that blend timeless elegance with modern design.
            </p>
            <Link
              to="/category/women"
              className="inline-flex items-center gap-2 bg-background text-foreground px-8 py-3 text-xs font-semibold tracking-[0.2em] uppercase hover:bg-background/90 transition-colors"
            >
              Shop Now <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Seasonal Collections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl sm:text-4xl mb-3">Seasonal Collections</h2>
          <p className="text-muted-foreground text-sm">Curated for every style and every story</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: 'Men', image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&h=800&fit=crop', path: '/category/men' },
            { label: 'Women', image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600&h=800&fit=crop', path: '/category/women' },
            { label: 'Kids', image: 'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=600&h=800&fit=crop', path: '/category/kids' },
          ].map((cat) => (
            <Link key={cat.label} to={cat.path} className="group relative aspect-[3/4] overflow-hidden rounded-sm">
              <img src={cat.image} alt={cat.label} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-foreground/30 group-hover:bg-foreground/40 transition-colors" />
              <div className="absolute bottom-8 left-8">
                <h3 className="font-display text-2xl text-background mb-2">{cat.label}</h3>
                <span className="text-background/80 text-xs tracking-[0.15em] uppercase flex items-center gap-1 group-hover:gap-2 transition-all">
                  Explore <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Top Offers */}
      <section className="bg-secondary py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl mb-2">Top Offers</h2>
              <p className="text-muted-foreground text-sm">Exclusive deals on premium pieces</p>
            </div>
            <Link to="/offers" className="text-xs font-semibold tracking-[0.15em] uppercase text-foreground hover:text-accent transition-colors flex items-center gap-1">
              View All <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {topOffers.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Trending */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl sm:text-4xl mb-3">Trending Now</h2>
          <p className="text-muted-foreground text-sm">What everyone is wearing this season</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {trending.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Accessories Spotlight */}
      <section className="bg-secondary py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl mb-3">Accessories</h2>
            <p className="text-muted-foreground text-sm">Complete your look with the perfect finishing touch</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {accessories.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          {[
            { icon: Truck, title: 'Free Shipping', desc: 'On orders over $100' },
            { icon: RefreshCw, title: 'Easy Returns', desc: '30-day return policy' },
            { icon: Award, title: 'Premium Quality', desc: 'Handpicked fabrics' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                <Icon className="w-5 h-5 text-foreground" />
              </div>
              <h4 className="text-sm font-semibold tracking-wide">{title}</h4>
              <p className="text-xs text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
