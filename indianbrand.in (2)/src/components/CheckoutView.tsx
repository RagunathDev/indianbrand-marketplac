import React, { useState } from 'react';
import { useStore } from '../store';
import { Address } from '../types';
import { 
  Check, 
  MapPin, 
  Truck, 
  CreditCard, 
  ShoppingBag, 
  QrCode, 
  BadgeHelp,
  ArrowLeft,
  Smartphone
} from 'lucide-react';

type CheckoutStep = 'address' | 'delivery' | 'payment' | 'review';

export default function CheckoutView() {
  const { 
    cart, 
    addresses, 
    addAddress, 
    placeOrder, 
    setView, 
    appliedCoupon 
  } = useStore();

  const [step, setStep] = useState<CheckoutStep>('address');
  
  // Selection states
  const [selectedAddress, setSelectedAddress] = useState<Address>(
    addresses.find(a => a.isDefault) || addresses[0]
  );
  const [deliveryMethod, setDeliveryMethod] = useState<'speed-post' | 'bluedart'>('speed-post');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking' | 'cod'>('upi');

  // New Address form state
  const [showNewAddress, setShowNewAddress] = useState(false);
  const [newAddrName, setNewAddrName] = useState('');
  const [newAddrPhone, setNewAddrPhone] = useState('');
  const [newAddrStreet, setNewAddrStreet] = useState('');
  const [newAddrCity, setNewAddrCity] = useState('');
  const [newAddrState, setNewAddrState] = useState('');
  const [newAddrPincode, setNewAddrPincode] = useState('');

  // Payment mock states
  const [upiId, setUpiId] = useState('rajesh.patel@okicici');
  const [cardNumber, setCardNumber] = useState('4532 9874 1254 9901');
  const [cardName, setCardName] = useState('RAJESH PATEL');
  const [cardExpiry, setCardExpiry] = useState('11/29');
  const [cardCvv, setCardCvv] = useState('321');

  // Compute aggregates
  const rawSubtotal = cart.reduce((sum, item) => sum + item.product.currentPrice * item.quantity, 0);
  const couponSavings = appliedCoupon ? Math.round(rawSubtotal * (appliedCoupon.discountPercent / 100)) : 0;
  const deliveryCost = deliveryMethod === 'bluedart' ? 250 : rawSubtotal > 2000 ? 0 : 150;
  const standardGST = Math.round((rawSubtotal - couponSavings) * 0.18);
  const checkoutTotal = rawSubtotal - couponSavings + deliveryCost + standardGST;

  const handleAddNewAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddrName || !newAddrPhone || !newAddrStreet || !newAddrCity || !newAddrState || !newAddrPincode) {
      alert('Please fill out all address details.');
      return;
    }
    const newAddr: Address = {
      id: `addr-${Date.now()}`,
      name: newAddrName,
      phone: newAddrPhone,
      street: newAddrStreet,
      city: newAddrCity,
      state: newAddrState,
      pinCode: newAddrPincode,
      isDefault: false,
      type: 'home'
    };
    addAddress(newAddr);
    setSelectedAddress(newAddr);
    setShowNewAddress(false);
    
    // clear fields
    setNewAddrName('');
    setNewAddrPhone('');
    setNewAddrStreet('');
    setNewAddrCity('');
    setNewAddrState('');
    setNewAddrPincode('');
  };

  const handleCompleteOrder = () => {
    placeOrder(selectedAddress, paymentMethod.toUpperCase());
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-left">
      
      {/* 1. TOP TITLE */}
      <div className="border-b border-gray-100 pb-4 mb-8">
        <h1 className="text-2xl font-black text-[#021430] uppercase tracking-tight font-display">Secure Swadeshi Checkout</h1>
        <p className="text-xs text-gray-400 mt-0.5">Sourced direct from localized industry clusters. Step-by-step verified checkout.</p>
      </div>

      {/* 2. CHIC STEP NAVIGATION BAR */}
      <div className="grid grid-cols-4 gap-2 mb-10 text-center text-xs font-bold leading-relaxed max-w-3xl">
        <button 
          onClick={() => setStep('address')}
          className={`py-2 px-1 rounded-lg transition-all border flex flex-col sm:flex-row items-center justify-center gap-1.5 ${
            step === 'address' ? 'bg-[#021430] text-orange-400 border-transparent' : 'bg-white border-gray-100 text-gray-500'
          }`}
        >
          <span className="h-5 w-5 rounded-full bg-white/10 text-xs flex items-center justify-center">1</span>
          <span>Address</span>
        </button>
        <button 
          disabled={!selectedAddress}
          onClick={() => setStep('delivery')}
          className={`py-2 px-1 rounded-lg transition-all border flex flex-col sm:flex-row items-center justify-center gap-1.5 ${
            step === 'delivery' ? 'bg-[#021430] text-orange-400 border-transparent' : 'bg-white border-gray-100 text-gray-500'
          }`}
        >
          <span className="h-5 w-5 rounded-full bg-white/10 text-xs flex items-center justify-center">2</span>
          <span>Delivery</span>
        </button>
        <button 
          onClick={() => setStep('payment')}
          className={`py-2 px-1 rounded-lg transition-all border flex flex-col sm:flex-row items-center justify-center gap-1.5 ${
            step === 'payment' ? 'bg-[#021430] text-orange-400 border-transparent' : 'bg-white border-gray-100 text-gray-500'
          }`}
        >
          <span className="h-5 w-5 rounded-full bg-white/10 text-xs flex items-center justify-center">3</span>
          <span>Payment</span>
        </button>
        <button 
          onClick={() => setStep('review')}
          className={`py-2 px-1 rounded-lg transition-all border flex flex-col sm:flex-row items-center justify-center gap-1.5 ${
            step === 'review' ? 'bg-[#021430] text-orange-400 border-transparent' : 'bg-white border-gray-100 text-gray-500'
          }`}
        >
          <span className="h-5 w-5 rounded-full bg-white/10 text-xs flex items-center justify-center">4</span>
          <span>Review</span>
        </button>
      </div>

      {/* 3. CORE CHECKOUT ROWS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Step details Column (LEFT - 8 COLS) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* ==========================================
              A. STEP 1: SHIPPING ADDRESS
              ==========================================
          */}
          {step === 'address' && (
            <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm space-y-6">
              <h3 className="text-md font-bold text-gray-900 flex items-center gap-2">
                <MapPin className="text-[#f28500]" />
                <span>Select Delivery Destination Terminal</span>
              </h3>

              {/* Address list */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {addresses.map((addr) => (
                  <div 
                    key={addr.id}
                    onClick={() => setSelectedAddress(addr)}
                    className={`p-4 rounded-xl border-2 text-left cursor-pointer transition relative flex flex-col justify-between h-36 ${
                      selectedAddress?.id === addr.id ? 'border-[#f28500] bg-orange-50/20' : 'border-gray-100 hover:border-gray-200'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <p className="text-xs font-bold text-gray-800 flex items-center gap-1.5 capitalize">
                        <span>{addr.name}</span>
                        {addr.isDefault && <span className="bg-[#021430] text-white text-[8px] font-mono py-0.5 px-2 rounded-full uppercase">Default</span>}
                      </p>
                      <p className="text-[11px] text-gray-500 line-clamp-2 leading-relaxed">{addr.street}, {addr.city}, {addr.state} - {addr.pinCode}</p>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-gray-500">
                      <span>Call: {addr.phone}</span>
                      {selectedAddress?.id === addr.id && <span className="text-[#f28500] font-bold text-xs flex items-center gap-0.5">✓ Selected</span>}
                    </div>
                  </div>
                ))}
              </div>

              {/* New address toggle */}
              {!showNewAddress ? (
                <button 
                  onClick={() => setShowNewAddress(true)}
                  className="bg-[#021430] hover:bg-opacity-90 text-white text-xs font-bold py-2.5 px-5 rounded-lg transition"
                >
                  + Add New Alternative Address
                </button>
              ) : (
                <form onSubmit={handleAddNewAddress} className="border-t border-gray-150 pt-6 space-y-4">
                  <p className="text-xs font-bold text-gray-800 uppercase tracking-wider font-mono">Fill New Destination Form</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input 
                      type="text" 
                      placeholder="Receiver’s Name" 
                      value={newAddrName} 
                      onChange={(e) => setNewAddrName(e.target.value)}
                      className="w-full text-xs font-semibold px-3 py-2 bg-gray-50 border border-gray-100 rounded focus:bg-white"
                      required
                    />
                    <input 
                      type="tel" 
                      placeholder="Contact phone" 
                      value={newAddrPhone} 
                      onChange={(e) => setNewAddrPhone(e.target.value)}
                      className="w-full text-xs font-semibold px-3 py-2 bg-gray-50 border border-gray-100 rounded focus:bg-white"
                      required
                    />
                    <input 
                      type="text" 
                      placeholder="Street Address, Block/Flat Details" 
                      value={newAddrStreet} 
                      onChange={(e) => setNewAddrStreet(e.target.value)}
                      className="w-full text-xs font-semibold px-3 py-2 bg-gray-50 border border-gray-100 rounded focus:bg-white sm:col-span-2"
                      required
                    />
                    <input 
                      type="text" 
                      placeholder="City" 
                      value={newAddrCity} 
                      onChange={(e) => setNewAddrCity(e.target.value)}
                      className="w-full text-xs font-semibold px-3 py-2 bg-gray-50 border border-gray-100 rounded focus:bg-white"
                      required
                    />
                    <input 
                      type="text" 
                      placeholder="State" 
                      value={newAddrState} 
                      onChange={(e) => setNewAddrState(e.target.value)}
                      className="w-full text-xs font-semibold px-3 py-2 bg-gray-50 border border-gray-100 rounded focus:bg-white"
                      required
                    />
                    <input 
                      type="text" 
                      placeholder="Pin Code (6 Digits)" 
                      value={newAddrPincode} 
                      onChange={(e) => setNewAddrPincode(e.target.value)}
                      className="w-full text-xs font-semibold px-3 py-2 bg-gray-50 border border-gray-100 rounded focus:bg-white"
                      maxLength={6}
                      required
                    />
                  </div>

                  <div className="flex gap-2 justify-end pt-2">
                    <button 
                      type="button" 
                      onClick={() => setShowNewAddress(false)}
                      className="text-xs font-bold text-gray-500 hover:text-black hover:underline px-4 py-2"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit" 
                      className="bg-green-600 text-white font-bold text-xs py-2 px-5 rounded"
                    >
                      Save and Use Address
                    </button>
                  </div>
                </form>
              )}

              <div className="flex justify-end pt-4">
                <button 
                  onClick={() => setStep('delivery')}
                  disabled={!selectedAddress}
                  className="bg-[#f28500] hover:bg-orange-600 text-white text-xs font-bold py-2.5 px-6 rounded-lg transition"
                >
                  Proceed to Delivery Speeds
                </button>
              </div>
            </div>
          )}

          {/* ==========================================
              B. STEP 2: DELIVERY SPEEDS
              ==========================================
          */}
          {step === 'delivery' && (
            <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm space-y-6">
              <h3 className="text-md font-bold text-gray-900 flex items-center gap-2">
                <Truck className="text-[#f28500]" />
                <span>Select Cargo Shipping Speed</span>
              </h3>

              <div className="space-y-4">
                {/* Option 1: Standard */}
                <div 
                  onClick={() => setDeliveryMethod('speed-post')}
                  className={`p-4 rounded-xl border-2 cursor-pointer transition flex items-center justify-between ${
                    deliveryMethod === 'speed-post' ? 'border-[#f28500] bg-orange-50/20' : 'border-gray-100 hover:border-gray-200'
                  }`}
                >
                  <div className="flex items-center gap-4 text-left">
                    <span className="h-10 w-10 rounded-full bg-white shadow flex items-center justify-center text-[#f28500]">🇮🇳</span>
                    <div>
                      <p className="text-xs font-bold text-gray-800">India Post Speed Air Delivery</p>
                      <p className="text-[10px] text-gray-400">Arrives in 3 to 5 business days with direct parcel status tracking</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#006400]">
                    {rawSubtotal > 2000 ? 'FREE Shipping' : '₹150 standard charge'}
                  </span>
                </div>

                {/* Option 2: Air express */}
                <div 
                  onClick={() => setDeliveryMethod('bluedart')}
                  className={`p-4 rounded-xl border-2 cursor-pointer transition flex items-center justify-between ${
                    deliveryMethod === 'bluedart' ? 'border-[#f28500] bg-orange-50/20' : 'border-gray-100 hover:border-gray-200'
                  }`}
                >
                  <div className="flex items-center gap-4 text-left">
                    <span className="h-10 w-10 rounded-full bg-white shadow flex items-center justify-center text-blue-500">⚡</span>
                    <div>
                      <p className="text-xs font-bold text-gray-800">Premium BlueDart Express Routes</p>
                      <p className="text-[10px] text-gray-400">Guaranteed packaging dispatch. Arrives in 1 to 2 business days</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-gray-900">₹250 premium charge</span>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button onClick={() => setStep('address')} className="text-xs font-bold text-gray-500 hover:text-black">
                  &larr; Back to Address
                </button>
                <button 
                  onClick={() => setStep('payment')}
                  className="bg-[#f28500] hover:bg-orange-600 text-white text-xs font-bold py-2.5 px-6 rounded-lg transition"
                >
                  Proceed to Payments Selection
                </button>
              </div>
            </div>
          )}

          {/* ==========================================
              C. STEP 3: PAYMENTS OPTIONS & INTERACTIVE CARD
              ==========================================
          */}
          {step === 'payment' && (
            <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm space-y-6">
              <h3 className="text-md font-bold text-gray-900 flex items-center gap-2">
                <CreditCard className="text-[#f28500]" />
                <span>Secure Payments Gateway Selector</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                {/* Navigation items (4 COLS) */}
                <div className="md:col-span-4 flex flex-row md:flex-col gap-2 overflow-x-auto pb-2 md:pb-0">
                  <button 
                    onClick={() => setPaymentMethod('upi')}
                    className={`w-full text-left text-xs p-3 font-semibold rounded-lg border-2 transition flex items-center gap-2 ${paymentMethod === 'upi' ? 'border-[#f28500] bg-orange-50/20 text-[#f28500]' : 'border-gray-100 hover:bg-gray-50 text-gray-600'}`}
                  >
                    <Smartphone size={14} />
                    <span>BHIM RuPay UPI</span>
                  </button>
                  <button 
                    onClick={() => setPaymentMethod('card')}
                    className={`w-full text-left text-xs p-3 font-semibold rounded-lg border-2 transition flex items-center gap-2 ${paymentMethod === 'card' ? 'border-[#f28500] bg-orange-50/20 text-[#f28500]' : 'border-gray-100 hover:bg-gray-50 text-gray-600'}`}
                  >
                    <CreditCard size={14} />
                    <span>Credit / Debit Card</span>
                  </button>
                  <button 
                    onClick={() => setPaymentMethod('netbanking')}
                    className={`w-full text-left text-xs p-3 font-semibold rounded-lg border-2 transition flex items-center gap-2 ${paymentMethod === 'netbanking' ? 'border-[#f28500] bg-orange-50/20 text-[#f28500]' : 'border-gray-100 hover:bg-gray-50 text-gray-600'}`}
                  >
                    <QrCode size={14} />
                    <span>Net Banking</span>
                  </button>
                  <button 
                    onClick={() => setPaymentMethod('cod')}
                    className={`w-full text-left text-xs p-3 font-semibold rounded-lg border-2 transition flex items-center gap-2 ${paymentMethod === 'cod' ? 'border-[#f28500] bg-orange-50/20 text-[#f28500]' : 'border-gray-100 hover:bg-gray-50 text-gray-600'}`}
                  >
                    <ShoppingBag size={14} />
                    <span>Cash on Delivery</span>
                  </button>
                </div>

                {/* Sub form details (8 COLS) */}
                <div className="md:col-span-8 bg-gray-50/50 p-5 rounded-xl border border-gray-100">
                  
                  {/* UPI Layout */}
                  {paymentMethod === 'upi' && (
                    <div className="space-y-4 text-left">
                      <p className="text-xs font-bold text-gray-800 font-mono text-left">Pay via BHIM Unified Payments Interface</p>
                      
                      <div className="flex gap-4 items-center">
                        <div className="h-16 w-16 bg-white rounded border border-gray-200 flex items-center justify-center p-2 shadow-xs shrink-0 select-none">
                          <QrCode size={40} className="text-[#021430]" />
                        </div>
                        <div className="text-xs">
                          <p className="font-bold text-gray-800">Scan QR Code or Enter VPA</p>
                          <p className="text-gray-400">Instant OTP validations applied on your matching smartphone logs.</p>
                        </div>
                      </div>

                      <div className="space-y-2 pt-2 col-span-1">
                        <label className="text-[10px] text-gray-400 font-bold uppercase tracking-wide">Enter UPI Address / VPA ID</label>
                        <input 
                          type="text" 
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          className="w-full text-xs font-semibold px-3 py-2 bg-white border border-gray-200 rounded outline-none focus:border-[#f28500]"
                        />
                        <p className="text-[9px] text-gray-400">Format: username@bankname or cellnumber@upi</p>
                      </div>
                    </div>
                  )}

                  {/* Credit Card with interactive digital mockup */}
                  {paymentMethod === 'card' && (
                    <div className="space-y-4">
                      {/* Integrated animated card visualization */}
                      <div className="bg-gradient-to-tr from-[#021430] to-[#123970] text-orange-400 rounded-xl p-5 shadow-lg relative overflow-hidden text-left font-mono space-y-6">
                        <div className="absolute top-0 right-0 p-3 text-white/10 select-none text-6xl">🇮🇳</div>
                        <div className="flex justify-between items-center text-xs text-white">
                          <span className="font-bold tracking-widest text-[#f28500]">RuPay SECURED</span>
                          <span className="text-[9px] bg-white/10 py-1 px-2 rounded-full uppercase tracking-widest font-sans font-bold">Standard Platform Secured</span>
                        </div>
                        
                        <p className="text-sm sm:text-base text-white tracking-widest font-black pt-2">{cardNumber || '•••• •••• •••• ••••'}</p>
                        
                        <div className="flex justify-between items-center text-[10px] text-gray-300">
                          <div>
                            <p className="text-[8px] text-gray-500 font-sans">CARDHOLDER</p>
                            <p className="font-bold truncate max-w-[150px] uppercase text-white">{cardName || 'FULL NAME'}</p>
                          </div>
                          <div className="flex gap-4">
                            <div>
                              <p className="text-[8px] text-gray-500 font-sans">EXPIRES</p>
                              <p className="font-bold text-white">{cardExpiry || 'MM/YY'}</p>
                            </div>
                            <div>
                              <p className="text-[8px] text-gray-500 font-sans">CVV</p>
                              <p className="font-bold text-white">***</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Inputs */}
                      <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-left">
                        <div className="col-span-2 space-y-1">
                          <label className="text-[9px] text-gray-400 font-bold uppercase tracking-wide">Card number</label>
                          <input 
                            type="text" 
                            value={cardNumber} 
                            onChange={(e) => setCardNumber(e.target.value)}
                            className="w-full px-3 py-2 bg-white border border-gray-200 rounded font-mono"
                          />
                        </div>
                        <div className="col-span-2 space-y-1">
                          <label className="text-[9px] text-gray-400 font-bold uppercase tracking-wide">Card Holder Name</label>
                          <input 
                            type="text" 
                            value={cardName} 
                            onChange={(e) => setCardName(e.target.value)}
                            className="w-full px-3 py-2 bg-white border border-gray-200 rounded font-sans font-bold uppercase"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] text-gray-400 font-bold uppercase tracking-wide">Expiry Date</label>
                          <input 
                            type="text" 
                            placeholder="MM/YY" 
                            value={cardExpiry} 
                            onChange={(e) => setCardExpiry(e.target.value)}
                            className="w-full px-3 py-2 bg-white border border-gray-200 rounded font-mono"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] text-gray-400 font-bold uppercase tracking-wide">CVV Code</label>
                          <input 
                            type="password" 
                            maxLength={3} 
                            value={cardCvv} 
                            onChange={(e) => setCardCvv(e.target.value)}
                            className="w-full px-3 py-2 bg-white border border-gray-200 rounded font-mono"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Net Banking */}
                  {paymentMethod === 'netbanking' && (
                    <div className="space-y-4 text-left">
                      <p className="text-xs font-bold text-gray-800 font-sans">Select Authorized Indian Institution Bank</p>
                      <div className="grid grid-cols-2 gap-2">
                        {['State Bank of India', 'HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Punjab National Bank', 'Kotak Mahindra'].map((bank) => (
                          <button key={bank} className="py-2 px-3 bg-white border border-gray-200 hover:border-[#f28500] text-left text-xs font-semibold rounded truncate transition">
                            🏦 {bank}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Cash on Delivery */}
                  {paymentMethod === 'cod' && (
                    <div className="text-left space-y-2">
                      <p className="text-xs font-bold text-green-700 flex items-center gap-1.5 font-sans">
                        <Check size={16} /> Cash on Delivery (COD) Options Accepted
                      </p>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        Securely complete physical verification via SMS OTP on hand-over when parcel reaches your shipping destination. Double check that matching bills are printed on logistics arrival.
                      </p>
                    </div>
                  )}

                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button onClick={() => setStep('delivery')} className="text-xs font-bold text-gray-500 hover:text-black">
                  &larr; Back to Delivery
                </button>
                <button 
                  onClick={() => setStep('review')}
                  className="bg-[#f28500] hover:bg-orange-600 text-white text-xs font-bold py-2.5 px-6 rounded-lg transition"
                >
                  Proceed to Final Review
                </button>
              </div>
            </div>
          )}

          {/* ==========================================
              D. STEP 4: ORDER REVIEW & CONFIRM
              ==========================================
          */}
          {step === 'review' && (
            <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm space-y-6">
              <h3 className="text-md font-bold text-gray-900 flex items-center gap-2">
                <Check className="text-green-600" />
                <span>Confirm Final Swadeshi Order Parameters</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-gray-600 border-b border-gray-100 pb-6 font-semibold">
                {/* Shipping address recap */}
                <div className="space-y-2">
                  <p className="text-[10px] text-[#f28500] font-bold font-mono uppercase tracking-wider">Mailing Destination</p>
                  <p className="font-bold text-gray-800">{selectedAddress.name}</p>
                  <p className="text-gray-500 leading-relaxed">{selectedAddress.street}, {selectedAddress.city}, {selectedAddress.state} - {selectedAddress.pinCode}</p>
                  <p className="text-[11px]">Phone line: {selectedAddress.phone}</p>
                </div>

                {/* Delivery and payment recap */}
                <div className="space-y-2">
                  <p className="text-[10px] text-[#f28500] font-bold font-mono uppercase tracking-wider">Fulfillment Configurations</p>
                  <p className="font-bold text-gray-800">
                    Mode of Sourcing: <span className="text-gray-600 capitalize">{deliveryMethod === 'speed-post' ? 'Speed Post Air' : 'BlueDart Air Express'}</span>
                  </p>
                  <p className="font-bold text-gray-800">
                    Secure Payment Strategy: <span className="text-gray-600 uppercase">{paymentMethod} Gateway</span>
                  </p>
                  <p className="text-[11px] text-green-600 font-bold flex items-center gap-0.5"><Check size={11} /> Identity verified and compliant</p>
                </div>
              </div>

              {/* Items lists inside review scrollable */}
              <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
                <p className="text-[10px] text-gray-400 font-bold font-mono uppercase tracking-widest">Cart item recap</p>
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between items-center text-xs text-left">
                    <p className="truncate max-w-[250px] font-bold text-gray-800">{item.product.name} (x{item.quantity})</p>
                    <p className="font-bold text-gray-900">₹{(item.product.currentPrice * item.quantity).toLocaleString('en-IN')}</p>
                  </div>
                ))}
              </div>

              <div className="flex justify-between pt-4 border-t border-gray-100">
                <button onClick={() => setStep('payment')} className="text-xs font-bold text-gray-500 hover:text-black">
                  &larr; Back to Payment
                </button>
                <button 
                  onClick={handleCompleteOrder}
                  className="bg-green-600 hover:bg-green-700 active:scale-95 text-white text-xs sm:text-sm font-bold py-3 px-8 rounded-lg transition text-center shadow-lg cursor-pointer"
                >
                  Confirm and Place Swadeshi Order (₹{checkoutTotal.toLocaleString('en-IN')})
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Aggregate sum box (RIGHT - 4 COLS) */}
        <div className="lg:col-span-4 text-left">
          <div className="bg-white rounded-xl border border-gray-150 p-6 shadow-sm space-y-4 sticky top-28">
            <h3 className="text-sm font-bold text-[#021430] uppercase tracking-wide border-b border-gray-50 pb-2">Order Price Recap</h3>
            
            <div className="space-y-3 text-xs text-gray-600 font-semibold">
              <div className="flex justify-between">
                <span>Direct Sourced Goods</span>
                <span>₹{rawSubtotal.toLocaleString('en-IN')}</span>
              </div>
              {couponSavings > 0 && (
                <div className="flex justify-between text-green-700 font-bold">
                  <span>Special Promo Savings</span>
                  <span>-₹{couponSavings.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Integrated GST Tax (18%)</span>
                <span>₹{standardGST.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span>Cargo Handling Charges</span>
                <span>
                  {deliveryCost === 0 ? <span className="text-green-600">FREE Delivery</span> : `₹${deliveryCost}`}
                </span>
              </div>

              <div className="border-t border-gray-100 pt-3 flex justify-between text-sm font-black text-gray-900">
                <span>Total Draft Cost</span>
                <span className="text-orange-600 text-base">₹{checkoutTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="p-3 bg-gray-50 rounded text-[10px] text-gray-400 font-sans leading-relaxed">
              Upon placing, order details are logged instantly under your Buyer Profile. Loyalty Points corresponding to your sub-total will be credited instantly!
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
