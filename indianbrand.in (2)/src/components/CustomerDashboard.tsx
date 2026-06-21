import React, { useState } from 'react';
import { useStore } from '../store';
import { 
  Award, 
  MapPin, 
  ShoppingBag, 
  User as UserIcon, 
  Clock, 
  Trash2, 
  Check, 
  ShieldAlert, 
  RefreshCw,
  ChevronDown,
  XCircle,
  TrendingDown
} from 'lucide-react';

export default function CustomerDashboard() {
  const { 
    orders, 
    cancelOrder, 
    addresses, 
    addAddress, 
    removeAddress 
  } = useStore();

  const [activeTab, setActiveTab] = useState<'orders' | 'loyalty' | 'addresses'>('orders');
  
  // States
  const [showAddAddr, setShowAddAddr] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [stateStr, setStateStr] = useState('');
  const [pin, setPin] = useState('');

  // Expandable invoice/detail map
  const [expandedOrders, setExpandedOrders] = useState<string[]>([]);

  const toggleOrderDetails = (id: string) => {
    if (expandedOrders.includes(id)) {
      setExpandedOrders(expandedOrders.filter(x => x !== id));
    } else {
      setExpandedOrders([...expandedOrders, id]);
    }
  };

  const handleAddNewAddr = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !street || !city || !stateStr || !pin) return;
    addAddress({
      id: `addr-${Date.now()}`,
      name,
      phone,
      street,
      city,
      state: stateStr,
      pinCode: pin,
      isDefault: false,
      type: 'home'
    });
    setName('');
    setPhone('');
    setStreet('');
    setCity('');
    setStateStr('');
    setPin('');
    setShowAddAddr(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-left">
      
      {/* 1. TOP HEADER SUMMARY */}
      <div className="bg-gradient-to-tr from-[#021430] to-[#123970] rounded-2xl p-6 sm:p-8 text-white flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm mb-8 relative overflow-hidden select-none">
        {/* Background accent */}
        <div className="absolute top-0 right-0 p-4 text-[#f28500]/10 select-none text-9xl">🇮🇳</div>
        
        <div className="space-y-2 flex items-center gap-4">
          <div className="h-14 w-14 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
            <UserIcon size={24} className="text-orange-400" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black uppercase tracking-tight font-display">Rajesh Patel</h1>
            <p className="text-[10px] text-orange-400 font-mono tracking-widest uppercase font-semibold">Gold Loyalty Tier verified buyer</p>
          </div>
        </div>

        {/* Loyalty aggregates card */}
        <div className="bg-white/10 border border-white/20 py-3.5 px-6 rounded-xl flex items-center gap-4 text-xs font-semibold shrink-0">
          <Award className="text-[#f28500] shrink-0" size={30} />
          <div>
            <p className="text-gray-300">Swadeshi Loyalty Points</p>
            <p className="text-base font-black text-white">4,250 Points</p>
            <p className="text-[9px] text-[#f28500] font-bold">150 more to Platinum Upgrade!</p>
          </div>
        </div>
      </div>

      {/* 2. CHIC SUBTABS CONTROLLER */}
      <div className="flex gap-4 border-b border-gray-100 pb-3 mb-8 text-xs font-bold font-mono">
        <button 
          onClick={() => setActiveTab('orders')}
          className={`pb-1 px-1 transition relative flex items-center gap-1.5 ${activeTab === 'orders' ? 'text-[#f28500] font-black' : 'text-gray-400 hover:text-black'}`}
        >
          <ShoppingBag size={14} />
          <span>My Orders ({orders.length})</span>
          {activeTab === 'orders' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#f28500]" />}
        </button>
        <button 
          onClick={() => setActiveTab('addresses')}
          className={`pb-1 px-1 transition relative flex items-center gap-1.5 ${activeTab === 'addresses' ? 'text-[#f28500] font-black' : 'text-gray-400 hover:text-black'}`}
        >
          <MapPin size={14} />
          <span>Mailing Addresses ({addresses.length})</span>
          {activeTab === 'addresses' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#f28500]" />}
        </button>
        <button 
          onClick={() => setActiveTab('loyalty')}
          className={`pb-1 px-1 transition relative flex items-center gap-1.5 ${activeTab === 'loyalty' ? 'text-[#f28500] font-black' : 'text-gray-400 hover:text-black'}`}
        >
          <Award size={14} />
          <span>Loyalty Milestones</span>
          {activeTab === 'loyalty' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#f28500]" />}
        </button>
      </div>

      {/* 3. SUBTAB CONTENTS */}
      
      {/* Tab 1: Orders History */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          {orders.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center space-y-4 shadow-sm">
              <ShoppingBag size={40} className="text-gray-300 mx-auto" />
              <h3 className="text-md font-bold text-gray-700">No Orders Registered</h3>
              <p className="text-xs text-gray-400 max-w-sm mx-auto">Explore our catalogue to support indigenous manufactures directly.</p>
            </div>
          ) : (
            orders.map((order) => {
              const isOpen = expandedOrders.includes(order.id);
              return (
                <div key={order.id} className="bg-white rounded-2xl border border-gray-150 p-5 sm:p-6 shadow-sm space-y-4">
                  {/* order summary header row */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-4 text-xs font-semibold">
                    <div className="space-y-1">
                      <p className="text-gray-400 font-bold uppercase font-mono tracking-wider">Order ID: <span className="text-gray-800 font-black">{order.id}</span></p>
                      <p className="text-gray-500 font-sans">Placed on {order.date}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4.5">
                      <div className="space-y-0.5 text-left sm:text-right">
                        <span className="text-gray-400 font-bold uppercase font-mono tracking-wider">Amount Paid</span>
                        <p className="text-sm font-black text-gray-900">₹{order.total.toLocaleString('en-IN')}</p>
                      </div>

                      <span className={`py-1 px-3 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        order.status === 'delivered' ? 'bg-green-100 text-green-700' : 
                        order.status === 'cancelled' ? 'bg-red-100 text-red-700' : 'bg-orange-50 text-[#f28500] animate-pulse'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                  </div>

                  {/* items list row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                    <div className="space-y-2">
                      <span className="text-[10px] text-gray-400 uppercase font-mono font-bold tracking-wide">Bought Sourced items</span>
                      <div className="space-y-1.5">
                        {order.items.map((item) => (
                          <div key={item.id} className="flex gap-2.5 items-center text-xs">
                            <img src={item.product.images[0]} alt="Item" className="w-8 h-8 rounded object-cover border border-gray-100" />
                            <p className="truncate font-bold text-gray-700">{item.product.name} <span className="text-gray-400 font-sans font-bold">({item.selectedColor} • x{item.quantity})</span></p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* cancel and expand triggers */}
                    <div className="flex sm:justify-end gap-3.5 items-center justify-between">
                      <button 
                        onClick={() => toggleOrderDetails(order.id)}
                        className="text-xs font-bold text-[#f28500] hover:underline flex items-center gap-1"
                      >
                        <span>{isOpen ? 'Fold details' : 'Review tracking timeline'}</span>
                        <ChevronDown size={14} className={`transition duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                      </button>

                      {order.status !== 'delivered' && order.status !== 'cancelled' && (
                        <button 
                          onClick={() => { 
                            if (confirm('Cancel this domestic order pipeline? Funds will trigger instant refund logs.')) {
                              cancelOrder(order.id);
                            } 
                          }}
                          className="text-[10px] font-bold text-red-600 hover:text-red-700 border border-red-200 bg-red-50 hover:bg-red-100/50 py-1.5 px-3 rounded-lg transition-all flex items-center gap-1.5"
                        >
                          <XCircle size={12} />
                          <span>Cancel Sourcing</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Expand panel tracker */}
                  {isOpen && (
                    <div className="border-t border-gray-100 pt-5 space-y-4">
                      <p className="text-xs font-bold text-gray-800 uppercase tracking-widest font-mono">Detailed Tracking Timeline</p>
                      
                      <div className="relative pt-2 pb-6 text-xs text-left">
                        {/* vertical node lines */}
                        <div className="absolute top-4 bottom-4 left-3 w-0.5 bg-gray-100" />
                        
                        <div className="space-y-4 relative z-10 pl-8">
                          {order.trackingHistory.map((hist, h) => (
                            <div key={h} className="relative flex items-start gap-4">
                              <span className={`absolute -left-8 h-4 w-4 rounded-full border-2 flex items-center justify-center text-[8px] font-bold ${
                                hist.isCompleted ? 'bg-green-600 border-green-600 text-white' : 'bg-white border-gray-200 text-gray-300'
                              }`}>
                                {hist.isCompleted ? '✓' : ''}
                              </span>
                              <div>
                                <p className={`font-bold ${hist.isCompleted ? 'text-gray-900' : 'text-gray-400'}`}>{hist.title}</p>
                                <p className="text-[10px] text-gray-400 leading-normal">{hist.description}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                </div>
              );
            })
          )}
        </div>
      )}

      {/* Tab 2: Addresses management */}
      {activeTab === 'addresses' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center pb-2 border-b border-gray-100">
            <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wide">Saved Delivery nodes</h3>
            <button 
              onClick={() => setShowAddAddr(!showAddAddr)}
              className="bg-[#021430] text-[#f28500] font-bold text-xs py-1.5 px-4 rounded"
            >
              + Add New Node
            </button>
          </div>

          {showAddAddr && (
            <form onSubmit={handleAddNewAddr} className="bg-gray-50 border border-gray-100 p-5 rounded-xl grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input 
                type="text" 
                placeholder="Receiver full name" 
                value={name} 
                onChange={(e) => setName(e.target.value)}
                className="w-full text-xs font-semibold px-3 py-2 bg-white border border-gray-100 rounded focus:border-[#f28500]"
                required
              />
              <input 
                type="tel" 
                placeholder="Contact cell number" 
                value={phone} 
                onChange={(e) => setPhone(e.target.value)}
                className="w-full text-xs font-semibold px-3 py-2 bg-white border border-gray-100 rounded focus:border-[#f28500]"
                required
              />
              <input 
                type="text" 
                placeholder="Street details" 
                value={street} 
                onChange={(e) => setStreet(e.target.value)}
                className="w-full text-xs font-semibold px-3 py-2 bg-white border border-gray-100 rounded focus:border-[#f28500] sm:col-span-2"
                required
              />
              <input 
                type="text" 
                placeholder="City" 
                value={city} 
                onChange={(e) => setCity(e.target.value)}
                className="w-full text-xs font-semibold px-3 py-2 bg-white border border-gray-100 rounded focus:border-[#f28500]"
                required
              />
              <input 
                type="text" 
                placeholder="State" 
                value={stateStr} 
                onChange={(e) => setStateStr(e.target.value)}
                className="w-full text-xs font-semibold px-3 py-2 bg-white border border-gray-100 rounded focus:border-[#f28500]"
                required
              />
              <input 
                type="text" 
                placeholder="6 Digit PIN code" 
                value={pin} 
                onChange={(e) => setPin(e.target.value)}
                className="w-full text-xs font-semibold px-3 py-2 bg-white border border-gray-100 rounded focus:border-[#f28500]"
                required
              />
              <button type="submit" className="bg-[#f28500] text-white font-bold text-xs py-2 px-6 rounded sm:col-span-2">
                Save Node to Registry
              </button>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {addresses.map((addr) => (
              <div key={addr.id} className="bg-white p-4 rounded-xl border border-gray-100 relative text-left flex flex-col justify-between h-36">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-xs font-bold text-gray-800">{addr.name}</p>
                    {addr.isDefault && <span className="bg-green-100 text-green-700 text-[8px] font-mono py-0.5 px-2 rounded-full font-bold">PRIMARY</span>}
                  </div>
                  <p className="text-[11px] text-gray-500 line-clamp-2 leading-relaxed">{addr.street}, {addr.city}, {addr.state} - {addr.pinCode}</p>
                </div>
                <div className="flex justify-between items-center border-t border-gray-50 pt-2 text-[10px] text-gray-400">
                  <span>Call: {addr.phone}</span>
                  {!addr.isDefault && (
                    <button 
                      onClick={() => removeAddress(addr.id)}
                      className="text-red-500 hover:text-red-600 flex items-center gap-0.5 font-bold transition"
                    >
                      <Trash2 size={12} />
                      <span>Delete</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* Tab 3: Loyalty ledger details */}
      {activeTab === 'loyalty' && (
        <div className="bg-white p-6 rounded-xl border border-gray-150 text-left space-y-6">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide">National Sourcing Loyalty Milestones</h3>
            <p className="text-xs text-gray-400">Points credited instantly with every standard checkout log.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="border border-green-200 bg-green-50/20 p-4 rounded-xl space-y-2">
              <span className="text-xs font-black text-green-800 bg-green-200/50 py-1 px-2.5 rounded">Silver Tier (Passed)</span>
              <p className="text-xs text-gray-600">Unlocks standard localized 2% discount codes on handcrafted products clusters.</p>
              <p className="text-[10px] text-gray-400">Achieved at 1000 Points</p>
            </div>
            
            <div className="border border-amber-200 bg-amber-50/20 p-4 rounded-xl space-y-2">
              <span className="text-xs font-black text-amber-800 bg-amber-200/50 py-1 px-2.5 rounded">Gold Tier (Active)</span>
              <p className="text-xs text-gray-600">Unlocks 15% VIP code integration and priority cargo speed dispatch on loom weavers items.</p>
              <p className="text-[10px] text-amber-600 font-bold">Registered Active Tier</p>
            </div>

            <div className="border border-orange-200 bg-orange-50/20 p-4 rounded-xl space-y-2">
              <span className="text-xs font-black text-orange-850 text-orange-800 bg-orange-200/50 py-1 px-2.5 rounded">Platinum Tier (Next)</span>
              <p className="text-xs text-gray-600">Unlocks completely free cargo speeds even under ₹2,000 basket values and immediate VIP returns.</p>
              <p className="text-[10px] text-orange-600 font-bold font-mono">Requires 150 points boost</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
