import React, { useState, useMemo } from 'react';
import { useStore } from '../store';
import { products, categories, brands, sellers } from '../mockData';
import { 
  SlidersHorizontal, 
  Search, 
  X, 
  Star, 
  Heart, 
  Check, 
  ArrowUpDown,
  Maximize2,
  Trash2,
  Info
} from 'lucide-react';

export default function ProductsView() {
  const { 
    currentView, 
    setView, 
    searchQuery, 
    selectedCategoryId, 
    selectedBrandId, 
    priceRange, 
    minimumRating, 
    sortBy, 
    setFilters, 
    resetFilters,
    addToCart,
    toggleWishlist,
    isInWishlist,
    setSelectedProduct
  } = useStore();

  const [localSearch, setLocalSearch] = useState(searchQuery);
  const [onlyInStock, setOnlyInStock] = useState(false);
  
  // Recent searches list
  const [recentSearches, setRecentSearches] = useState<string[]>([
    'Smart Watch', 'Handloom Saree', 'Borosil Carafe', 'Organic Essential Oil'
  ]);

  // Click handler for dynamic products
  const handleProductClick = (product: any) => {
    setSelectedProduct(product);
    setView('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFilters({ searchQuery: localSearch });
    if (localSearch && !recentSearches.includes(localSearch)) {
      setRecentSearches([localSearch, ...recentSearches.slice(0, 3)]);
    }
  };

  const selectRecentSearch = (term: string) => {
    setLocalSearch(term);
    setFilters({ searchQuery: term });
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
  };

  // Perform dynamic client-side filter computation memoized
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search query constraint
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) ||
        p.brandName.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q)
      );
    }

    // Category constraint
    if (selectedCategoryId) {
      result = result.filter(p => p.categoryId === selectedCategoryId);
    }

    // Brand constraint
    if (selectedBrandId) {
      result = result.filter(p => p.brandId === selectedBrandId);
    }

    // Price range constraint
    result = result.filter(p => p.currentPrice >= priceRange[0] && p.currentPrice <= priceRange[1]);

    // Minimum rating constraint
    if (minimumRating > 0) {
      result = result.filter(p => p.rating >= minimumRating);
    }

    // Availability constraint
    if (onlyInStock) {
      result = result.filter(p => p.stock > 0);
    }

    // Sorting constraints
    if (sortBy === 'newest') {
      result = result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    } else if (sortBy === 'popular') {
      result = result.sort((a, b) => b.reviewsCount - a.reviewsCount);
    } else if (sortBy === 'best-rating') {
      result = result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'price-low-high') {
      result = result.sort((a, b) => a.currentPrice - b.currentPrice);
    } else if (sortBy === 'price-high-low') {
      result = result.sort((a, b) => b.currentPrice - a.currentPrice);
    }

    return result;
  }, [searchQuery, selectedCategoryId, selectedBrandId, priceRange, minimumRating, sortBy, onlyInStock]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* 1. TOP HEADER SECTION */}
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between border-b border-gray-100 pb-6 mb-8 text-left">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#021430] uppercase tracking-tight font-display">
            {selectedCategoryId 
              ? categories.find(c => c.id === selectedCategoryId)?.name 
              : selectedBrandId
              ? brands.find(b => b.id === selectedBrandId)?.name
              : 'Our Swadeshi Catalogue'
            }
          </h1>
          <p className="text-xs text-gray-500 mt-1">Viewing {filteredProducts.length} Premium Products verified by IndianBrand inspectors</p>
        </div>

        {/* Live Search and Suggestions inside page */}
        <div className="flex flex-col gap-2 w-full md:max-w-md">
          <form onSubmit={handleSearchSubmit} className="flex relative">
            <input 
              type="text" 
              placeholder="Search catalog directly..." 
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="w-full text-xs font-semibold px-4 py-2 bg-white rounded-lg border border-gray-200 outline-none focus:border-[#f28500] focus:ring-1 focus:ring-orange-100"
            />
            <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#f28500]">
              <Search size={14} />
            </button>
          </form>
          
          {/* Recent lists */}
          {recentSearches.length > 0 && (
            <div className="flex items-center flex-wrap gap-1.5 text-[10px]">
              <span className="text-gray-400 font-bold shrink-0">Recent:</span>
              {recentSearches.map((term, i) => (
                <button 
                  key={i} 
                  onClick={() => selectRecentSearch(term)}
                  className="bg-gray-100 hover:bg-orange-50 hover:text-[#f28500] text-gray-600 px-2 py-0.5 rounded transition truncate max-w-[80px]"
                >
                  {term}
                </button>
              ))}
              <button onClick={clearRecentSearches} className="text-gray-400 hover:text-red-500 font-bold ml-1">
                <Trash2 size={10} />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 2. BODY LAYOUT - SIDEBAR LEFT | RESULTS GRID RIGHT */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* ==========================================
            A. FILTERS SIDEBAR (LEFT)
            ==========================================
        */}
        <aside className="lg:col-span-1 space-y-6 text-left shrink-0">
          <div className="bg-white rounded-xl border border-gray-100 p-5 space-y-6 shadow-sm">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="font-bold text-sm text-[#021430] uppercase tracking-wide flex items-center gap-1.5">
                <SlidersHorizontal size={14} className="text-orange-600" />
                <span>Filters Cockpit</span>
              </h3>
              <button 
                onClick={() => { resetFilters(); setLocalSearch(''); }}
                className="text-xs text-red-600 hover:text-red-700 font-bold hover:underline transition"
              >
                Reset All
              </button>
            </div>

            {/* Category Filter */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-gray-800 uppercase tracking-widest font-mono">Category</p>
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                <button 
                  onClick={() => setFilters({ selectedCategoryId: null })}
                  className={`w-full text-left text-xs py-1 px-2 rounded font-medium transition flex items-center justify-between ${!selectedCategoryId ? 'bg-orange-50 text-[#f28500]' : 'hover:bg-gray-50 text-gray-600'}`}
                >
                  <span>All Categories</span>
                  {!selectedCategoryId && <Check size={12} />}
                </button>
                {categories.map((cat) => (
                  <button 
                    key={cat.id}
                    onClick={() => setFilters({ selectedCategoryId: cat.id })}
                    className={`w-full text-left text-xs py-1 px-2 rounded font-medium transition flex items-center justify-between ${selectedCategoryId === cat.id ? 'bg-orange-50 text-[#f28500]' : 'hover:bg-gray-50 text-gray-600'}`}
                  >
                    <span className="truncate pr-2">{cat.name}</span>
                    {selectedCategoryId === cat.id && <Check size={12} />}
                  </button>
                ))}
              </div>
            </div>

            {/* Brand Filter */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-gray-800 uppercase tracking-widest font-mono">Brand Partner</p>
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                <button 
                  onClick={() => setFilters({ selectedBrandId: null })}
                  className={`w-full text-left text-xs py-1 px-2 rounded font-medium transition flex items-center justify-between ${!selectedBrandId ? 'bg-orange-50 text-[#f28500]' : 'hover:bg-gray-50 text-gray-600'}`}
                >
                  <span>All Brands</span>
                  {!selectedBrandId && <Check size={12} />}
                </button>
                {brands.map((br) => (
                  <button 
                    key={br.id}
                    onClick={() => setFilters({ selectedBrandId: br.id })}
                    className={`w-full text-left text-xs py-1 px-2 rounded font-medium transition flex items-center justify-between ${selectedBrandId === br.id ? 'bg-orange-50 text-[#f28500]' : 'hover:bg-gray-50 text-gray-600'}`}
                  >
                    <span>{br.name}</span>
                    {selectedBrandId === br.id && <Check size={12} />}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter Option */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <p className="text-xs font-bold text-gray-800 uppercase tracking-widest font-mono font-sans">Price range</p>
                <span className="text-[10px] text-gray-400 font-mono">MAX: ₹45,000</span>
              </div>
              <div className="space-y-3">
                <input 
                  type="range" 
                  min={0} 
                  max={45000} 
                  step={500}
                  value={priceRange[1]} 
                  onChange={(e) => setFilters({ priceRange: [priceRange[0], parseInt(e.target.value)] })}
                  className="w-full accent-[#f28500] cursor-pointer"
                />
                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                  <span className="bg-gray-50 border border-gray-100 py-1 px-2 rounded text-gray-600">
                    ₹{priceRange[0].toLocaleString('en-IN')}
                  </span>
                  <span className="text-gray-400">-</span>
                  <span className="bg-[#021430] text-orange-400 py-1 px-2 rounded font-bold">
                    ₹{priceRange[1].toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </div>

            {/* Threshold Rating Filter */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-gray-800 uppercase tracking-widest font-mono">Minimum Rating</p>
              <div className="grid grid-cols-5 gap-1.5">
                {[0, 3, 4, 4.5].map((stars) => (
                  <button 
                    key={stars}
                    onClick={() => setFilters({ minimumRating: stars })}
                    className={`text-[10px] py-1.5 font-bold rounded transition ${minimumRating === stars ? 'bg-[#021430] text-orange-400' : 'bg-gray-50 hover:bg-gray-100 text-gray-600'}`}
                  >
                    {stars === 0 ? 'All' : `${stars}★`}
                  </button>
                ))}
              </div>
            </div>

            {/* Availability Filter */}
            <div className="space-y-2.5 pb-2">
              <p className="text-xs font-bold text-gray-800 uppercase tracking-widest font-mono">Availability</p>
              <label className="flex items-center gap-2 text-xs text-gray-600 cursor-pointer select-none">
                <input 
                  type="checkbox" 
                  checked={onlyInStock}
                  onChange={(e) => setOnlyInStock(e.target.checked)}
                  className="rounded text-[#f18500] accent-[#f28500] cursor-pointer h-4 w-4"
                />
                <span className="font-semibold">Exclude out-of-stock items</span>
              </label>
            </div>
          </div>
        </aside>

        {/* ==========================================
            B. PRODUCTS LISTING GRID (RIGHT)
            ==========================================
        */}
        <main className="lg:col-span-3 space-y-6">
          
          {/* Active Chips & Sort controls */}
          <div className="bg-white py-3.5 px-4 rounded-xl border border-gray-100 flex flex-col md:flex-row md:items-center md:justify-between gap-4 shadow-sm text-left">
            {/* Active Chips List */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-gray-400 shrink-0 uppercase tracking-wide">Active filters:</span>
              
              {searchQuery && (
                <span className="bg-orange-50 text-[#f28500] text-[10px] font-bold py-1 px-2.5 rounded-full flex items-center gap-1">
                  <span>Query: "{searchQuery}"</span>
                  <X size={10} className="cursor-pointer font-black" onClick={() => { setFilters({ searchQuery: '' }); setLocalSearch(''); }} />
                </span>
              )}

              {selectedCategoryId && (
                <span className="bg-orange-50 text-[#f28500] text-[10px] font-bold py-1 px-2.5 rounded-full flex items-center gap-1">
                  <span>Category: {categories.find(c => c.id === selectedCategoryId)?.name.split(' ')[0]}</span>
                  <X size={10} className="cursor-pointer font-black" onClick={() => setFilters({ selectedCategoryId: null })} />
                </span>
              )}

              {selectedBrandId && (
                <span className="bg-orange-50 text-[#f28500] text-[10px] font-bold py-1 px-2.5 rounded-full flex items-center gap-1">
                  <span>Brand: {brands.find(b => b.id === selectedBrandId)?.name.split(' ')[0]}</span>
                  <X size={10} className="cursor-pointer" onClick={() => setFilters({ selectedBrandId: null })} />
                </span>
              )}

              {minimumRating > 0 && (
                <span className="bg-orange-50 text-[#f28500] text-[10px] font-bold py-1 px-2.5 rounded-full flex items-center gap-1">
                  <span>⭐ &ge; {minimumRating}</span>
                  <X size={10} className="cursor-pointer" onClick={() => setFilters({ minimumRating: 0 })} />
                </span>
              )}

              {priceRange[1] < 45000 && (
                <span className="bg-orange-50 text-[#f28500] text-[10px] font-bold py-1 px-2.5 rounded-full flex items-center gap-1">
                  <span>Price &le; ₹{priceRange[1].toLocaleString()}</span>
                  <X size={10} className="cursor-pointer" onClick={() => setFilters({ priceRange: [0, 45000] })} />
                </span>
              )}

              {!searchQuery && !selectedCategoryId && !selectedBrandId && minimumRating === 0 && priceRange[1] === 45000 && (
                <span className="text-xs text-gray-500 font-semibold italic">Showcasing unfiltered products catalog</span>
              )}
            </div>

            {/* Sorting Combobox */}
            <div className="flex items-center gap-2 self-end md:self-auto uppercase tracking-wide text-xs">
              <span className="text-gray-400 font-bold shrink-0 flex items-center gap-1">
                <ArrowUpDown size={12} /> Sort By:
              </span>
              <select 
                value={sortBy}
                onChange={(e) => setFilters({ sortBy: e.target.value as any })}
                className="bg-transparent text-gray-700 outline-none hover:text-[#f28500] font-bold cursor-pointer"
              >
                <option value="popular">Best Sellers</option>
                <option value="newest">New Launches</option>
                <option value="best-rating">Top Customer Rated</option>
                <option value="price-low-high">Price: Low to High</option>
                <option value="price-high-low">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Results Grid List */}
          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center space-y-4 shadow-sm">
              <SlidersHorizontal size={40} className="text-gray-300 mx-auto" />
              <h3 className="text-lg font-bold text-gray-700">No Products Found</h3>
              <p className="text-xs text-gray-400 max-w-md mx-auto">
                No matching swadeshi inventory registered under current search terms. Feel free to clear tags or reduce pricing thresholds.
              </p>
              <button 
                onClick={() => { resetFilters(); setLocalSearch(''); }}
                className="bg-[#021430] hover:bg-[#f28500] text-white text-xs font-bold py-2.5 px-6 rounded-lg transition"
              >
                Reset Search Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {filteredProducts.map((p) => {
                const isWish = isInWishlist(p.id);
                return (
                  <div 
                    key={p.id}
                    className="premium-card p-3 sm:p-4 relative flex flex-col justify-between group cursor-pointer"
                  >
                    {/* Wishlist absolute trigger */}
                    <button 
                      onClick={(e) => { e.stopPropagation(); toggleWishlist(p.id); }}
                      className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/95 border border-gray-100 flex items-center justify-center text-gray-400 hover:text-red-500 hover:scale-115 transition"
                    >
                      <Heart size={15} fill={isWish ? '#dc2626' : 'none'} className={isWish ? 'text-red-600' : ''} />
                    </button>

                    {/* Discount tags */}
                    {p.discountPercent > 0 && (
                      <span className="absolute top-4 left-4 z-10 bg-red-500 text-white text-[10px] font-bold py-0.5 px-2 rounded-full">
                        -{p.discountPercent}%
                      </span>
                    )}

                    {/* Image click wrapper */}
                    <div onClick={() => handleProductClick(p)} className="space-y-3">
                      <div className="w-full aspect-square bg-gray-50 rounded-lg overflow-hidden relative">
                        <img 
                          src={p.images[0]} 
                          alt={p.name} 
                          className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      {/* Brand Info */}
                      <div className="flex justify-between items-center text-[10px] text-gray-400 font-sans">
                        <span className="font-bold text-[#f28500] uppercase truncate max-w-[90px]">{p.brandName}</span>
                        <span className="bg-gray-100 text-gray-500 py-0.5 px-1.5 rounded text-[8px] uppercase tracking-wider">{p.stock > 0 ? 'In Stock' : 'Out of stock'}</span>
                      </div>

                      {/* Title block */}
                      <h4 className="text-xs sm:text-sm font-bold text-gray-800 line-clamp-2 text-left min-h-[36px]">
                        {p.name}
                      </h4>

                      {/* Rating block */}
                      <div className="flex items-center gap-1.5 text-left">
                        <div className="flex text-amber-500">
                          <Star size={11} fill="currentColor" />
                        </div>
                        <span className="text-[11px] font-bold text-gray-600">{p.rating.toFixed(1)}</span>
                        <span className="text-[10px] text-gray-400">({p.reviewsCount})</span>
                      </div>

                      {/* Price container */}
                      <div className="flex items-baseline gap-2 pt-1">
                        <span className="text-sm sm:text-base font-black text-gray-900">₹{p.currentPrice.toLocaleString('en-IN')}</span>
                        {p.discountPercent > 0 && (
                          <span className="text-xs text-gray-400 line-through">₹{p.originalPrice.toLocaleString('en-IN')}</span>
                        )}
                      </div>
                    </div>

                    {/* Operational Actions footer */}
                    <div className="pt-3 border-t border-gray-100/50 mt-3.5 w-full flex items-center justify-between gap-1.5">
                      <button 
                        onClick={() => handleProductClick(p)}
                        className="text-[10px] font-bold text-gray-400 hover:text-[#021430] py-1.5 px-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 transition shrink-0"
                      >
                        Details
                      </button>
                      <button 
                        onClick={(e) => { 
                          e.stopPropagation(); 
                          addToCart(p, 1, p.variants.colors[0], p.variants.sizes[0]); 
                        }}
                        disabled={p.stock <= 0}
                        className={`flex-grow text-white text-[10px] sm:text-xs font-bold py-1.5 px-2 rounded-lg transition text-center shrink-0 ${p.stock > 0 ? 'bg-[#021430] hover:bg-[#f28500]' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
                      >
                        {p.stock > 0 ? 'Add to Cart' : 'Sold Out'}
                      </button>
                    </div>

                  </div>
                );
              })}
            </div>
          )}

          {/* Catalog Disclaimer */}
          <div className="bg-orange-50/50 border border-orange-100/40 rounded-xl p-4 text-xs text-gray-600 text-left flex gap-3 items-start leading-relaxed">
            <Info size={16} className="text-[#f28500] shrink-0 mt-0.5" />
            <div>
              <p className="font-extrabold text-[#f18500]">National Swadeshi Verification Standards</p>
              <p className="text-[10px] text-gray-500 mt-0.5">
                Every brand holding active listings across these pipelines undergoes mandatory physical verification of regional looms or factories to ensure compliance with authentic Indian labor welfare frameworks.
              </p>
            </div>
          </div>
        </main>

      </div>
    </div>
  );
}
