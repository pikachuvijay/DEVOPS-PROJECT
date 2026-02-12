import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { SlidersHorizontal, X, ChevronRight, Grid3X3, LayoutGrid, Sparkles } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { getProductsByCategory, getTopOffers } from '@/data/products';

const sortOptions = [
  { value: 'popularity', label: 'Popularity' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'new', label: 'New Arrivals' },
];

const CategoryPage = () => {
  const { category } = useParams<{ category: string }>();
  const [sort, setSort] = useState('popularity');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [gridCols, setGridCols] = useState<3 | 4>(3);

  const isOffers = !category;
  const title = isOffers ? 'Top Offers' : category!.charAt(0).toUpperCase() + category!.slice(1);
  const subtitle = isOffers 
    ? 'Exclusive deals you don\'t want to miss' 
    : `Discover our ${category} collection`;

  const baseProducts = isOffers ? getTopOffers() : getProductsByCategory(category!);

  const filtered = useMemo(() => {
    let result = [...baseProducts];

    // Price filter
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Size filter
    if (selectedSizes.length > 0) {
      result = result.filter((p) => p.sizes.some((s) => selectedSizes.includes(s)));
    }

    // Sort
    switch (sort) {
      case 'price-low': result.sort((a, b) => a.price - b.price); break;
      case 'price-high': result.sort((a, b) => b.price - a.price); break;
      case 'new': result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break;
      default: result.sort((a, b) => b.rating - a.rating);
    }
    return result;
  }, [baseProducts, sort, priceRange, selectedSizes]);

  const allSizes = [...new Set(baseProducts.flatMap((p) => p.sizes))];

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) => prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]);
  };

  const activeFiltersCount = selectedSizes.length + (priceRange[0] > 0 || priceRange[1] < 500 ? 1 : 0);

  return (
    <div className="bg-background min-h-screen">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-secondary to-background py-12 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-6">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-foreground">{title}</span>
          </div>
          
          <div className="flex items-center gap-3 mb-2">
            {isOffers && <Sparkles className="w-6 h-6 text-accent" />}
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl">{title}</h1>
          </div>
          <p className="text-muted-foreground">{subtitle}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-8 pb-6 border-b border-border">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className={`flex items-center gap-2 text-sm font-medium px-4 py-2.5 rounded-lg border transition-all lg:hidden ${
                filtersOpen ? 'bg-foreground text-background' : 'border-border hover:bg-secondary'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
              {activeFiltersCount > 0 && (
                <span className="bg-accent text-accent-foreground text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {activeFiltersCount}
                </span>
              )}
            </button>
            <p className="text-sm text-muted-foreground hidden sm:block">
              Showing <span className="font-semibold text-foreground">{filtered.length}</span> products
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Grid toggle */}
            <div className="hidden lg:flex items-center border border-border rounded-lg overflow-hidden">
              <button
                onClick={() => setGridCols(3)}
                className={`p-2.5 transition-colors ${gridCols === 3 ? 'bg-secondary' : 'hover:bg-secondary/50'}`}
                aria-label="3 column grid"
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setGridCols(4)}
                className={`p-2.5 transition-colors ${gridCols === 4 ? 'bg-secondary' : 'hover:bg-secondary/50'}`}
                aria-label="4 column grid"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
            </div>
            
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="text-sm bg-background border border-border px-4 py-2.5 rounded-lg outline-none cursor-pointer hover:bg-secondary/50 transition-colors"
            >
              {sortOptions.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar filters */}
          <aside className={`${filtersOpen ? 'fixed inset-0 z-50 bg-background p-6 overflow-auto' : 'hidden'} lg:block lg:static lg:w-64 shrink-0`}>
            <div className="flex items-center justify-between lg:hidden mb-8">
              <h3 className="font-semibold text-lg">Filters</h3>
              <button 
                onClick={() => setFiltersOpen(false)} 
                className="p-2 hover:bg-secondary rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-8">
              {/* Price */}
              <div>
                <h4 className="text-sm font-semibold mb-4">Price Range</h4>
                <div className="flex items-center gap-3">
                  <div className="relative flex-1">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">$</span>
                    <input
                      type="number"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([+e.target.value, priceRange[1]])}
                      className="w-full border border-border pl-7 pr-3 py-2.5 text-sm bg-background rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                      min={0}
                      placeholder="Min"
                    />
                  </div>
                  <span className="text-muted-foreground">—</span>
                  <div className="relative flex-1">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">$</span>
                    <input
                      type="number"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], +e.target.value])}
                      className="w-full border border-border pl-7 pr-3 py-2.5 text-sm bg-background rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                      placeholder="Max"
                    />
                  </div>
                </div>
              </div>

              {/* Sizes */}
              <div>
                <h4 className="text-sm font-semibold mb-4">Size</h4>
                <div className="flex flex-wrap gap-2">
                  {allSizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => toggleSize(size)}
                      className={`text-sm px-4 py-2 rounded-lg border transition-all ${
                        selectedSizes.includes(size)
                          ? 'bg-foreground text-background border-foreground'
                          : 'border-border hover:border-foreground'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {activeFiltersCount > 0 && (
                <button
                  onClick={() => { setSelectedSizes([]); setPriceRange([0, 500]); }}
                  className="w-full py-2.5 text-sm font-medium text-accent border border-accent/30 rounded-lg hover:bg-accent/5 transition-colors"
                >
                  Clear All Filters ({activeFiltersCount})
                </button>
              )}
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {filtered.length === 0 ? (
              <div className="text-center py-20 bg-secondary/30 rounded-2xl">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-secondary flex items-center justify-center">
                  <SlidersHorizontal className="w-6 h-6 text-muted-foreground" />
                </div>
                <h3 className="font-semibold mb-2">No products found</h3>
                <p className="text-sm text-muted-foreground mb-4">Try adjusting your filters</p>
                <button
                  onClick={() => { setSelectedSizes([]); setPriceRange([0, 500]); }}
                  className="text-sm font-medium text-accent hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className={`grid grid-cols-2 gap-4 sm:gap-6 ${gridCols === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
