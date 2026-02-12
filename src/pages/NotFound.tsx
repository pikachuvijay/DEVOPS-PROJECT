import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Home, ArrowLeft, Search } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        {/* Animated 404 */}
        <div className="relative mb-8">
          <h1 className="text-[150px] sm:text-[200px] font-display font-bold text-secondary leading-none select-none">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 rounded-full bg-accent/10 flex items-center justify-center animate-bounce-soft">
              <Search className="w-10 h-10 text-accent" />
            </div>
          </div>
        </div>
        
        <h2 className="font-display text-2xl sm:text-3xl mb-4">Page Not Found</h2>
        <p className="text-muted-foreground mb-8 leading-relaxed">
          Oops! The page you're looking for seems to have wandered off. 
          Don't worry, let's get you back on track.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link 
            to="/" 
            className="flex items-center gap-2 bg-foreground text-background px-6 py-3 rounded-xl text-sm font-semibold hover:bg-accent hover:text-accent-foreground transition-all duration-300"
          >
            <Home className="w-4 h-4" /> Go to Homepage
          </Link>
          <button 
            onClick={() => window.history.back()}
            className="flex items-center gap-2 border border-border px-6 py-3 rounded-xl text-sm font-semibold hover:bg-secondary transition-all duration-300"
          >
            <ArrowLeft className="w-4 h-4" /> Go Back
          </button>
        </div>
        
        {/* Quick links */}
        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground mb-4">Popular destinations:</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {['Men', 'Women', 'Kids', 'Accessories'].map((cat) => (
              <Link
                key={cat}
                to={`/category/${cat.toLowerCase()}`}
                className="px-4 py-2 text-xs font-medium bg-secondary hover:bg-accent hover:text-accent-foreground rounded-full transition-all"
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
