import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h3 className="font-display text-xl tracking-[0.3em] mb-4">VELURE</h3>
            <p className="text-sm text-background/60 leading-relaxed">
              Premium fashion for the modern individual. Curated collections that redefine elegance.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="text-background/60 hover:text-background transition-colors" aria-label="Instagram"><Instagram className="w-4 h-4" /></a>
              <a href="#" className="text-background/60 hover:text-background transition-colors" aria-label="Twitter"><Twitter className="w-4 h-4" /></a>
              <a href="#" className="text-background/60 hover:text-background transition-colors" aria-label="Facebook"><Facebook className="w-4 h-4" /></a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase font-semibold mb-4">Shop</h4>
            <ul className="space-y-2">
              {['Men', 'Women', 'Kids', 'Accessories'].map((item) => (
                <li key={item}>
                  <Link to={`/category/${item.toLowerCase()}`} className="text-sm text-background/60 hover:text-background transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase font-semibold mb-4">Help</h4>
            <ul className="space-y-2">
              {['Shipping & Returns', 'Size Guide', 'Contact Us', 'FAQ'].map((item) => (
                <li key={item}>
                  <span className="text-sm text-background/60 hover:text-background transition-colors cursor-pointer">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase font-semibold mb-4">Newsletter</h4>
            <p className="text-sm text-background/60 mb-4">Subscribe for exclusive offers and new arrivals.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-background/10 border border-background/20 px-3 py-2 text-sm text-background placeholder:text-background/40 outline-none focus:border-background/50"
              />
              <button className="bg-background text-foreground px-4 py-2 text-xs font-semibold tracking-wider uppercase hover:bg-background/90 transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-8 text-center">
          <p className="text-xs text-background/40">&copy; 2026 VELURE. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
