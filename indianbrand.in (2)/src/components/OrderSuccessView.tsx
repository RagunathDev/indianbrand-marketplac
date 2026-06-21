import React, { useMemo } from 'react';
import { useStore } from '../store';
import { 
  CheckCircle, 
  Printer, 
  ChevronRight, 
  MapPin, 
  FileText, 
  TrendingUp, 
  Play, 
  ArrowRight,
  Sparkles,
  Award
} from 'lucide-react';

export default function OrderSuccessView() {
  const { orders, selectedOrderId, setView, setSelectedOrderId } = useStore();

  const activeOrder = useMemo(() => {
    if (!selectedOrderId) return orders[0] || null;
    return orders.find(o => o.id === selectedOrderId) || orders[0] || null;
  }, [orders, selectedOrderId]);

  if (!activeOrder) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center text-gray-500">
        <p>No successful orders registered in this session.</p>
        <button onClick={() => setView('home')} className="mt-4 bg-[#f28500] text-white px-5 py-2 rounded">
          Back to Home Hub
        </button>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 text-left">
      
      {/* 1. CELEBRATION CARD */}
      <div className="bg-gradient-to-tr from-green-50 to-emerald-100/50 border border-green-200 p-8 rounded-2xl shadow-sm text-center relative overflow-hidden space-y-4">
        {/* Sparkles background */}
        <div className="absolute top-0 right-0 p-4 text-green-300 opacity-20"><Sparkles size={100} /></div>
        <div className="absolute -bottom-6 -left-6 text-green-300 opacity-20"><Award size={100} /></div>

        <CheckCircle className="text-green-600 mx-auto animate-bounce pb-2" size={54} />
        <div className="space-y-1 text-center">
          <span className="text-[10px] bg-green-200 text-green-800 font-bold uppercase tracking-widest px-3 py-1 rounded-full font-mono">Jai Hind 🇮🇳 Sourced compliant</span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900 font-display">Your Order Has Been Registered!</h1>
          <p className="text-xs text-gray-600 max-w-lg mx-auto leading-relaxed">
            Namaste {activeOrder.address.name}. Thank you for supporting indigenous manufacturing. Your transaction has processed securely under ID <span className="font-mono font-bold text-gray-900">{activeOrder.id}</span>.
          </p>
        </div>

        <div className="flex gap-4 justify-center pt-2">
          <button 
            onClick={() => setView('home')}
            className="bg-[#021430] hover:bg-opacity-95 text-white text-xs font-bold py-2 px-5 rounded-lg transition shrink-0"
          >
            Continue Sourcing
          </button>
          <button 
            onClick={() => { setView('customer-dash'); }}
            className="bg-white hover:bg-gray-50 text-gray-700 text-xs font-bold py-2 px-5 rounded-lg border border-gray-200 transition shrink-0"
          >
            Manage Orders Under Dashboard
          </button>
        </div>
      </div>

      {/* 2. ORDER PROGRESS TIMELINE TRACKER */}
      <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm space-y-6">
        <h3 className="text-md font-bold text-gray-900 flex items-center gap-2">
          <TrendingUp className="text-[#f28500]" />
          <span>Live Sourcing Progress Tracker</span>
        </h3>

        {/* Horizontal Progress Timeline */}
        <div className="relative pt-4 pb-8">
          {/* Connector line background */}
          <div className="absolute top-10 left-5 right-5 sm:left-12 sm:right-12 h-1 bg-gray-100 z-0" />
          
          <div className="grid grid-cols-5 relative z-10 text-center text-[10px] font-bold">
            {activeOrder.trackingHistory.map((step, s) => (
              <div key={s} className="space-y-3 flex flex-col items-center">
                <div className={`h-8 w-8 rounded-full border-2 flex items-center justify-center transition-all ${
                  step.isCompleted 
                    ? 'bg-green-600 border-green-600 text-white shadow-lg shadow-green-600/15' 
                    : s === 2 
                    ? 'bg-orange-50 border-[#f28500] text-[#f28500] animate-pulse shadow-md shadow-orange-500/10'
                    : 'bg-white border-gray-200 text-gray-300'
                }`}>
                  {step.isCompleted ? '✓' : s + 1}
                </div>
                <div className="space-y-1 max-w-[120px] text-center">
                  <p className={`font-bold leading-tight ${step.isCompleted ? 'text-gray-900' : s === 2 ? 'text-[#f28500]' : 'text-gray-400'}`}>{step.title}</p>
                  <p className="text-[8px] text-gray-400 leading-normal hidden sm:block font-normal">{step.description.slice(0, 45)}...</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. TAX INVOICE PRINT-OUT */}
      <div className="bg-white rounded-xl border-2 border-gray-100 shadow-sm overflow-hidden text-sm" id="printable-tax-invoice">
        {/* Corporate header details */}
        <div className="bg-gray-50 border-b border-gray-100 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-lg font-black text-[#021430] uppercase tracking-tight font-display">Official Swadeshi GST Invoice</h2>
            <p className="text-xs text-gray-400 font-mono">Invoice Date: {activeOrder.date} • Sourced Compliant</p>
          </div>
          <div className="text-left md:text-right text-xs">
            <p className="font-bold text-gray-800">IndianBrand.in Marketplace Co.</p>
            <p className="text-gray-400 font-mono text-[10px]">GSTIN: 27AACCI2874E2ZZ</p>
            <button 
              onClick={handlePrint}
              className="mt-2 text-[10px] font-bold text-orange-600 hover:text-orange-700 border border-orange-200 bg-orange-50 py-1.5 px-3 rounded flex items-center gap-1"
            >
              <Printer size={11} /> Print Tax Invoice
            </button>
          </div>
        </div>

        {/* Addresses and shipping summaries */}
        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 border-b border-gray-100 text-xs">
          <div className="space-y-2">
            <p className="text-[10px] text-gray-400 uppercase font-mono font-bold tracking-wide">Mailing Terminals</p>
            <p className="font-bold text-gray-800">{activeOrder.address.name}</p>
            <p className="text-gray-500 leading-relaxed">{activeOrder.address.street}</p>
            <p className="text-gray-500">{activeOrder.address.city}, {activeOrder.address.state} - {activeOrder.address.pinCode}</p>
            <p className="text-gray-500">Contact: {activeOrder.address.phone}</p>
          </div>
          <div className="space-y-2">
            <p className="text-[10px] text-gray-400 uppercase font-mono font-bold tracking-wide">Sourcing parameters</p>
            <p className="font-bold text-gray-800">Dispatch Speed: Premium speed routes</p>
            <p className="text-gray-500">Logistics Node: India Post Airspeed logistics</p>
            <p className="text-gray-500">Status: Registered holding packing locks</p>
          </div>
          <div className="space-y-2">
            <p className="text-[10px] text-gray-400 uppercase font-mono font-bold tracking-wide">Secure Settlement details</p>
            <p className="font-bold text-gray-[#021430] uppercase">Paid via: {activeOrder.paymentMethod}</p>
            <p className="text-gray-500">Gateway reference: IND-{100000 + Math.floor(Math.random() * 900000)}</p>
            <p className="text-green-600 font-bold font-mono">Security Check: Passed with OTP</p>
          </div>
        </div>

        {/* Table of items */}
        <div className="p-6">
          <p className="text-[10px] text-gray-400 uppercase font-mono font-bold tracking-wider mb-3">Itemized Billing Table</p>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-gray-50 text-gray-400 border-b border-gray-100 font-mono uppercase text-[10px]">
                  <th className="px-3 py-2 text-left font-semibold">Registered Vendor Sourced item</th>
                  <th className="px-3 py-2 text-center font-semibold">Sectors</th>
                  <th className="px-3 py-2 text-center font-semibold">Price ea</th>
                  <th className="px-3 py-2 text-center font-semibold">Qty</th>
                  <th className="px-3 py-2 text-right font-semibold">Net cost</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {activeOrder.items.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50/20">
                    <td className="px-3 py-3 text-left">
                      <p className="font-bold text-gray-800">{item.product.name}</p>
                      <p className="text-[10px] text-[#f28500] font-bold">Brand Partner: {item.product.brandName} • Color: {item.selectedColor || 'Default'}</p>
                    </td>
                    <td className="px-3 py-3 text-center text-gray-400 uppercase font-mono text-[9px]">{item.product.categoryName.split(' ')[0]}</td>
                    <td className="px-3 py-3 text-center font-mono">₹{item.product.currentPrice.toLocaleString('en-IN')}</td>
                    <td className="px-3 py-3 text-center font-bold text-gray-700">{item.quantity}</td>
                    <td className="px-3 py-3 text-right font-mono font-bold text-gray-900">₹{(item.product.currentPrice * item.quantity).toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Total price sums breakdown box */}
        <div className="bg-gray-50 p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs font-semibold">
          <div className="space-y-1">
            <p className="text-[10px] text-gray-400 font-mono tracking-wider uppercase">Important Notice</p>
            <p className="text-gray-500 max-w-sm leading-normal">
              This invoice serves as our verified physical receipt under GST guidelines. Keep this duplicate for subsequent 7 Days Easy Returns callbacks.
            </p>
          </div>
          <div className="space-y-2 text-right min-w-[200px]">
            <div className="flex justify-between text-gray-400">
              <span>Items Total:</span>
              <span className="text-gray-800">₹{activeOrder.subtotal.toLocaleString('en-IN')}</span>
            </div>
            {activeOrder.discount > 0 && (
              <div className="flex justify-between text-green-700">
                <span>Special deduction savings:</span>
                <span>-₹{activeOrder.discount.toLocaleString('en-IN')}</span>
              </div>
            )}
            <div className="flex justify-between text-gray-400">
              <span>GST Tax (Local CGST + SGST):</span>
              <span className="text-gray-800">₹{activeOrder.tax.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-gray-400">
              <span>Delivery Cargo cost:</span>
              <span className="text-gray-800">
                {activeOrder.shipping === 0 ? <span className="text-green-600 font-bold">FREE Delivery</span> : `₹${activeOrder.shipping}`}
              </span>
            </div>
            <div className="border-t border-gray-200 pt-2 flex justify-between text-sm font-black text-[#021430]">
              <span>Aggregate Paid total:</span>
              <span className="text-base font-extrabold text-[#f28500]">₹{activeOrder.total.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
