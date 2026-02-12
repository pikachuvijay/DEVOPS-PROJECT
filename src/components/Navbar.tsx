import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, Heart, ShoppingBag, User, Menu, X, ChevronDown, LogOut, Settings, Package } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useAuth } from '@/context/AuthContext';
import { products } from '@/data/products';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';

const navLinks = [
  { label: 'Men', path: '/category/men' },
  { label: 'Women', path: '/category/women' },
  { label: 'Kids', path: '/category/kids' },
  { label: 'Top Offers', path: '/offers' },
  { label: 'Accessories', path: '/category/accessories' },
];

const Navbar = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const { totalItems } = useCart();
  const { totalItems: wishlistCount } = useWishlist();
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close user menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredProducts = searchQuery.length > 1
    ? products.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  const isActiveLink = (path: string) => location.pathname === path;

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-background/95 backdrop-blur-md shadow-sm border-b border-border' 
        : 'bg-background/80 backdrop-blur-sm'
    }`}>
      {/* Top announcement bar */}
      <div className="bg-foreground text-background text-center py-2 px-4">
        <p className="text-[10px] sm:text-xs tracking-wider uppercase">
          Free shipping on orders over $100 • <span className="text-accent font-semibold">Shop Now</span>
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Mobile menu */}
          <div className="lg:hidden">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <button className="p-2 hover:bg-secondary rounded-lg transition-colors" aria-label="Menu">
                  <Menu className="w-5 h-5" />
                </button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80 p-0">
                <div className="p-6 border-b border-border">
                  <SheetTitle className="font-display text-2xl tracking-[0.3em]">VELURE</SheetTitle>
                </div>
                <nav className="p-6">
                  <ul className="space-y-1">
                    {navLinks.map((link) => (
                      <li key={link.path}>
                        <Link
                          to={link.path}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`flex items-center justify-between py-3 px-4 text-sm font-medium tracking-wide rounded-lg transition-colors ${
                            isActiveLink(link.path) 
                              ? 'bg-secondary text-foreground' 
                              : 'text-muted-foreground hover:bg-secondary/50 hover:text-foreground'
                          }`}
                        >
                          {link.label}
                          <ChevronDown className="w-4 h-4 -rotate-90" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
                <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-border bg-secondary/50">
                  <div className="flex items-center gap-4 justify-center">
                    <Link to="/wishlist" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 text-sm">
                      <Heart className="w-4 h-4" /> Wishlist
                    </Link>
                    <span className="text-border">|</span>
                    <Link to="/cart" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 text-sm">
                      <ShoppingBag className="w-4 h-4" /> Cart
                    </Link>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Logo */}
          <Link to="/" className="font-display text-xl sm:text-2xl tracking-[0.3em] font-semibold text-foreground hover:text-accent transition-colors">
            VELURE
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-4 py-2 text-xs font-medium tracking-[0.15em] uppercase transition-colors rounded-lg ${
                  isActiveLink(link.path)
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                }`}
              >
                {link.label}
                {isActiveLink(link.path) && (
                  <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-accent rounded-full" />
                )}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Search */}
            <div className="relative">
              <button 
                onClick={() => setSearchOpen(!searchOpen)} 
                className={`p-2 sm:p-2.5 rounded-lg transition-all ${searchOpen ? 'bg-secondary' : 'hover:bg-secondary'}`}
                aria-label="Search"
              >
                {searchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
              </button>
              {searchOpen && (
                <div className="absolute right-0 top-14 w-80 sm:w-96 bg-background border border-border rounded-xl shadow-2xl p-4 animate-scale-in">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      autoFocus
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search products, brands..."
                      className="w-full bg-secondary pl-10 pr-4 py-3 text-sm rounded-lg outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-accent/20 transition-all"
                    />
                  </div>
                  {filteredProducts.length > 0 && (
                    <div className="mt-3 divide-y divide-border">
                      {filteredProducts.map((p) => (
                        <button
                          key={p.id}
                          onClick={() => {
                            navigate(`/product/${p.id}`);
                            setSearchOpen(false);
                            setSearchQuery('');
                          }}
                          className="flex items-center gap-4 w-full py-3 text-left hover:bg-secondary/50 transition-colors rounded-lg px-2 -mx-2"
                        >
                          <img src={p.images[0]} alt={p.name} className="w-12 h-14 object-cover rounded-lg" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{p.name}</p>
                            <p className="text-xs text-muted-foreground">{p.brand}</p>
                            <p className="text-sm font-semibold text-accent mt-0.5">${p.price}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                  {searchQuery.length > 1 && filteredProducts.length === 0 && (
                    <p className="text-sm text-muted-foreground text-center py-6">No products found</p>
                  )}
                </div>
              )}
            </div>

            <Link to="/wishlist" className="p-2 sm:p-2.5 relative hover:bg-secondary rounded-lg transition-colors" aria-label="Wishlist">
              <Heart className="w-4 h-4" />
              {wishlistCount > 0 && (
                <span className="absolute top-0.5 right-0.5 bg-accent text-accent-foreground text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full animate-scale-up">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link to="/cart" className="p-2 sm:p-2.5 relative hover:bg-secondary rounded-lg transition-colors" aria-label="Cart">
              <ShoppingBag className="w-4 h-4" />
              {totalItems > 0 && (
                <span className="absolute top-0.5 right-0.5 bg-accent text-accent-foreground text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full animate-scale-up">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* User Menu */}
            <div className="relative hidden sm:block" ref={userMenuRef}>
              <button 
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className={`p-2 sm:p-2.5 rounded-lg transition-colors ${userMenuOpen ? 'bg-secondary' : 'hover:bg-secondary'}`}
                aria-label="Profile"
              >
                {isAuthenticated ? (
                  <div className="w-6 h-6 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-xs font-semibold">
                    {user?.firstName?.charAt(0).toUpperCase()}
                  </div>
                ) : (
                  <User className="w-4 h-4" />
                )}
              </button>
              
              {userMenuOpen && (
                <div className="absolute right-0 top-12 w-56 bg-background border border-border rounded-xl shadow-2xl py-2 animate-scale-in z-50">
                  {isAuthenticated ? (
                    <>
                      <div className="px-4 py-3 border-b border-border">
                        <p className="font-medium text-sm">{user?.firstName} {user?.lastName}</p>
                        <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                      </div>
                      <Link 
                        to="/orders" 
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-secondary transition-colors"
                      >
                        <Package className="w-4 h-4" />
                        My Orders
                      </Link>
                      <Link 
                        to="/settings" 
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-secondary transition-colors"
                      >
                        <Settings className="w-4 h-4" />
                        Settings
                      </Link>
                      <div className="border-t border-border mt-1 pt-1">
                        <button 
                          onClick={() => { logout(); setUserMenuOpen(false); }}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors w-full"
                        >
                          <LogOut className="w-4 h-4" />
                          Sign out
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="px-4 py-3 border-b border-border">
                        <p className="font-medium text-sm">Welcome to VELURE</p>
                        <p className="text-xs text-muted-foreground">Sign in for the best experience</p>
                      </div>
                      <Link 
                        to="/login" 
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center justify-center mx-3 mt-3 px-4 py-2.5 bg-foreground text-background text-sm font-medium rounded-lg hover:bg-foreground/90 transition-colors"
                      >
                        Sign in
                      </Link>
                      <div className="px-4 py-3 text-center">
                        <span className="text-xs text-muted-foreground">New customer?{' '}</span>
                        <Link 
                          to="/register" 
                          onClick={() => setUserMenuOpen(false)}
                          className="text-xs font-medium hover:underline"
                        >
                          Create account
                        </Link>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
