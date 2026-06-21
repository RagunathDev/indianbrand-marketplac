import React, { useState, useMemo } from 'react';
import { useStore } from '../store';
import { products } from '../mockData';
import { Product } from '../types';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';
import { 
  Building, 
  Plus, 
  Trash2, 
  DollarSign, 
  Package, 
  Truck, 
  Percent, 
  Check, 
  AlertCircle,
  Eye
} from 'lucide-react';

export default function SellerDashboard() {
  const { setView } = useStore();
  const [activeTab, setActiveTab] = useState<'analytics' | 'listings' | 'coupons'>('analytics');
  
  // Local merchant products list
  const [sellerProducts, setSellerProducts] = useState<Product[]>(() => {
    return products.slice(0, 15); // mock 15 listings for this seller model
  });

  // Modal / Add form toggle
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Ethnic Sarees');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [desc, setDesc] = useState('');

  // Local Coupons list
  const [coupons, setCoupons] = useState([
    { code: 'SWADESHI', discount: 15, active: true },
    { code: 'JAIHIND', discount: 20, active: true },
    { code: 'LOOMVIP', discount: 25, active: false }
  ]);
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponPct, setNewCouponPct] = useState('');

  // Daily revenue logs graph data
  const revenueLogsData = [
    { day: 'Mon', revenue: 45000 },
    { day: 'Tue', revenue: 72000 },
    { day: 'Wed', revenue: 51000 },
    { day: 'Thu', revenue: 98000 },
    { day: 'Fri', revenue: 110000 },
    { day: 'Sat', revenue: 145000 },
    { day: 'Sun', revenue: 165000 },
  ];

  // Category stock bar data
  const categoryInventoryData = [
    { name: 'Sarees', stock: 45 },
    { name: 'Glassware', stock: 30 },
    { name: 'Essential Oils', stock: 55 },
    { name: 'Pure Spices', stock: 90 },
    { name: 'Footwear', stock: 25 },
  ];

  // Total sales calculations derived
  const totalRevenue = 445200;
  const pendingDispatchCount = 3;

  const handleDeleteListing = (id: string) => {
    if (confirm('Permanently decommission this listing from swadeshi network pipelines?')) {
      setSellerProducts(sellerProducts.filter(p => p.id !== id));
    }
  };

  const handleAddProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price || !stock || !desc) {
      alert('Kindly fill in all product coordinates.');
      return;
    }
    
    const parsedPrice = parseInt(price);
    const parsedStock = parseInt(stock);

    const newProd: Product = {
      id: `prod-merchant-${Date.now()}`,
      name,
      categoryId: 'cat-1',
      categoryName: category,
      brandId: 'brand-1',
      brandName: 'Kanchipuram Silks Co.',
      sellerId: 'seller-1',
      sellerName: 'Kanchipuram Silks Co.',
      images: [
        'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500&auto=format&fit=crop&q=60' // premium saree placeholder
      ],
      currentPrice: parsedPrice,
      originalPrice: Math.round(parsedPrice * 1.2),
      discountPercent: 20,
      rating: 4.8,
      reviewsCount: 1,
      stock: parsedStock,
      isNew: true,
      variants: {
        colors: ['Crimson Red', 'Emerald Green'],
        sizes: ['6 Yards Standard']
      },
      specifications: [
        { label: 'Origin Sourced', value: 'Tamil Nadu weaving mills' },
        { label: 'Authenticity Certification', value: 'Silk Mark Certified' }
      ],
      description: desc,
      longDescription: desc
    };

    setSellerProducts([newProd, ...sellerProducts]);
    setShowAddForm(false);
    setName('');
    setPrice('');
    setStock('');
    setDesc('');
  };

  const handleAddCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode || !newCouponPct) return;
    setCoupons([
      ...coupons,
      { code: newCouponCode.substring(0, 10).toUpperCase(), discount: parseInt(newCouponPct), active: true }
    ]);
    setNewCouponCode('');
    setNewCouponPct('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-left">
      
      {/* 1. SELLER LOGO MODULE */}
      <div className="bg-[#021430] rounded-2xl p-6 sm:p-8 text-white flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm mb-8 relative overflow-hidden select-none">
        <div className="absolute top-0 right-0 p-3 text-white/5 text-9xl">🏦</div>
        
        <div className="space-y-1">
          <p className="text-[10px] text-orange-300 font-bold uppercase tracking-wider font-mono">Verified Swadeshi Manufacturer Hub</p>
          <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight font-display flex items-center gap-2">
            <Building className="text-[#f28500]" />
            <span>Kanchipuram Weaving Syndicate</span>
          </h1>
          <p className="text-xs text-orange-100/80 mt-1">Loom clusters node certified: Kanchipuram District, Tamil Nadu</p>
        </div>

        {/* Dynamic counters strip */}
        <div className="flex gap-4 sm:gap-6 flex-wrap">
          <div className="text-left font-semibold">
            <span className="text-[10px] text-orange-300 uppercase font-mono block">Registered volume</span>
            <p className="text-base sm:text-lg font-black text-white">₹{totalRevenue.toLocaleString('en-IN')}</p>
          </div>
          <div className="text-left border-l border-orange-500/20 pl-4 font-semibold">
            <span className="text-[10px] text-orange-300 uppercase font-mono block">Weigher Listings</span>
            <p className="text-base sm:text-lg font-black text-white">{sellerProducts.length} Live Items</p>
          </div>
          <div className="text-left border-l border-orange-500/20 pl-4 font-semibold">
            <span className="text-[10px] text-orange-300 uppercase font-mono block">Dispatch cues</span>
            <p className="text-base sm:text-lg font-black text-[#f28500]">{pendingDispatchCount} Cargo</p>
          </div>
        </div>
      </div>

      {/* 2. CHIC SIDE CONTROLLERS */}
      <div className="flex gap-4 border-b border-gray-100 pb-3 mb-8 text-xs font-bold font-mono">
        <button 
          onClick={() => setActiveTab('analytics')}
          className={`pb-1 px-1 transition relative flex items-center gap-1.5 ${activeTab === 'analytics' ? 'text-[#f28500] font-black' : 'text-gray-400 hover:text-black'}`}
        >
          <Eye size={14} />
          <span>Real-time Analytics Desk</span>
          {activeTab === 'analytics' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#f28500]" />}
        </button>
        <button 
          onClick={() => setActiveTab('listings')}
          className={`pb-1 px-1 transition relative flex items-center gap-1.5 ${activeTab === 'listings' ? 'text-[#f28500] font-black' : 'text-gray-400 hover:text-black'}`}
        >
          <Package size={14} />
          <span>Syndicate Listings ({sellerProducts.length})</span>
          {activeTab === 'listings' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#f28500]" />}
        </button>
        <button 
          onClick={() => setActiveTab('coupons')}
          className={`pb-1 px-1 transition relative flex items-center gap-1.5 ${activeTab === 'coupons' ? 'text-[#f28500] font-black' : 'text-gray-400 hover:text-black'}`}
        >
          <Percent size={14} />
          <span>Campaign Coupons</span>
          {activeTab === 'coupons' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#f28500]" />}
        </button>
      </div>

      {/* 3. DYNAMIC CONTENT VIEWS */}

      {/* Tab A: Analytics Desk */}
      {activeTab === 'analytics' && (
        <div className="space-y-8">
          
          {/* Micro indicators cards */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4 text-left font-semibold">
              <div className="h-10 w-10 bg-orange-50 rounded-lg flex items-center justify-center text-[#f28500]"><DollarSign size={18} /></div>
              <div>
                <p className="text-[10px] text-gray-400 uppercase font-mono block">Integrated Revenue</p>
                <p className="text-sm font-black text-gray-800">₹{totalRevenue.toLocaleString('en-IN')}</p>
              </div>
            </div>
            
            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4 text-left font-semibold">
              <div className="h-10 w-10 bg-emerald-50 rounded-lg flex items-center justify-center text-green-600"><Package size={18} /></div>
              <div>
                <p className="text-[10px] text-gray-400 uppercase font-mono block">Fulfillment rate</p>
                <p className="text-sm font-black text-gray-800">99.2% Approved</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4 text-left font-semibold">
              <div className="h-10 w-10 bg-amber-50 rounded-lg flex items-center justify-center text-amber-500"><Truck size={18} /></div>
              <div>
                <p className="text-[10px] text-gray-400 uppercase font-mono block">Cues in post</p>
                <p className="text-sm font-black text-gray-800">3 Airway Billets</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4 text-left font-semibold">
              <div className="h-10 w-10 bg-orange-50 rounded-lg flex items-center justify-center text-[#f28500]"><Percent size={18} /></div>
              <div>
                <p className="text-[10px] text-gray-400 uppercase font-mono block">Dynamic Campaigns</p>
                <p className="text-sm font-black text-gray-800">4 Promo Codes</p>
              </div>
            </div>
          </div>

          {/* charts layout grids split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Daily volume line area chart (8 COLS) */}
            <div className="lg:col-span-8 bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-4">
              <h3 className="text-xs font-bold text-gray-800 uppercase tracking-widest font-mono">Daily volume metrics over terminal post channels</h3>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueLogsData}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f28500" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#f28500" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} tickLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                    <Tooltip formatter={(value) => [`₹${(value as number).toLocaleString()}`, 'Daily Income']} />
                    <Area type="monotone" dataKey="revenue" stroke="#f28500" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* category metrics (4 COLS) */}
            <div className="lg:col-span-4 bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-4">
              <h3 className="text-xs font-bold text-gray-800 uppercase tracking-widest font-mono">Cluster Stocks</h3>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={categoryInventoryData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={9} tickLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} />
                    <Tooltip />
                    <Bar dataKey="stock" fill="#f28500" radius={[4, 4, 0, 0]} barSize={25} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* Tab B: Syndicate Listings */}
      {activeTab === 'listings' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center pb-2 border-b border-gray-100">
            <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wide">Dynamic catalog inventories</h3>
            <button 
              onClick={() => setShowAddForm(!showAddForm)}
              className="bg-[#f28500] hover:bg-orange-600 text-white font-bold text-xs py-2 px-5 rounded-lg flex items-center gap-1.5 transition"
            >
              <Plus size={14} /> Add Sourced Item
            </button>
          </div>

          {/* Add product modal form card */}
          {showAddForm && (
            <form onSubmit={handleAddProductSubmit} className="bg-gray-50 border border-orange-100 p-6 rounded-2xl grid grid-cols-1 sm:grid-cols-2 gap-4">
              <p className="text-xs font-bold text-orange-950 uppercase tracking-wider font-mono sm:col-span-2">Register Loom Handloom Product</p>
              
              <div className="space-y-1.5">
                <label className="text-[10px] text-gray-400 font-bold uppercase">Product Title</label>
                <input 
                  type="text" 
                  placeholder="e.g. Royal Silk Brocade Saree" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)}
                  className="w-full text-xs font-semibold px-3 py-2 bg-white border border-gray-150 rounded"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] text-gray-400 font-bold uppercase">Category</label>
                <select 
                  value={category} 
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full text-xs font-semibold px-3 py-2 bg-white border border-gray-150 rounded select-none cursor-pointer"
                >
                  <option value="Ethnic Sarees">Ethnic Handloom Sarees</option>
                  <option value="Footwear">Handcrafted Leather Footwear</option>
                  <option value="Essential Oils">Pure Wellness Essential Oils</option>
                  <option value="Pure Spices">Organic Spices Basket</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] text-gray-400 font-bold uppercase">Our Wholesale Price (₹)</label>
                <input 
                  type="number" 
                  placeholder="e.g. 4500" 
                  value={price} 
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full text-xs font-semibold px-3 py-2 bg-white border border-gray-150 rounded"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] text-gray-400 font-bold uppercase">Quantity In Stock</label>
                <input 
                  type="number" 
                  placeholder="e.g. 50" 
                  value={stock} 
                  onChange={(e) => setStock(e.target.value)}
                  className="w-full text-xs font-semibold px-3 py-2 bg-white border border-gray-150 rounded"
                  required
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-[10px] text-gray-400 font-bold uppercase">Product specifications &amp; summary details</label>
                <textarea 
                  placeholder="Elaborate weaving technology, origin verification codes, fiber details..." 
                  value={desc} 
                  onChange={(e) => setDesc(e.target.value)}
                  className="w-full text-xs font-semibold px-3 py-2 bg-white border border-gray-150 rounded h-24"
                  required
                />
              </div>

              <div className="flex gap-2 justify-end sm:col-span-2 pt-2 text-xs">
                <button type="button" onClick={() => setShowAddForm(false)} className="px-4 py-2 font-bold text-gray-500">Cancel</button>
                <button type="submit" className="bg-[#f28500] hover:bg-orange-600 text-white font-bold px-6 py-2 rounded-lg transition duration-200">Deport Sourcing Listing</button>
              </div>
            </form>
          )}

          {/* Listings directory table */}
          <div className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-gray-50 text-gray-400 border-b border-gray-100 font-mono uppercase text-[9px] tracking-widest text-left">
                    <th className="px-4 py-3 font-semibold">Syndicate Sourced Product details</th>
                    <th className="px-4 py-3 font-semibold">Sector</th>
                    <th className="px-4 py-3 font-semibold text-center">Price</th>
                    <th className="px-4 py-3 font-semibold text-center">In-Stock</th>
                    <th className="px-4 py-3 font-semibold text-center">Status</th>
                    <th className="px-4 py-3 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 font-medium">
                  {sellerProducts.map((p) => (
                    <tr key={p.id} className="hover:bg-gray-50/50">
                      <td className="px-4 py-3 flex gap-3 items-center text-left">
                        <img src={p.images[0]} alt="Pic" className="w-8 h-8 rounded object-cover border border-gray-100" />
                        <div>
                          <p className="font-bold text-gray-800 line-clamp-1 truncate max-w-[200px]">{p.name}</p>
                          <p className="text-[10px] text-gray-400 font-mono">ID: {p.id}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-500 font-sans">{p.categoryName}</td>
                      <td className="px-4 py-3 text-center font-bold text-gray-900">₹{p.currentPrice.toLocaleString('en-IN')}</td>
                      <td className={`px-4 py-3 text-center font-bold ${p.stock < 5 ? 'text-red-600' : 'text-gray-700'}`}>{p.stock} units</td>
                      <td className="px-4 py-3 text-center">
                        <span className={`py-0.5 px-2 rounded-full text-[9px] font-bold ${p.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {p.stock > 0 ? 'Live pipeline' : 'Decommissioned'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button 
                          onClick={() => handleDeleteListing(p.id)}
                          className="text-gray-400 hover:text-red-500 transition hover:scale-105 active:scale-95"
                          title="Decommission listing"
                        >
                          <Trash2 size={15} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* Tab C: Campaign Coupons */}
      {activeTab === 'coupons' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 text-left">
          
          {/* List of active campaigns (8 COLS) */}
          <div className="md:col-span-8 bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-gray-800 uppercase tracking-widest font-mono border-b border-gray-50 pb-2">Active Promo Campaigns</h3>
            
            <div className="space-y-3">
              {coupons.map((c) => (
                <div key={c.code} className="p-4 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-3 font-semibold">
                    <span className="h-9 w-9 rounded-full bg-orange-50 flex items-center justify-center text-[#f28500] font-sans">%</span>
                    <div>
                      <p className="text-xs font-bold text-gray-800 font-mono tracking-wide">{c.code}</p>
                      <p className="text-[10px] text-[#f28500] font-bold">{c.discount}% Discount Rate Applied</p>
                    </div>
                  </div>
                  
                  <span className={`py-1 px-3 rounded-full text-[9px] font-bold uppercase tracking-wider ${c.active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {c.active ? 'Active logs' : 'Halted'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Create custom coupon (4 COLS) */}
          <div className="md:col-span-4 bg-white p-6 rounded-xl border border-orange-100 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-orange-950 uppercase tracking-widest font-mono">Create Coupon</h3>
            
            <form onSubmit={handleAddCoupon} className="space-y-4">
              <div className="space-y-1.5 text-xs font-bold">
                <label className="text-gray-400 uppercase text-[9px]">Promo Code Title</label>
                <input 
                  type="text" 
                  placeholder="e.g. FESTIVE20" 
                  value={newCouponCode}
                  onChange={(e) => setNewCouponCode(e.target.value)}
                  className="w-full p-2 bg-gray-50 border border-gray-100 rounded focus:bg-white uppercase font-semibold"
                  required
                />
              </div>

              <div className="space-y-1.5 text-xs font-bold">
                <label className="text-gray-400 uppercase text-[9px]">Discount Percentage (%)</label>
                <input 
                  type="number" 
                  min={5} 
                  max={50}
                  placeholder="e.g. 20" 
                  value={newCouponPct}
                  onChange={(e) => setNewCouponPct(e.target.value)}
                  className="w-full p-2 bg-gray-50 border border-gray-100 rounded focus:bg-white font-mono"
                  required
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-[#f28500] hover:bg-orange-600 text-white font-bold text-xs py-2.5 rounded transition shadow duration-200 cursor-pointer"
              >
                Launch Promo Code
              </button>
            </form>
          </div>

        </div>
      )}

    </div>
  );
}
