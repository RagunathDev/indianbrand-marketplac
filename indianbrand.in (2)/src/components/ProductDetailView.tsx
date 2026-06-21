import React, { useState, useMemo } from 'react';
import { useStore } from '../store';
import { products, generateReviewsForProduct } from '../mockData';
import { 
  ArrowLeft, 
  Star, 
  Heart, 
  ShoppingCart, 
  Check, 
  Truck, 
  RotateCcw, 
  ShieldAlert, 
  ChevronRight,
  Share2,
  Gift,
  ThumbsUp
} from 'lucide-react';

export default function ProductDetailView() {
  const { 
    selectedProduct, 
    setView, 
    addToCart, 
    toggleWishlist, 
    isInWishlist,
    setSelectedProduct
  } = useStore();

  if (!selectedProduct) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center text-gray-500">
        <p>No product selected. Please navigate from the main catalog.</p>
        <button onClick={() => setView('products')} className="mt-4 bg-[#f28500] text-white px-6 py-2 rounded">
          Back to Catalog
        </button>
      </div>
    );
  }

  // Gallery slider logic
  const [activeImage, setActiveImage] = useState(selectedProduct.images[0]);
  const [selectedColor, setSelectedColor] = useState(selectedProduct.variants.colors[0] || 'Default');
  const [selectedSize, setSelectedSize] = useState(selectedProduct.variants.sizes[0] || 'Standard');
  const [qty, setQty] = useState(1);
  const [wishActioned, setWishActioned] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Frequently Bought Together Bundle setup
  // Pick two random items from the catalog that are not the current item
  const bundleItems = useMemo(() => {
    return products
      .filter(p => p.id !== selectedProduct.id)
      .slice(2, 4);
  }, [selectedProduct.id]);

  const [bundleChecked, setBundleChecked] = useState(true);

  // Similar Products from same category
  const similarProducts = useMemo(() => {
    return products
      .filter(p => p.categoryId === selectedProduct.categoryId && p.id !== selectedProduct.id)
      .slice(0, 4);
  }, [selectedProduct.categoryId, selectedProduct.id]);

  // Generate dynamic reviews specific to this product
  const productReviews = useMemo(() => {
    return generateReviewsForProduct(selectedProduct.id, Math.round(selectedProduct.rating));
  }, [selectedProduct.id, selectedProduct.rating]);

  const totalBundlePrice = selectedProduct.currentPrice + bundleItems.reduce((acc, item) => acc + item.currentPrice, 0);
  const discountedBundlePrice = Math.round(totalBundlePrice * 0.9); // flat 10% bundle saving!

  const handleShare = () => {
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleBuyNow = () => {
    // Add current product
    addToCart(selectedProduct, qty, selectedColor, selectedSize);
    
    // Add bundle items if bundle was checked
    if (bundleChecked) {
      bundleItems.forEach((bi) => {
        addToCart(bi, 1, bi.variants.colors[0], bi.variants.sizes[0]);
      });
    }
    
    setView('cart');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addCurrentToCart = () => {
    addToCart(selectedProduct, qty, selectedColor, selectedSize);
    
    // Smooth custom visual feedback alert
    setWishActioned(true);
    setTimeout(() => setWishActioned(false), 2500);
  };

  const isWish = isInWishlist(selectedProduct.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* 1. BACK TO HOME/PRODUCTS LINK */}
      <div className="flex items-center justify-between pb-6 border-b border-gray-100 mb-8">
        <button 
          onClick={() => setView('products')}
          className="flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-black transition"
        >
          <ArrowLeft size={14} />
          <span>Back to Catalog Directory</span>
        </button>
        <span className="text-xs text-gray-400 font-mono">ID: {selectedProduct.id}</span>
      </div>

      {/* 2. CORE LAYOUT ROW: GALLERY LEFT | DETAILS RIGHT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
        
        {/* ==========================================
            A. GALLERY CONTROLLER (LEFT - 5 COLS)
            ==========================================
        */}
        <div className="lg:col-span-5 space-y-4">
          <div className="zoom-container aspect-square bg-[#f9f9f6] rounded-2xl border border-gray-100 flex items-center justify-center p-4 relative shadow-sm">
            <img 
              src={activeImage} 
              alt={selectedProduct.name} 
              className="zoom-image w-full h-full object-cover rounded-xl"
              referrerPolicy="no-referrer"
            />
            {selectedProduct.discountPercent > 0 && (
              <span className="absolute top-4 left-4 bg-red-500 text-white text-[10px] font-mono font-bold py-1 px-2.5 rounded-full uppercase">
                Save {selectedProduct.discountPercent}%
              </span>
            )}
          </div>

          {/* Multiple Thumbnails lists */}
          <div className="grid grid-cols-4 gap-3 select-none">
            {selectedProduct.images.map((img, i) => (
              <div 
                key={i}
                onClick={() => setActiveImage(img)}
                className={`aspect-square rounded-lg bg-[#f9f9f6] border-2 cursor-pointer overflow-hidden p-1 transition-all ${activeImage === img ? 'border-[#f28500] ring-1 ring-orange-200' : 'border-gray-100 hover:border-gray-300'}`}
              >
                <img src={img} alt="Thumb" className="w-full h-full object-cover rounded" referrerPolicy="no-referrer" />
              </div>
            ))}
          </div>
        </div>

        {/* ==========================================
            B. PRODUCT ATTRIBUTES & DESCRIPTION (RIGHT - 7 COLS)
            ==========================================
        */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-3">
            {/* Meta category details */}
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="bg-[#021430] text-orange-400 text-[10px] font-bold font-mono tracking-widest uppercase py-1 px-3 rounded-md">
                {selectedProduct.brandName} Verified
              </span>
              <span className="text-gray-300">|</span>
              <span className="text-xs font-bold text-gray-500 uppercase">{selectedProduct.categoryName}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">
              {selectedProduct.name}
            </h1>

            {/* Micro rating stats */}
            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex items-center gap-1">
                <div className="flex text-amber-500">
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" className="opacity-30" />
                </div>
                <span className="text-sm font-bold text-gray-800 ml-1">{selectedProduct.rating.toFixed(1)} Out of 5</span>
              </div>
              <span className="text-gray-300">•</span>
              <button className="text-xs font-bold text-[#f28500] hover:underline">
                {selectedProduct.reviewsCount} Customer Reviews
              </button>
              <span className="text-gray-300">•</span>
              <span className="text-xs bg-green-50 text-green-700 py-1 px-2 rounded-full font-bold">Verified Buyer Approved</span>
            </div>
          </div>

          <div className="p-4 bg-orange-50/40 rounded-xl border border-orange-100/30 flex items-center justify-between gap-6">
            <div className="space-y-1">
              <p className="text-[10px] text-gray-400 uppercase font-mono">Special Swadeshi Price</p>
              <div className="flex items-baseline gap-2.5 col-span-1">
                <span className="text-2xl sm:text-3xl font-black text-[#021430]">₹{selectedProduct.currentPrice.toLocaleString('en-IN')}</span>
                {selectedProduct.discountPercent > 0 && (
                  <span className="text-sm text-gray-400 line-through">MRP: ₹{selectedProduct.originalPrice.toLocaleString('en-IN')}</span>
                )}
              </div>
              <p className="text-[10px] text-green-600 font-bold">Inclusive of all localGST taxes &amp; duties</p>
            </div>
            
            {/* Stock indicator badge */}
            <div className="text-right space-y-1.5">
              <span className={`inline-block py-1 px-2.5 rounded-full text-[10px] font-bold ${selectedProduct.stock > 10 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700 animate-pulse'}`}>
                {selectedProduct.stock > 10 ? `In Stock (${selectedProduct.stock} Left)` : `Critical Stock: Just ${selectedProduct.stock} left`}
              </span>
              <p className="text-[10px] text-gray-400 font-sans">Ships within 24 hours</p>
            </div>
          </div>

          {/* Description brief */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-gray-800 uppercase tracking-widest font-mono">Commercial Summary</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              {selectedProduct.longDescription}
            </p>
          </div>

          {/* COLOR SELECTORS */}
          <div className="space-y-2.5">
            <span className="text-xs font-bold text-gray-800 uppercase tracking-widest font-mono">Select Color Variant: <span className="font-sans font-bold text-[#f28500]">{selectedColor}</span></span>
            <div className="flex gap-2">
              {selectedProduct.variants.colors.map((color) => (
                <button 
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`text-xs py-1.5 px-3 rounded-lg border-2 font-bold transition ${selectedColor === color ? 'border-[#f28500] bg-orange-50 text-[#f28500]' : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'}`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* SIZE SELECTORS */}
          <div className="space-y-2.5">
            <span className="text-xs font-bold text-gray-800 uppercase tracking-widest font-mono">Select Size/Dimension: <span className="font-sans font-bold text-[#f28500]">{selectedSize}</span></span>
            <div className="flex gap-2">
              {selectedProduct.variants.sizes.map((size) => (
                <button 
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`text-xs py-1.5 px-3.5 rounded-lg border-2 font-bold transition ${selectedSize === size ? 'border-[#f28500] bg-orange-50 text-[#f28500]' : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* QTY COUNTERS AND PRIMARY CALL TO ACTION BUTTON BAR */}
          <div className="flex items-center gap-4 flex-wrap pt-4">
            <div className="space-y-1 text-left">
              <span className="block text-[10px] text-gray-400 uppercase tracking-wider font-mono">Quantity</span>
              <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden shrink-0 bg-white shadow-sm">
                <button 
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="px-3 py-2 text-gray-500 hover:bg-gray-100 font-bold transition text-sm"
                >
                  -
                </button>
                <span className="px-4 py-2 text-xs font-mono font-bold text-[#021430]">{qty}</span>
                <button 
                  onClick={() => setQty(Math.min(selectedProduct.stock, qty + 1))}
                  className="px-3 py-2 text-gray-500 hover:bg-gray-100 font-bold transition text-sm"
                >
                  +
                </button>
              </div>
            </div>

            <div className="flex-grow flex items-end gap-3 min-w-[280px]">
              {/* Add to Cart button */}
              <button 
                onClick={addCurrentToCart}
                disabled={selectedProduct.stock <= 0}
                className={`flex-1 font-bold text-sm py-3 px-6 rounded-lg text-white transition flex items-center justify-center gap-2 cursor-pointer shadow-md ${selectedProduct.stock > 0 ? 'bg-gray-900 hover:bg-gray-800' : 'bg-gray-200 cursor-not-allowed text-gray-400'}`}
              >
                <ShoppingCart size={16} />
                <span>Add to Cart</span>
              </button>

              {/* Buy Now button */}
              <button 
                onClick={handleBuyNow}
                disabled={selectedProduct.stock <= 0}
                className={`flex-1 font-bold text-sm py-3 px-6 rounded-lg text-white transition cursor-pointer shadow-lg ${selectedProduct.stock > 0 ? 'bg-[#f28500] hover:bg-orange-600 shadow-orange-500/10' : 'bg-gray-200 cursor-not-allowed text-gray-400'}`}
              >
                Buy Now
              </button>
            </div>
          </div>

          {/* Visual Add alert */}
          {wishActioned && (
            <div className="p-3 bg-green-500 text-white rounded-lg text-center text-xs font-bold flex items-center justify-center gap-1.5 animate-pulse">
              <Check size={14} /> Item successfully packed inside shopping cart!
            </div>
          )}

          {/* Share/Wishlist micro row */}
          <div className="flex items-center gap-6 pt-2 border-t border-gray-100">
            <button 
              onClick={() => toggleWishlist(selectedProduct.id)}
              className="flex items-center gap-1.5 text-xs font-bold text-gray-600 hover:text-red-500 transition"
            >
              <Heart size={14} fill={isWish ? '#dc2626' : 'none'} className={isWish ? 'text-red-600' : ''} />
              <span>{isWish ? 'Wishlisted' : 'Add to Wishlist'}</span>
            </button>
            <button 
              onClick={handleShare}
              className="flex items-center gap-1.5 text-xs font-bold text-gray-600 hover:text-orange-500 transition"
            >
              <Share2 size={14} />
              <span>{copiedLink ? 'Link Copied!' : 'Share Product'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-gray-100 pt-6">
            <div className="flex gap-2 text-left">
              <Truck size={20} className="text-[#f28500] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-gray-800">Pan-India Cargo</p>
                <p className="text-[10px] text-gray-400 leading-normal">Fast, reliable post tracking across all state terminals.</p>
              </div>
            </div>
            <div className="flex gap-2 text-left">
              <RotateCcw size={20} className="text-[#f28500] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-gray-800">7 Days Easy Return</p>
                <p className="text-[10px] text-gray-400 leading-normal">Hassle-free dynamic refunds direct to UPI wallets.</p>
              </div>
            </div>
            <div className="flex gap-2 text-left">
              <ShieldAlert size={20} className="text-[#f28500] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-gray-800">Manufacturer Direct</p>
                <p className="text-[10px] text-gray-400 leading-normal">Official verified origin seal with tax logs.</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ==========================================
          C. MULTI-TABS SPECS SHEET & REVIEWS
          ==========================================
      */}
      <section className="mt-16 pt-12 border-t border-gray-100 text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Specifications Panel (LEFT - 6 COLS) */}
          <div className="lg:col-span-6 space-y-4">
            <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2 flex items-center gap-2">
              <span className="h-4 w-1 bg-[#f28500] rounded" />
              <span>Technical Specifications</span>
            </h3>
            <div className="rounded-xl border border-gray-100 bg-white overflow-hidden shadow-xs">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-gray-50 text-gray-500 border-b border-gray-100 font-mono tracking-widest uppercase">
                    <th className="px-4 py-2.5 text-left font-semibold">Parameter</th>
                    <th className="px-4 py-2.5 text-left font-semibold">Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {selectedProduct.specifications.map((spec, s) => (
                    <tr key={s} className="hover:bg-gray-50/50">
                      <td className="px-4 py-3 font-bold text-gray-600">{spec.label}</td>
                      <td className="px-4 py-3 text-gray-800 font-medium">{spec.value}</td>
                    </tr>
                  ))}
                  <tr className="hover:bg-gray-50/50">
                    <td className="px-4 py-3 font-bold text-gray-600">Fulfillment Hub</td>
                    <td className="px-4 py-3 text-gray-800 font-medium">{selectedProduct.sellerName} Warehouse</td>
                  </tr>
                  <tr className="hover:bg-gray-50/50">
                    <td className="px-4 py-3 font-bold text-gray-600">Product Authenticity</td>
                    <td className="px-4 py-3 text-green-700 font-bold flex items-center gap-1">
                      <Check size={12} /> Sourced in India
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* REVIEWS LOG (RIGHT - 6 COLS) */}
          <div className="lg:col-span-6 space-y-4">
            <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2 flex items-center gap-2">
              <span className="h-4 w-1 bg-[#f28500] rounded" />
              <span>Customer Reviews ({productReviews.length})</span>
            </h3>
            
            {/* Reviews list scrollable container */}
            <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2">
              {productReviews.map((rev) => (
                <div key={rev.id} className="bg-white p-4 rounded-xl border border-gray-100 space-y-2.5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <img src={rev.avatar} alt="User" className="w-8 h-8 rounded-full object-cover border border-gray-100" referrerPolicy="no-referrer" />
                      <div>
                        <p className="text-xs font-bold text-gray-800">{rev.customerName}</p>
                        <p className="text-[10px] text-gray-400 font-mono">{rev.reviewDate}</p>
                      </div>
                    </div>
                    <div className="flex text-amber-500">
                      {Array.from({ length: rev.rating }).map((_, rIdx) => (
                        <Star key={rIdx} size={11} fill="currentColor" />
                      ))}
                    </div>
                  </div>
                  
                  <p className="text-xs text-gray-600 leading-relaxed italic">{rev.comment}</p>
                  
                  <div className="flex items-center justify-between text-[10px] text-gray-400">
                    <span className="text-green-600 font-bold flex items-center gap-0.5">
                      <Check size={11} /> Verified Purchase
                    </span>
                    <button className="flex items-center gap-1 hover:text-[#f28500] transition">
                      <ThumbsUp size={11} />
                      <span>Helpful ({rev.likesCount})</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ==========================================
          D. FREQUENTLY BOUGHT TOGETHER BUNDLE
          ==========================================
      */}
      {bundleItems.length > 0 && (
        <section className="bg-orange-50/20 rounded-2xl border border-orange-100/30 p-6 sm:p-8 mt-16 text-left relative overflow-hidden">
          <div className="absolute top-0 right-0 p-3 bg-[#f28500]/10 text-[#f28500] text-xs font-bold rounded-bl-xl uppercase tracking-widest flex items-center gap-1">
            <Gift size={13} /> Custom Bundle Deal
          </div>

          <p className="text-sm font-extrabold text-[#021430] uppercase tracking-wide mb-6">Frequently Bought Together (Save 10% on bundle checkout)</p>
          
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            
            {/* Visual product line + plus sign + item details */}
            <div className="flex items-center gap-4 sm:gap-6 flex-wrap justify-center">
              
              {/* Main product thumbnail */}
              <div className="flex items-center gap-3">
                <input 
                  type="checkbox" 
                  checked={bundleChecked} 
                  onChange={(e) => setBundleChecked(e.target.checked)}
                  className="rounded text-[#f18500] accent-[#f28500] cursor-pointer h-4 w-4" 
                />
                <div className="w-14 h-14 bg-white border border-gray-100 rounded-lg overflow-hidden shrink-0">
                  <img src={selectedProduct.images[0]} alt="Current" className="w-full h-full object-cover" />
                </div>
                <div className="text-xs max-w-[150px]">
                  <p className="font-bold text-gray-800 truncate">{selectedProduct.name}</p>
                  <p className="text-gray-400">This Item: ₹{selectedProduct.currentPrice}</p>
                </div>
              </div>

              <span className="text-gray-400 font-bold font-sans text-xl">+</span>

              {/* Bundle list */}
              {bundleItems.map((item, idx) => (
                <React.Fragment key={item.id}>
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 bg-white border border-gray-100 rounded-lg overflow-hidden shrink-0">
                      <img src={item.images[0]} alt="Bundle product" className="w-full h-full object-cover" />
                    </div>
                    <div className="text-xs max-w-[150px]">
                      <p className="font-bold text-gray-700 truncate">{item.name}</p>
                      <p className="text-gray-400">Special: ₹{item.currentPrice}</p>
                    </div>
                  </div>
                  {idx === 0 && <span className="text-gray-400 font-bold font-sans text-xl">+</span>}
                </React.Fragment>
              ))}

            </div>

            {/* Buying triggers and pricing totals */}
            <div className="bg-white py-4 px-6 rounded-xl border border-gray-100 space-y-2 lg:text-right min-w-[240px] text-left">
              <p className="text-xs font-semibold text-gray-500">Combined Bundle Price:</p>
              {bundleChecked ? (
                <>
                  <div className="flex lg:justify-end items-baseline gap-2">
                    <span className="text-xl font-black text-green-700">₹{discountedBundlePrice.toLocaleString('en-IN')}</span>
                    <span className="text-xs text-gray-400 line-through">₹{totalBundlePrice.toLocaleString('en-IN')}</span>
                  </div>
                  <p className="text-[10px] text-green-600 font-bold mb-3">You save flat 10% (Save ₹{(totalBundlePrice - discountedBundlePrice).toLocaleString('en-IN')})</p>
                </>
              ) : (
                <div className="flex lg:justify-end items-baseline gap-2 pb-3">
                  <span className="text-xl font-black text-gray-800">₹{selectedProduct.currentPrice.toLocaleString('en-IN')}</span>
                </div>
              )}
              <button 
                onClick={handleBuyNow}
                className="w-full bg-[#f28500] hover:bg-orange-600 text-white text-xs font-bold py-2 px-4 rounded-lg transition text-center shadow"
              >
                {bundleChecked ? 'Buy Triple Bundle Now' : 'Buy Only This Item'}
              </button>
            </div>

          </div>
        </section>
      )}

      {/* ==========================================
          E. SIMILAR PRODUCTS
          ==========================================
      */}
      {similarProducts.length > 0 && (
        <section className="mt-16 text-left">
          <div className="border-b border-gray-100 pb-3 mb-6">
            <h3 className="text-lg font-bold text-gray-900 font-display uppercase tracking-tight">Similar Swadeshi Alternatives</h3>
            <p className="text-[11px] text-gray-500 mt-0.5">Under verified origin clusters tags</p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {similarProducts.map((p) => (
              <div 
                key={p.id}
                onClick={() => { setSelectedProduct(p); setActiveImage(p.images[0]); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="premium-card p-3.5 flex flex-col justify-between cursor-pointer group"
              >
                <div className="w-full aspect-square rounded-lg bg-gray-50 overflow-hidden mb-2">
                  <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition" />
                </div>
                <div className="space-y-1.5 text-left">
                  <p className="text-[9px] font-bold text-[#f28500] uppercase truncate">{p.brandName}</p>
                  <h4 className="text-xs font-bold text-gray-800 line-clamp-1 truncate">{p.name}</h4>
                  <p className="text-xs font-bold text-[#021430]">₹{p.currentPrice.toLocaleString('en-IN')}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
