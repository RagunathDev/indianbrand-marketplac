import React from 'react';
import { useStore } from '../store';
import { products, categories, brands, sellers } from '../mockData';
import { 
  ArrowRight, 
  Sparkles, 
  CheckCircle, 
  ShieldCheck, 
  Zap, 
  Star, 
  Heart,
  TrendingUp,
  Award,
  Users
} from 'lucide-react';
import { motion } from 'motion/react';

const MarigoldGarland = () => (
  <div className="w-full flex justify-center overflow-hidden h-4 select-none opacity-90 -mt-1 pointer-events-none sticky top-0 z-40 bg-transparent">
    <div className="flex gap-2 shrink-0 animate-pulse duration-1000">
      {Array.from({ length: 45 }).map((_, i) => (
        <div key={i} className="flex items-center gap-1.5">
          {/* Orange Marigold */}
          <span className="w-3 h-3 rounded-full bg-gradient-to-r from-orange-500 to-[#f28500] shadow-sm border border-orange-600 block shrink-0" />
          {/* Yellow Marigold */}
          <span className="w-2 h-2 rounded-full bg-gradient-to-r from-amber-400 to-yellow-300 shadow-sm border border-amber-500 block shrink-0" />
          {/* Green Mango Leaf */}
          <span className="w-1.5 h-3 rounded-b-full bg-emerald-600 border border-emerald-700 block shrink-0 transform rotate-12" />
        </div>
      ))}
    </div>
  </div>
);

const TraditionalOrnamentalDivider = ({ centered = false }: { centered?: boolean } = {}) => (
  <div className={`flex items-center gap-2.5 my-2.5 ${centered ? 'justify-center' : 'justify-start text-left'}`}>
    <div className="h-[1.5px] w-12 bg-gradient-to-r from-transparent via-[#f28500]/60 to-[#f28500]" />
    <span className="text-[#f28500] text-xs font-serif font-black tracking-widest animate-pulse">✨ 𑁍 ✨</span>
    <div className="h-[1.5px] w-12 bg-gradient-to-l from-transparent via-[#f28500]/60 to-[#f28500]" />
  </div>
);

export default function HomeView() {
  const { 
    setView, 
    setSelectedProduct, 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    setFilters 
  } = useStore();

  // Pick top 8 trending products
  const trendingProducts = products
    .filter(p => p.isBestSeller || p.rating > 4.5)
    .slice(0, 8);

  // Pick flash sale items
  const flashSaleProducts = products
    .filter(p => p.isFlashSale)
    .slice(0, 4);

  const handleProductClick = (product: any) => {
    setSelectedProduct(product);
    setView('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategorySelect = (categoryId: string) => {
    setFilters({ selectedCategoryId: categoryId });
    setView('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full bg-[#fcfcf9]">
      <MarigoldGarland />
      {/* ==========================================
          1. HERO BLOCK SECTION WITH INDIA HERITAGE BACKDROP
          ==========================================
      */}
      <section className="relative overflow-hidden min-h-[500px] md:min-h-[600px] flex items-center py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-b border-orange-500/30">
        
        {/* India-Based Immersive Background Layer with high-contrast dual overlay */}
        <div className="absolute inset-0 z-0 select-none">
          <img 
            src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=1920&q=90" 
            alt="All-in-one Indian Mixed Heritage Crafts Food and Traditional Market" 
            className="w-full h-full object-cover object-center filter saturate-105 brightness-[0.22]"
            referrerPolicy="no-referrer"
          />
          {/* Saffron & Deep Blue Ambient Overlay Gradients */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#010b1a]/95 via-[#021430]/85 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#021430]/90 via-transparent to-[#f28500]/10" />
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
          
          {/* Left Textual columns */}
          <div className="lg:col-span-12 xl:col-span-6 flex flex-col gap-6 text-left">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-400 bg-[#f28500]/20 py-1.5 px-3 rounded-full w-fit border border-[#f28500]/30 backdrop-blur-md">
              <Sparkles size={13} className="text-[#f28500]" /> 
              <span>Sourced Direct from Swadeshi Loom Clusters</span>
            </span>
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-6xl font-extrabold font-display leading-[1.1] text-white tracking-tight">
                Discover <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f28500] to-yellow-400">
                  India’s Brands,
                </span> <br />
                Crafts & Loom Clusters
              </h1>
              <p className="text-sm sm:text-base text-gray-200 leading-relaxed max-w-xl font-medium">
                Shop, compare, and authenticate items sourced directly from India's elite weavers, master artisans, and certified high-quality indigenous manufacturers. Supporting the spirit of self-reliance.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button 
                onClick={() => { setFilters({ sortBy: 'popular' }); setView('products'); }}
                className="bg-[#f28500] hover:bg-orange-600 hover:scale-[1.02] active:scale-95 text-white font-bold text-sm px-8 py-4 rounded-xl shadow-lg shadow-orange-500/20 transition duration-300 flex items-center gap-2 cursor-pointer"
              >
                <span>Explore Sourced Catalog</span>
                <ArrowRight size={16} />
              </button>
              <button 
                onClick={() => { useStore.getState().setUserRole('seller'); setView('seller-dash'); }}
                className="bg-white/10 hover:bg-white/20 border border-white/20 text-white backdrop-blur-md font-bold text-sm px-8 py-4 rounded-xl shadow-sm transition duration-300 cursor-pointer"
              >
                Become a Seller
              </button>
            </div>

            {/* Quality specs */}
            <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6 mt-4">
              <div className="flex items-center gap-2.5">
                <CheckCircle className="text-emerald-400 shrink-0" size={18} />
                <div className="text-left">
                  <p className="text-[12px] font-bold text-white">100% Genuine</p>
                  <p className="text-[10px] text-gray-300 leading-none mt-0.5">Loom Certified</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="text-sky-400 shrink-0" size={18} />
                <div className="text-left">
                  <p className="text-[12px] font-bold text-white">Secure UPI Escrow</p>
                  <p className="text-[10px] text-gray-300 leading-none mt-0.5">Trust Guaranteed</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Zap className="text-amber-400 shrink-0" size={18} />
                <div className="text-left">
                  <p className="text-[12px] font-bold text-white">Pan India Delivery</p>
                  <p className="text-[10px] text-gray-300 leading-none mt-0.5">Free over ₹2,000</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Product Collage matching the exact feel of Indian Brand */}
          <div className="lg:col-span-12 xl:col-span-6 relative h-[360px] sm:h-[450px] rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-white/5 backdrop-blur-md flex items-center justify-center">
            
            {/* Real aesthetic background circles */}
            <div className="absolute top-10 right-10 w-64 h-64 bg-[#f28500]/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl" />
            
            {/* Visual Title inside background */}
            <div className="absolute top-6 left-6 text-left opacity-15 select-none font-sans">
              <p className="text-7xl font-black text-white/5 leading-none">MADE</p>
              <p className="text-7xl font-black text-[#f28500]/25 leading-none">IN INDIA</p>
            </div>

            {/* Collage stack of premium products with overlay names */}
            <div className="relative w-full h-full flex items-center justify-around px-8">
              {/* Card 1: Mixer Blender */}
              <div className="relative w-1/3 max-w-[180px] aspect-[4/5] bg-white rounded-xl shadow-xl border border-gray-100 p-2 transform -rotate-6 hover:rotate-0 hover:scale-105 transition-all duration-300 z-10 cursor-pointer"
                   onClick={() => handleProductClick(products[20])}>
                <img 
                  src="https://images.unsplash.com/photo-1578643463396-0997cb5328c1?w=350&q=80" 
                  alt="Blender" 
                  className="w-full h-full object-cover rounded-lg"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-2 left-2 bg-black/75 text-white text-[9px] font-bold py-0.5 px-1.5 rounded">₹3,999</span>
              </div>

              {/* Card 2: Smart Watch Center stage */}
              <div className="relative w-2/5 max-w-[210px] aspect-[4/5] bg-white rounded-2xl shadow-2xl ring-4 ring-orange-500/10 p-2.5 transform scale-110 z-20 hover:scale-115 transition-all duration-300 cursor-pointer"
                   onClick={() => handleProductClick(products[0])}>
                <img 
                  src="https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=350&q=80" 
                  alt="Titan Watch" 
                  className="w-full h-full object-cover rounded-xl"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-2.5 right-2.5 bg-[#f28500] text-white text-[10px] font-bold py-1 px-2 rounded-full animate-bounce">Trending</span>
                <span className="absolute bottom-2.5 left-2.5 bg-black/75 text-white text-[10px] font-bold py-1 px-2 rounded">₹7,999</span>
              </div>

              {/* Card 3: Saree Fashion */}
              <div className="relative w-1/3 max-w-[180px] aspect-[4/5] bg-white rounded-xl shadow-xl border border-gray-100 p-2 transform rotate-6 hover:rotate-0 hover:scale-105 transition-all duration-300 z-10 cursor-pointer"
                   onClick={() => handleProductClick(products[11])}>
                <img 
                  src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=350&q=80" 
                  alt="Khadi apparel" 
                  className="w-full h-full object-cover rounded-lg"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-2 left-2 bg-black/75 text-white text-[9px] font-bold py-0.5 px-1.5 rounded">₹2,974</span>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* ==========================================
          2. CIRCULAR CATEGORIES ROW
          ==========================================
      */}
      <section className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-100 bg-white shadow-xs rounded-xl mt-4">
        <div className="flex justify-between items-center mb-8">
          <div className="text-left">
            <h2 className="text-xl sm:text-2xl font-black text-slate-955 uppercase tracking-tight font-display">Shop By Categories</h2>
            <TraditionalOrnamentalDivider />
            <p className="text-xs text-slate-500 mt-1">Explore verified local Indian industries &amp; craft guilds</p>
          </div>
          <button 
            onClick={() => { setFilters({ selectedCategoryId: null }); setView('products'); }}
            className="text-xs sm:text-sm font-bold text-[#f28500] hover:text-[#d47400] hover:underline transition flex items-center gap-1 shrink-0"
          >
            <span>View All Categories</span>
            <ArrowRight size={14} />
          </button>
        </div>

        {/* Outer circle */}
        <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-10 gap-6 justify-center">
          {categories.slice(0, 10).map((cat) => (
            <div 
              key={cat.id} 
              onClick={() => handleCategorySelect(cat.id)}
              className="flex flex-col items-center gap-2 cursor-pointer group select-none"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-slate-50 border border-slate-100 hover:border-[#f28500] hover:bg-orange-50/40 shadow-md group-hover:shadow-lg transition-all duration-300 flex items-center justify-center p-0.5 overflow-hidden">
                <img 
                  src={cat.imageUrl} 
                  alt={cat.name} 
                  className="w-full h-full object-cover rounded-full group-hover:scale-110 transition duration-300"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-[11px] sm:text-xs font-bold text-slate-700 text-center tracking-tight leading-tight group-hover:text-[#f28500] max-w-[90px] transition truncate">
                {cat.name.split(' & ')[0]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          3. FOUR-BENTO PROMO GRIDS SECTION
          ==========================================
      */}
      <section className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1: Best Deals */}
          <div className="bg-gradient-to-br from-[#fffbeb] to-[#fef3c7]/60 rounded-3xl p-6 flex flex-col justify-between border border-amber-200/50 relative overflow-hidden group hover:shadow-xl transition-all duration-300 text-left">
            <div className="absolute top-4 right-4 w-24 h-24 bg-amber-300/10 rounded-full blur-xl" />
            <div className="z-10 space-y-2">
              <span className="text-[10px] font-bold text-amber-700 bg-amber-100/80 py-1 px-2.5 rounded-full uppercase border border-amber-200/40">Best Deals</span>
              <h3 className="text-xl font-bold font-display text-gray-955">Up to 50% Off</h3>
              <p className="text-xs text-gray-650 max-w-[150px]">On top-selling premium Indian smartwatches.</p>
              <button 
                onClick={() => { setFilters({ sortBy: 'best-rating' }); setView('products'); }}
                className="bg-[#f28500] text-white font-bold text-xs py-1.5 px-4 rounded-xl hover:bg-orange-600 shadow-md shadow-orange-500/10 transition duration-300 cursor-pointer"
              >
                Shop Now
              </button>
            </div>
            {/* Watch floating bottom right */}
            <div className="self-end mt-4 transform translate-x-4 translate-y-2 group-hover:translate-y-0 group-hover:scale-105 transition-all duration-300 w-32 h-32 select-none">
              <img 
                src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=250&q=80" 
                alt="Watch" 
                className="w-full h-full object-contain filter drop-shadow-md rounded-lg"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Card 2: Bulk Orders */}
          <div className="bg-gradient-to-br from-[#f0fdf4] to-[#dcfce7]/60 rounded-3xl p-6 flex flex-col justify-between border border-emerald-200/45 relative overflow-hidden group hover:shadow-xl transition-all duration-300 text-left">
            <div className="absolute top-4 right-4 w-24 h-24 bg-emerald-300/10 rounded-full blur-xl" />
            <div className="z-10 space-y-2">
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100/80 py-1 px-2.5 rounded-full uppercase border border-emerald-200/40 font-semibold">Bulk Orders</span>
              <h3 className="text-xl font-bold font-display text-emerald-950">Corporate &amp; Wholesale</h3>
              <p className="text-xs text-gray-650 max-w-[190px]">Big volume savings directly for your enterprise registers.</p>
              <button 
                onClick={() => setView('contact')}
                className="bg-emerald-650 text-white font-bold text-xs py-1.5 px-4 rounded-xl hover:bg-emerald-750 shadow-md shadow-emerald-500/10 transition duration-300 cursor-pointer"
              >
                Get Best Quote
              </button>
            </div>
            {/* Box Stack image bottom right */}
            <div className="self-end mt-4 transform translate-y-3 group-hover:translate-y-1 transition text-emerald-800 font-black tracking-widest text-emerald-900/10 text-6xl">
              TATA
            </div>
          </div>

          {/* Card 3: New Launches */}
          <div className="bg-gradient-to-br from-[#fffaf5] to-[#ffe3cc]/50 rounded-3xl p-6 flex flex-col justify-between border border-orange-200/30 relative overflow-hidden group hover:shadow-xl transition-all duration-300 text-left">
            <div className="absolute top-4 right-4 w-24 h-24 bg-orange-300/10 rounded-full blur-xl" />
            <div className="z-10 space-y-2">
              <span className="text-[10px] font-bold text-orange-700 bg-orange-100 py-1 px-2.5 rounded-full uppercase border border-orange-200/30">New Launches</span>
              <h3 className="text-xl font-bold font-display text-orange-950 font-black">Weekly Releases</h3>
              <p className="text-xs text-slate-650 max-w-[170px]">Experience high fidelity acoustics from boAt, Wipro.</p>
              <button 
                onClick={() => { setFilters({ sortBy: 'newest' }); setView('products'); }}
                className="bg-[#f28500] text-white font-bold text-xs py-1.5 px-4 rounded-xl hover:bg-orange-600 shadow-md transition duration-300 cursor-pointer"
              >
                Explore Now
              </button>
            </div>
            {/* Headphones image bottom right */}
            <div className="self-end mt-4 transform translate-x-4 translate-y-2 group-hover:translate-y-0 group-hover:scale-105 transition-all duration-300 w-28 h-28 select-none">
              <img 
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=250&q=80" 
                alt="Headphones" 
                className="w-full h-full object-contain filter drop-shadow-md rounded-lg"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Card 4: Sell on IndianBrand */}
          <div className="bg-gradient-to-br from-[#021430] to-[#04285b] rounded-3xl p-6 flex flex-col justify-between border border-white/10 relative overflow-hidden group hover:shadow-xl transition-all duration-300 text-left text-white shadow-lg shadow-blue-950/20">
            <div className="absolute top-4 right-4 w-24 h-24 bg-[#f28500]/10 rounded-full blur-xl" />
            <div className="z-10 space-y-2">
              <span className="text-[10px] font-bold text-amber-300 bg-[#f28500]/20 py-1 px-2.5 rounded-full uppercase border border-amber-500/20">Grow With Us</span>
              <h3 className="text-xl font-bold font-display text-white">Sell Globally</h3>
              <p className="text-xs text-blue-200 max-w-[175px]">Register your factory, co-op or guild directly.</p>
              <button 
                onClick={() => { useStore.getState().setUserRole('seller'); setView('seller-dash'); }}
                className="bg-[#f28500] text-white font-bold text-xs py-1.5 px-4 rounded-xl hover:bg-orange-600 shadow-md shadow-orange-500/10 transition duration-300 cursor-pointer"
              >
                Register Now
              </button>
            </div>
            {/* Small icon outline */}
            <div className="self-end mt-4 text-[#f28500]/30 font-bold text-7xl transform select-none">
              🇮🇳
            </div>
          </div>
        </div>
      </section>
          {/* ==========================================
          4. TRENDING PRODUCTS (LIVE FROM 100 RECORDS)
          ==========================================
      */}
      <section className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <div className="text-left">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 uppercase tracking-tight font-display flex items-center gap-2">
              <TrendingUp className="text-[#f28500]" />
              <span>Trending Products</span>
            </h2>
            <TraditionalOrnamentalDivider />
            <p className="text-xs text-slate-500 mt-1">High-selling certified favorites of nationwide buyers</p>
          </div>
          <button 
            onClick={() => { setFilters({ minimumRating: 4 }); setView('products'); }}
            className="text-xs sm:text-sm font-bold text-[#f28500] hover:text-[#d47400] hover:underline transition flex items-center gap-1 shrink-0"
          >
            <span>View All Products</span>
            <ArrowRight size={14} />
          </button>
        </div>

        {/* 8 GRID CARDS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {trendingProducts.map((p) => {
            const isWish = isInWishlist(p.id);
            return (
              <div 
                key={p.id}
                className="premium-card p-3 sm:p-4 relative flex flex-col justify-between group cursor-pointer"
              >
                {/* Wishlist triggers absolute */}
                <button 
                  onClick={(e) => { e.stopPropagation(); toggleWishlist(p.id); }}
                  className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/95 border border-slate-100 flex items-center justify-center text-slate-400 hover:text-red-600 hover:scale-110 active:scale-95 transition"
                >
                  <Heart size={16} fill={isWish ? '#dc2626' : 'none'} className={isWish ? 'text-red-600' : ''} />
                </button>

                {/* Offer tag */}
                {p.discountPercent > 0 && (
                   <span className="absolute top-4 left-4 z-10 bg-rose-500 text-white text-[10px] font-bold py-0.5 px-2 rounded-full shadow-sm">
                    -{p.discountPercent}%
                  </span>
                )}

                {/* Card click handler wraps body */}
                <div onClick={() => handleProductClick(p)} className="space-y-3">
                  {/* Photo container */}
                  <div className="w-full aspect-square bg-slate-50 rounded-lg overflow-hidden relative">
                    <img 
                      src={p.images[0]} 
                      alt={p.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Brand and category mini label */}
                  <div className="flex justify-between items-center text-[10px] text-slate-400 font-sans">
                    <span className="font-bold text-orange-600 uppercase truncate max-w-[80px]">{p.brandName}</span>
                    <span className="truncate max-w-[80px]">{p.categoryName.split(' ')[0]}</span>
                  </div>

                  {/* Product title */}
                  <h4 className="text-xs sm:text-sm font-bold text-slate-800 line-clamp-2 text-left min-h-[36px]">
                    {p.name}
                  </h4>

                  {/* Rating line */}
                  <div className="flex items-center gap-1.5 text-left">
                    <div className="flex text-amber-500">
                      <Star size={12} fill="currentColor" />
                    </div>
                    <span className="text-[11px] font-bold text-slate-600">{p.rating.toFixed(1)}</span>
                    <span className="text-[10px] text-slate-400">({p.reviewsCount})</span>
                  </div>

                  {/* Price Block */}
                  <div className="flex items-baseline gap-2 pt-1">
                    <span className="text-sm sm:text-base font-black text-slate-900">₹{p.currentPrice.toLocaleString('en-IN')}</span>
                    {p.discountPercent > 0 && (
                      <span className="text-xs text-slate-400 line-through">₹{p.originalPrice.toLocaleString('en-IN')}</span>
                    )}
                  </div>
                </div>

                {/* Actions overlay panel */}
                <div className="pt-3.5 border-t border-slate-100/50 mt-3.5 w-full flex items-center justify-between gap-1.5">
                  <button 
                    onClick={() => handleProductClick(p)}
                    className="text-[10px] sm:text-xs font-bold text-slate-500 hover:text-black py-1.5 px-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 transition shrink-0"
                  >
                    Quick View
                  </button>
                  <button 
                    onClick={(e) => { 
                      e.stopPropagation(); 
                      addToCart(p, 1, p.variants.colors[0], p.variants.sizes[0]); 
                    }}
                    className="flex-grow bg-[#021430] hover:bg-[#f28500] text-white text-[10px] sm:text-xs font-bold py-1.5 px-2 rounded-lg transition text-center shrink-0 cursor-pointer"
                  >
                    Add to Cart
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      </section>

      {/* ==========================================
          5. TOP BRANDS SCROLLER
          ==========================================
      */}
      <section className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 border-t border-slate-100">
        <div className="text-center space-y-2 mb-10">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 uppercase tracking-tight font-display">Featured Swadeshi Brands</h2>
          <TraditionalOrnamentalDivider centered={true} />
          <p className="text-xs text-slate-500">Connecting elite manufacturers across the geography of India</p>
        </div>

        {/* Scroll Bar of logos */}
        <div className="flex items-center gap-6 overflow-x-auto no-scrollbar py-2 justify-between">
          {brands.slice(0, 10).map((br) => (
            <div 
              key={br.id}
              onClick={() => { setFilters({ selectedBrandId: br.id }); setView('products'); }}
              className="bg-white px-6 py-4 rounded-xl border border-slate-100 hover:border-[#f28500] hover:shadow-md transition duration-300 shrink-0 flex items-center gap-3 cursor-pointer min-w-[170px]"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#f28500] to-orange-600 text-white font-extrabold flex items-center justify-center font-display shadow-sm shadow-orange-500/10 shrink-0">
                {br.logoUrl}
              </div>
              <div className="text-left">
                <p className="text-xs font-bold text-slate-800">{br.name.split(' ')[0]}</p>
                <p className="text-[9px] text-slate-400 truncate max-w-[100px]">{br.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          6. TESTIMONIALS SECTION
          ==========================================
      */}
      <section className="bg-gradient-to-tr from-[#021430] to-[#04285b] py-16 px-4 sm:px-6 lg:px-8 text-white rounded-3xl max-w-7xl mx-auto my-12 relative overflow-hidden">
        <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-[#f28500]/10 rounded-full blur-3xl" />
        
        <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
          <Award className="text-[#f28500] mx-auto animate-bounce" size={40} />
          
          <div className="space-y-4">
            <p className="text-lg sm:text-2xl font-display font-medium leading-relaxed italic text-slate-100">
              "IndianBrand.in gave our small woodcraft cooperative in Channapatna access to premium buyers in Maharashtra and Karnataka we could never reach otherwise. Their transparent payment schedule has transformed 40 artisan families."
            </p>
            <div>
              <p className="font-bold text-orange-400 text-sm">Shri Ramesh Gowda</p>
              <p className="text-[10px] text-gray-400 font-mono tracking-wider uppercase">Channapatna Wooden Toy Crafts Guild - Board Member</p>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-8 max-w-lg mx-auto">
            <div>
              <p className="text-xl sm:text-2xl font-black text-white font-display">2.5L+</p>
              <p className="text-[9px] text-gray-400 uppercase tracking-widest font-mono">Indian Families Served</p>
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-black text-white font-display">12,000+</p>
              <p className="text-[9px] text-gray-400 uppercase tracking-widest font-mono">Artisans &amp; Factories</p>
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-black text-white font-display">₹150Cr+</p>
              <p className="text-[9px] text-gray-400 uppercase tracking-widest font-mono">Welfare Capital Disbursed</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
