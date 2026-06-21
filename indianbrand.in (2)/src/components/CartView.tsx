import React, { useState } from 'react';
import { useStore } from '../store';
import { 
  Trash2, 
  ArrowLeft, 
  ShoppingCart, 
  Check, 
  HelpCircle, 
  Ticket,
  Percent,
  X
} from 'lucide-react';

export default function CartView() {
  const { 
    cart, 
    removeFromCart, 
    updateQuantity, 
    setView, 
    appliedCoupon, 
    applyCoupon, 
    removeCoupon 
  } = useStore();

  const [promoCode, setPromoCode] = useState('');
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState(false);

  // Compute checkout aggregates
  const rawSubtotal = cart.reduce((sum, item) => sum + item.product.currentPrice * item.quantity, 0);
  const couponSavings = appliedCoupon ? Math.round(rawSubtotal * (appliedCoupon.discountPercent / 100)) : 0;
  const shippingCharge = rawSubtotal > 2000 ? 0 : rawSubtotal > 0 ? 150 : 0;
  const standardGST = Math.round((rawSubtotal - couponSavings) * 0.18); // 18% standard GST tax
  const checkoutTotal = rawSubtotal - couponSavings + shippingCharge + standardGST;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoCode.trim()) return;
    
    const isApplied = applyCoupon(promoCode);
    if (isApplied) {
      setPromoSuccess(true);
      setPromoError('');
      setPromoCode('');
      setTimeout(() => setPromoSuccess(false), 3000);
    } else {
      setPromoError('Invalid coupon code. Try "SWADESHI" or "JAIHIND"!');
    }
  };

  const handleProcedCheckout = () => {
    setView('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* 1. SECTION INTRO */}
      <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-8">
        <div className="text-left">
          <h1 className="text-2xl font-black text-[#021430] uppercase tracking-tight font-display flex items-center gap-2">
            <ShoppingCart className="text-[#f28500]" />
            <span>Shopping Cart Basket</span>
          </h1>
          <p className="text-xs text-gray-400 mt-0.5">Please review selected swadeshi listings before secure payment channels</p>
        </div>
        <button 
          onClick={() => setView('products')}
          className="flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-black transition"
        >
          <ArrowLeft size={13} />
          <span>Continue Sourcing</span>
        </button>
      </div>

      {/* 2. CORE LAYOUT COLS: LIST LEFT | SUMS BOX RIGHT */}
      {cart.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center space-y-4 shadow-sm max-w-2xl mx-auto">
          <ShoppingCart size={48} className="text-gray-300 mx-auto" />
          <h3 className="text-lg font-bold text-gray-700">Your Basket is Empty</h3>
          <p className="text-xs text-gray-400 max-w-md mx-auto leading-relaxed">
            No active orders holding. Explore our 100+ verified manufacturer catalogs to unlock direct factory prices.
          </p>
          <button 
            onClick={() => setView('products')}
            className="bg-[#f28500] hover:bg-orange-600 text-white font-bold text-xs py-2.5 px-6 rounded-lg transition"
          >
            Back to Swadeshi catalog
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* List of items (LEFT - 8 COLS) */}
          <div className="lg:col-span-8 space-y-4">
            <div className="bg-white rounded-xl border border-gray-100 divide-y divide-gray-100 overflow-hidden shadow-xs">
              {cart.map((item) => (
                <div key={item.id} className="p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-left">
                  
                  {/* Photo & description */}
                  <div className="flex gap-4 items-center">
                    <div className="w-16 h-16 bg-gray-50 rounded-lg border border-gray-100 overflow-hidden shrink-0">
                      <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-[#f28500] uppercase tracking-wide">{item.product.brandName}</p>
                      <h4 className="text-xs sm:text-sm font-bold text-gray-900 line-clamp-1 max-w-[300px]">{item.product.name}</h4>
                      <div className="flex gap-2 text-[10px] text-gray-400 font-semibold">
                        <span>Color: <span className="text-gray-700">{item.selectedColor || 'Default'}</span></span>
                        <span>•</span>
                        <span>Size: <span className="text-gray-700">{item.selectedSize || 'Standard'}</span></span>
                      </div>
                    </div>
                  </div>

                  {/* Quantity adjusts, prices and deletion buttons */}
                  <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
                    {/* Counter */}
                    <div className="flex items-center border border-gray-200 rounded bg-white">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-2 py-1 text-gray-500 hover:bg-gray-50 font-bold transition text-xs"
                      >
                        -
                      </button>
                      <span className="px-3 text-xs font-mono font-bold text-gray-800">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-2 py-1 text-gray-500 hover:bg-gray-50 font-bold transition text-xs"
                      >
                        +
                      </button>
                    </div>

                    {/* Pricing */}
                    <div className="text-right min-w-[80px]">
                      <p className="text-xs font-bold text-gray-900">₹{(item.product.currentPrice * item.quantity).toLocaleString('en-IN')}</p>
                      {item.quantity > 1 && (
                        <p className="text-[9px] text-gray-400 font-mono">₹{item.product.currentPrice} ea</p>
                      )}
                    </div>

                    {/* Delete absolute */}
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray-400 hover:text-red-500 hover:scale-105 active:scale-95 transition"
                      title="Remove product"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                </div>
              ))}
            </div>

            {/* Quick Sourcing Promos box */}
            <div className="bg-orange-50/20 rounded-xl border border-orange-100/30 p-4 text-xs text-gray-600 flex items-center justify-between leading-normal">
              <div className="flex items-center gap-2">
                <Ticket className="text-[#f28500]" size={16} />
                <span>Have a discount coupon? Try applying <span className="font-bold text-[#f28500] bg-orange-100/50 py-0.5 px-1.5 rounded">SWADESHI</span> for 15% Savings!</span>
              </div>
            </div>
          </div>

          {/* Checkout pricing sum column (RIGHT - 4 COLS) */}
          <div className="lg:col-span-4 space-y-6 text-left">
            {/* Promo code entry */}
            <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm space-y-3">
              <p className="text-xs font-bold text-[#021430] uppercase tracking-wide font-mono">Enter Promo Code</p>
              
              {appliedCoupon ? (
                <div className="p-3 bg-green-50 rounded-lg border border-green-100 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-green-700">
                    <Percent size={14} />
                    <div>
                      <p className="text-xs font-bold font-mono">{appliedCoupon.code}</p>
                      <p className="text-[9px] text-green-600">{appliedCoupon.discountPercent}% Savings Applied</p>
                    </div>
                  </div>
                  <button onClick={removeCoupon} className="text-green-700 hover:text-red-600">
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="e.g. SWADESHI" 
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="flex-grow text-xs uppercase font-semibold px-3 py-2 bg-gray-50 border border-gray-100 rounded-lg outline-none focus:bg-white focus:border-[#f28500]"
                  />
                  <button type="submit" className="bg-[#021430] hover:bg-[#f28500] text-white font-bold text-xs px-4 py-2 rounded-lg transition shrink-0">
                    Apply
                  </button>
                </form>
              )}

              {promoError && <p className="text-[9px] text-red-500 font-bold">{promoError}</p>}
              {promoSuccess && <p className="text-[9px] text-green-600 font-bold flex items-center gap-0.5"><Check size={10} /> Coupon successfully integrated!</p>}
            </div>

            {/* Sum invoice */}
            <div className="bg-white rounded-xl border border-[#021430]/10 p-6 shadow-sm space-y-4">
              <h3 className="text-md font-bold text-[#021430] border-b border-gray-50 pb-2 flex items-center justify-between">
                <span>Order pricing breakdown</span>
                <span className="text-xs font-mono text-gray-400 font-semibold">Rupee (INR)</span>
              </h3>

              <div className="space-y-3.5 text-xs text-gray-600 font-semibold">
                <div className="flex justify-between">
                  <span className="text-gray-400">Items Subtotal</span>
                  <span className="text-gray-800">₹{rawSubtotal.toLocaleString('en-IN')}</span>
                </div>
                
                {couponSavings > 0 && (
                  <div className="flex justify-between text-green-700 font-bold">
                    <span>Coupon Discount</span>
                    <span>-₹{couponSavings.toLocaleString('en-IN')}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span className="text-gray-400">Integrated GST Tax (18% Standard)</span>
                  <span className="text-gray-800">₹{standardGST.toLocaleString('en-IN')}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-400">Sourced Cargo Handling</span>
                  <span className="text-gray-800">
                    {shippingCharge === 0 ? <span className="text-green-600 font-bold">FREE Delivery</span> : `₹${shippingCharge}`}
                  </span>
                </div>

                {workingOrderLimit(rawSubtotal) && (
                  <p className="text-[9px] text-[#f28500] bg-orange-50 font-bold p-1.5 rounded border border-orange-100/40">
                    💡 Spend ₹{(2000 - rawSubtotal).toLocaleString('en-IN')} more to unlock complete FREE shipping!
                  </p>
                )}

                <div className="border-t border-gray-100 pt-4 flex justify-between text-base font-black text-gray-900">
                  <span>Net Total</span>
                  <span className="text-[#021430] text-lg">₹{checkoutTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button 
                onClick={handleProcedCheckout}
                disabled={cart.length === 0}
                className="w-full bg-[#f28500] hover:bg-orange-600 active:scale-[0.98] cursor-pointer text-white font-bold text-sm py-3.5 px-6 rounded-lg transition text-center shadow-lg shadow-orange-500/10"
              >
                Proceed to Secure Checkout
              </button>

              <div className="flex items-center justify-center gap-1.5 pt-2 text-[10px] text-gray-400 font-bold">
                <Check className="text-green-600" size={13} />
                <span>100% Tax Compliant Swadeshi Invoice Included</span>
              </div>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}

function workingOrderLimit(val: number) {
  return val > 0 && val < 2000;
}
