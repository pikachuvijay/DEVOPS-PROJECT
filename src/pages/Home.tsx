import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, RefreshCw, Award, Star, ChevronLeft, ChevronRight, Quote, Sparkles, ShieldCheck, Clock } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { getProductsByCategory, getTrendingProducts, getTopOffers } from '@/data/products';

// Hero slides data
const heroSlides = [
  {
    image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1920&h=1080&fit=crop',
    subtitle: 'Spring / Summer 2026',
    title: 'Redefine Your Style',
    description: 'Discover curated collections that blend timeless elegance with modern design.',
    cta: 'Shop Now',
    link: '/category/women',
  },
  {
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1920&h=1080&fit=crop',
    subtitle: 'New Collection',
    title: 'Elegance Meets Comfort',
    description: 'Premium fabrics crafted for those who appreciate the finer things in life.',
    cta: 'Explore Collection',
    link: '/category/men',
  },
  {
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1920&h=1080&fit=crop',
    subtitle: 'Limited Edition',
    title: 'Exclusive Designs',
    description: 'Stand out with our exclusive pieces designed for the fashion-forward.',
    cta: 'Discover More',
    link: '/offers',
  },
];

// Brand logos
const brands = ['MAISON NOIR', 'ELARA', 'ATELIER BLANC', 'LUXE KNIT', 'URBAN EDGE', 'PETIT MONDE'];

// Testimonials
const testimonials = [
  { name: 'Sarah M.', role: 'Fashion Blogger', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', quote: 'VELURE has completely transformed my wardrobe. The quality is unmatched!' },
  { name: 'Alex J.', role: 'Style Enthusiast', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', quote: 'Finally found a brand that understands modern elegance. Highly recommend!' },
  { name: 'Emily R.', role: 'Creative Director', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', quote: 'Exceptional craftsmanship and attention to detail. My go-to for premium fashion.' },
];

const HomePage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const trending = getTrendingProducts();
  const topOffers = getTopOffers();
  const accessories = getProductsByCategory('accessories');

  // Auto-slideshow logic
  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    setProgress(0);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
    setProgress(0);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setProgress(0);
  };

  useEffect(() => {
    if (!isAutoPlaying) return;

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          nextSlide();
          return 0;
        }
        return prev + 2;
      });
    }, 100);

    return () => clearInterval(progressInterval);
  }, [isAutoPlaying, nextSlide]);

  return (
    <div className="overflow-hidden">
      {/* Hero with Auto-Slideshow */}
      <section
        className="relative h-[90vh] min-h-[600px] bg-foreground overflow-hidden isolate"
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
      >
        {/* Slides */}
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-700 ease-out ${
              index === currentSlide 
                ? 'opacity-100 z-10 scale-100' 
                : 'opacity-0 z-0 scale-105'
            }`}
            style={{ willChange: 'opacity, transform' }}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className={`absolute inset-0 w-full h-full object-cover ${
                index === currentSlide ? 'animate-ken-burns' : ''
              }`}
              style={{ willChange: 'transform' }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/40 to-transparent" />
          </div>
        ))}

        {/* Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-xl">
            {heroSlides.map((slide, index) => (
              <div
                key={index}
                className={`transition-all duration-500 ease-out ${
                  index === currentSlide
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-4 absolute pointer-events-none'
                }`}
                style={{ willChange: 'opacity, transform' }}
              >
                <p className="text-background/70 text-xs tracking-[0.3em] uppercase mb-4 font-medium">
                  {slide.subtitle}
                </p>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-background leading-tight mb-6">
                  {slide.title}
                </h1>
                <p className="text-background/70 text-sm sm:text-base mb-8 leading-relaxed max-w-md">
                  {slide.description}
                </p>
                <Link
                  to={slide.link}
                  className="group inline-flex items-center gap-3 bg-background text-foreground px-8 py-4 text-xs font-semibold tracking-[0.2em] uppercase hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                >
                  {slide.cta}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 flex items-center justify-center bg-background/10 backdrop-blur-sm border border-background/20 text-background hover:bg-background/20 transition-all rounded-full"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 flex items-center justify-center bg-background/10 backdrop-blur-sm border border-background/20 text-background hover:bg-background/20 transition-all rounded-full"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Progress Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className="relative w-12 h-1 bg-background/30 rounded-full overflow-hidden"
              aria-label={`Go to slide ${index + 1}`}
            >
              <div
                className={`absolute h-full bg-background transition-all duration-100 rounded-full ${
                  index === currentSlide ? 'left-0' : index < currentSlide ? 'w-full' : 'w-0'
                }`}
                style={{ width: index === currentSlide ? `${progress}%` : index < currentSlide ? '100%' : '0%' }}
              />
            </button>
          ))}
        </div>

        {/* Slide Counter */}
        <div className="absolute bottom-8 right-8 z-30 text-background/80 text-sm font-medium tracking-wider">
          <span className="text-background text-2xl font-display">{String(currentSlide + 1).padStart(2, '0')}</span>
          <span className="mx-2">/</span>
          <span>{String(heroSlides.length).padStart(2, '0')}</span>
        </div>
      </section>

      {/* Brand Marquee */}
      <section className="relative z-20 py-8 border-y border-border bg-secondary/50 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...brands, ...brands, ...brands].map((brand, i) => (
            <span key={i} className="mx-12 text-sm font-medium tracking-[0.2em] text-muted-foreground/60 uppercase">
              {brand}
            </span>
          ))}
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Truck, title: 'Free Shipping', desc: 'On orders over $100', color: 'bg-blue-50 text-blue-600' },
            { icon: RefreshCw, title: 'Easy Returns', desc: '30-day return policy', color: 'bg-green-50 text-green-600' },
            { icon: ShieldCheck, title: 'Secure Payment', desc: '100% secure checkout', color: 'bg-purple-50 text-purple-600' },
            { icon: Clock, title: '24/7 Support', desc: 'Dedicated support team', color: 'bg-amber-50 text-amber-600' },
          ].map(({ icon: Icon, title, desc, color }) => (
            <div key={title} className="group flex items-start gap-4 p-5 rounded-xl hover:bg-secondary/80 transition-all duration-300 hover-lift">
              <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold mb-1">{title}</h4>
                <p className="text-xs text-muted-foreground">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Seasonal Collections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-accent mb-4">
            <Sparkles className="w-4 h-4" /> Collections
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl mb-4">Seasonal Collections</h2>
          <p className="text-muted-foreground text-sm max-w-md mx-auto">Curated for every style and every story. Discover pieces that speak to you.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 stagger-children">
          {[
            { label: 'Men', tagline: 'Refined Masculinity', image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&h=800&fit=crop', path: '/category/men' },
            { label: 'Women', tagline: 'Timeless Elegance', image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600&h=800&fit=crop', path: '/category/women' },
            { label: 'Kids', tagline: 'Playful & Stylish', image: 'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=600&h=800&fit=crop', path: '/category/kids' },
          ].map((cat) => (
            <Link key={cat.label} to={cat.path} className="group relative aspect-[3/4] overflow-hidden rounded-2xl hover-lift">
              <img src={cat.image} alt={cat.label} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent group-hover:from-foreground/90 transition-all duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <p className="text-background/70 text-xs tracking-[0.2em] uppercase mb-2">{cat.tagline}</p>
                <h3 className="font-display text-3xl text-background mb-4">{cat.label}</h3>
                <span className="inline-flex items-center gap-2 text-background/90 text-xs tracking-[0.15em] uppercase font-medium group-hover:gap-3 transition-all">
                  Explore Collection <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Top Offers */}
      <section className="bg-gradient-to-b from-secondary to-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12">
            <div>
              <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-accent mb-2">Limited Time</span>
              <h2 className="font-display text-3xl sm:text-4xl">Top Offers</h2>
              <p className="text-muted-foreground text-sm mt-2">Exclusive deals on premium pieces — don't miss out!</p>
            </div>
            <Link to="/offers" className="group text-xs font-semibold tracking-[0.15em] uppercase text-foreground hover:text-accent transition-colors flex items-center gap-2 bg-background px-5 py-3 rounded-full shadow-sm hover:shadow-md">
              View All Offers <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 stagger-children">
            {topOffers.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Trending - Full Width Banner + Products */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
            {/* Left: Featured Banner */}
            <div className="w-full lg:w-1/3 shrink-0">
              <div className="sticky top-24">
                <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-accent mb-2">Hot Right Now</span>
                <h2 className="font-display text-3xl sm:text-4xl mb-4">Trending Now</h2>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  Discover what everyone is wearing this season. Our most sought-after pieces that define modern style.
                </p>
                <div className="relative aspect-square rounded-2xl overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=600&fit=crop" 
                    alt="Trending fashion" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <p className="text-background font-display text-2xl mb-2">New Season</p>
                    <p className="text-background/70 text-sm">Explore trends</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Products Grid */}
            <div className="flex-1">
              <div className="grid grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 stagger-children">
                {trending.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-foreground text-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-accent mb-4">
              <Star className="w-4 h-4 fill-accent" /> Testimonials
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl mb-4">What Our Customers Say</h2>
            <p className="text-background/60 text-sm max-w-md mx-auto">Real stories from real style enthusiasts who trust VELURE.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="group bg-background/5 backdrop-blur-sm border border-background/10 rounded-2xl p-8 hover:bg-background/10 transition-all duration-300"
              >
                <Quote className="w-10 h-10 text-accent/30 mb-6" />
                <p className="text-background/80 text-sm leading-relaxed mb-8">{testimonial.quote}</p>
                <div className="flex items-center gap-4">
                  <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <p className="text-background font-semibold text-sm">{testimonial.name}</p>
                    <p className="text-background/50 text-xs">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accessories Spotlight */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-accent mb-2">Complete Your Look</span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl mb-4">Premium Accessories</h2>
            <p className="text-muted-foreground text-sm max-w-md mx-auto">The perfect finishing touches that elevate every outfit.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 stagger-children">
            {accessories.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=1920&h=600&fit=crop" 
            alt="" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-foreground/85" />
        </div>
        <div className="relative z-10 max-w-2xl mx-auto px-4 text-center">
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-accent mb-4">Stay Updated</span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-background mb-4">Join the VELURE Club</h2>
          <p className="text-background/60 text-sm mb-8 max-w-md mx-auto">Get exclusive access to new arrivals, special offers, and style tips delivered straight to your inbox.</p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-background/10 border border-background/20 px-5 py-4 text-sm text-background placeholder:text-background/40 outline-none focus:border-accent transition-colors rounded-lg"
            />
            <button className="bg-accent text-accent-foreground px-8 py-4 text-xs font-semibold tracking-[0.2em] uppercase hover:bg-accent/90 transition-colors rounded-lg whitespace-nowrap">
              Subscribe
            </button>
          </form>
          <p className="text-background/40 text-xs mt-4">By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.</p>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 text-center">
          {[
            { icon: Truck, title: 'Free Worldwide Shipping', desc: 'On all orders over $100. No hidden fees.' },
            { icon: RefreshCw, title: 'Hassle-Free Returns', desc: '30-day return policy for peace of mind.' },
            { icon: Award, title: 'Premium Quality', desc: 'Handpicked fabrics from the finest mills.' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex flex-col items-center gap-4 group">
              <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-300">
                <Icon className="w-7 h-7" />
              </div>
              <h4 className="text-base font-semibold">{title}</h4>
              <p className="text-sm text-muted-foreground max-w-[250px]">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
