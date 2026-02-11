import { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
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

  const isOffers = !category;
  const title = isOffers ? 'Top Offers' : category!.charAt(0).toUpperCase() + category!.slice(1);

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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl">{title}</h1>
          <p className="text-sm text-muted-foreground mt-1">{filtered.length} products</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="flex items-center gap-2 text-xs font-medium tracking-wider uppercase border border-border px-4 py-2 hover:bg-secondary transition-colors lg:hidden"
          >
            <SlidersHorizontal className="w-3 h-3" /> Filters
          </button>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="text-xs bg-background border border-border px-3 py-2 outline-none cursor-pointer"
          >
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Sidebar filters */}
        <aside className={`${filtersOpen ? 'fixed inset-0 z-50 bg-background p-6 overflow-auto' : 'hidden'} lg:block lg:static lg:w-56 shrink-0`}>
          <div className="flex items-center justify-between lg:hidden mb-6">
            <h3 className="font-semibold text-sm uppercase tracking-wider">Filters</h3>
            <button onClick={() => setFiltersOpen(false)}><X className="w-5 h-5" /></button>
          </div>

          {/* Price */}
          <div className="mb-8">
            <h4 className="text-xs font-semibold tracking-[0.15em] uppercase mb-4">Price Range</h4>
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={priceRange[0]}
                onChange={(e) => setPriceRange([+e.target.value, priceRange[1]])}
                className="w-20 border border-border px-2 py-1 text-sm bg-background"
                min={0}
              />
              <span className="text-muted-foreground text-sm">–</span>
              <input
                type="number"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], +e.target.value])}
                className="w-20 border border-border px-2 py-1 text-sm bg-background"
              />
            </div>
          </div>

          {/* Sizes */}
          <div className="mb-8">
            <h4 className="text-xs font-semibold tracking-[0.15em] uppercase mb-4">Size</h4>
            <div className="flex flex-wrap gap-2">
              {allSizes.map((size) => (
                <button
                  key={size}
                  onClick={() => toggleSize(size)}
                  className={`text-xs px-3 py-1.5 border transition-colors ${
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

          {selectedSizes.length > 0 && (
            <button
              onClick={() => { setSelectedSizes([]); setPriceRange([0, 500]); }}
              className="text-xs text-accent hover:underline"
            >
              Clear all filters
            </button>
          )}
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-muted-foreground">No products match your filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 sm:gap-6">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
