import React, { useState } from 'react';
import { useStore } from '../store';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  BarChart, 
  Bar 
} from 'recharts';
import { 
  ShieldCheck, 
  Users, 
  FileCheck, 
  TrendingUp, 
  DollarSign, 
  Clipboard, 
  AlertOctagon, 
  Check, 
  X, 
  Bell,
  Sliders
} from 'lucide-react';

export default function AdminDashboard() {
  const { setFilters } = useStore();
  const [activeTab, setActiveTab] = useState<'cockpit' | 'requests' | 'bulletins'>('cockpit');

  // Simulated validation queue
  const [sellerQueue, setSellerQueue] = useState([
    { id: 'req-1', name: 'Banarasi Brocades Hub', sector: 'Ethnic Handlooms', region: 'Varanasi, UP', certified: false },
    { id: 'req-2', name: 'Bastar Terracotta Co.', sector: 'Clay Pottery', region: 'Bastar, CG', certified: false },
    { id: 'req-3', name: 'Jaipur Blue Craft', sector: 'Glazed Pottery', region: 'Jaipur, Rajasthan', certified: true },
  ]);

  // Public announcements bulletins
  const [bulletins, setBulletins] = useState([
    { id: 'b-1', text: 'Independence Day IndianBrand.in Mega Swadeshi Campaign launches live tomorrow!' },
    { id: 'b-2', text: 'Shipping logs updated under India Post Speed Air networks for faster cargo terminal handovers.' }
  ]);
  const [newBulletinText, setNewBulletinText] = useState('');

  // Daily processing volume logs
  const platformSalesLogs = [
    { label: 'Week 1', orders: 120, revenue: 1245000 },
    { label: 'Week 2', orders: 180, revenue: 1890000 },
    { label: 'Week 3', orders: 240, revenue: 2450000 },
    { label: 'Week 4', orders: 410, revenue: 4250000 },
  ];

  // Category conversion percentage data
  const sectorShareData = [
    { sector: 'Sarees', share: 42 },
    { sector: 'Glassware', share: 18 },
    { sector: 'Essential Oils', share: 15 },
    { sector: 'Handcrafted Shoes', share: 13 },
    { sector: 'Organic Spices', share: 12 },
  ];

  const handleApproveSeller = (id: string) => {
    setSellerQueue(sellerQueue.map(s => s.id === id ? { ...s, certified: true } : s));
  };

  const handleHoldSeller = (id: string) => {
    setSellerQueue(sellerQueue.filter(s => s.id !== id));
  };

  const handlePublishBulletin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBulletinText.trim()) return;
    setBulletins([
      { id: `b-${Date.now()}`, text: newBulletinText },
      ...bulletins
    ]);
    setNewBulletinText('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-left">
      
      {/* 1. PLATINUM ADMIN HEADER COVER */}
      <div className="bg-[#021430] border-2 border-red-900/30 rounded-2xl p-6 sm:p-8 text-white flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm mb-8 relative overflow-hidden select-none">
        {/* Background decal */}
        <div className="absolute top-0 right-0 p-3 text-red-500/5 text-9xl">🛡️</div>
        
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
            <p className="text-[10px] text-red-400 font-bold uppercase tracking-wider font-mono">Platform Integrity Command Cockpit</p>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight font-display flex items-center gap-2">
            <ShieldCheck className="text-red-500" />
            <span>National Directory Overseer</span>
          </h1>
          <p className="text-xs text-gray-400 mt-1">Insured GST standard transactions, syndicate certification checker</p>
        </div>

        {/* Global totals strip */}
        <div className="flex gap-4 sm:gap-6 flex-wrap">
          <div className="text-left font-semibold">
            <span className="text-[10px] text-gray-400 uppercase font-mono block">Aggregate Value Processed</span>
            <p className="text-base sm:text-lg font-black text-white">₹42,50,000</p>
          </div>
          <div className="text-left border-l border-gray-700 pl-4 font-semibold">
            <span className="text-[10px] text-gray-400 uppercase font-mono block">Registered Merchants</span>
            <p className="text-base sm:text-lg font-black text-white">45 Loom Nodes</p>
          </div>
          <div className="text-left border-l border-gray-700 pl-4 font-semibold">
            <span className="text-[10px] text-gray-400 uppercase font-mono block">Validations Pending</span>
            <p className="text-base sm:text-lg font-black text-red-450 text-red-500">
              {sellerQueue.filter(s => !s.certified).length} Requests
            </p>
          </div>
        </div>
      </div>

      {/* 2. TAB CONTROLS */}
      <div className="flex gap-4 border-b border-gray-100 pb-3 mb-8 text-xs font-bold font-mono">
        <button 
          onClick={() => setActiveTab('cockpit')}
          className={`pb-1 px-1 transition relative flex items-center gap-1.5 ${activeTab === 'cockpit' ? 'text-red-650 text-red-600 font-black' : 'text-gray-400 hover:text-black'}`}
        >
          <TrendingUp size={14} />
          <span>Macro transaction telemetry</span>
          {activeTab === 'cockpit' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-600" />}
        </button>
        <button 
          onClick={() => setActiveTab('requests')}
          className={`pb-1 px-1 transition relative flex items-center gap-1.5 ${activeTab === 'requests' ? 'text-red-750 text-red-650 text-red-600 font-black' : 'text-gray-400 hover:text-black'}`}
        >
          <FileCheck size={14} />
          <span>Syndicate Validation Pipeline ({sellerQueue.filter(s => !s.certified).length})</span>
          {activeTab === 'requests' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-600" />}
        </button>
        <button 
          onClick={() => setActiveTab('bulletins')}
          className={`pb-1 px-1 transition relative flex items-center gap-1.5 ${activeTab === 'bulletins' ? 'text-red-650 text-red-600 font-black' : 'text-gray-400 hover:text-black'}`}
        >
          <Bell size={14} />
          <span>Announcements &amp; Bulletins</span>
          {activeTab === 'bulletins' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-600" />}
        </button>
      </div>

      {/* 3. CORE DISPLAY PANELS */}

      {/* Tab A: Platform Cockpit */}
      {activeTab === 'cockpit' && (
        <div className="space-y-8">
          
          {/* Platform Performance Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4 text-left font-semibold">
              <div className="h-10 w-10 bg-red-50 rounded-lg flex items-center justify-center text-red-600"><DollarSign size={18} /></div>
              <div>
                <p className="text-[10px] text-gray-400 uppercase font-mono block">Aggregate GTV</p>
                <p className="text-sm font-black text-gray-800">₹42.5 Lakhs</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4 text-left font-semibold">
              <div className="h-10 w-10 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600"><Users size={18} /></div>
              <div>
                <p className="text-[10px] text-gray-400 uppercase font-mono block">Verified Buyers</p>
                <p className="text-sm font-black text-gray-800">1,450 Users</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4 text-left font-semibold">
              <div className="h-10 w-10 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600"><Clipboard size={18} /></div>
              <div>
                <p className="text-[10px] text-gray-400 uppercase font-mono block">Certified catalogs</p>
                <p className="text-sm font-black text-gray-800">100 Products</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4 text-left font-semibold">
              <div className="h-10 w-10 bg-amber-50 rounded-lg flex items-center justify-center text-amber-500"><AlertOctagon size={18} /></div>
              <div>
                <p className="text-[10px] text-gray-400 uppercase font-mono block">Terminal System Status</p>
                <p className="text-sm font-black text-green-700 flex items-center gap-1">
                  <Check size={14} /> 100% Online
                </p>
              </div>
            </div>
          </div>

          {/* charts layout row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Sales revenue charts area (8 COLS) */}
            <div className="lg:col-span-8 bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-4">
              <h3 className="text-xs font-bold text-gray-800 uppercase tracking-widest font-mono">Platform Monthly processing telemetry</h3>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={platformSalesLogs}>
                    <defs>
                      <linearGradient id="colorPlatRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#dc2626" stopOpacity={0.15}/>
                        <stop offset="95%" stopColor="#dc2626" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="label" stroke="#94a3b8" fontSize={11} tickLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                    <Tooltip formatter={(value) => [`₹${(value as number).toLocaleString()}`, 'GTV Processed']} />
                    <Area type="monotone" dataKey="revenue" stroke="#dc2626" strokeWidth={3} fillOpacity={1} fill="url(#colorPlatRevenue)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* sector share bar charts (4 COLS) */}
            <div className="lg:col-span-4 bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-4">
              <h3 className="text-xs font-bold text-gray-800 uppercase tracking-widest font-mono">Sector Conversions (%)</h3>
              <div className="h-72 w-full font-serif text-[10px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={sectorShareData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                    <XAxis type="number" stroke="#94a3b8" fontSize={9} />
                    <YAxis dataKey="sector" type="category" stroke="#94a3b8" fontSize={9} tickLine={false} />
                    <Tooltip />
                    <Bar dataKey="share" fill="#021430" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* Tab B: Syndicate Validation requests */}
      {activeTab === 'requests' && (
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-4">
          <h3 className="text-xs font-bold text-gray-800 uppercase tracking-widest font-mono border-b border-gray-50 pb-2">Loom Weaving cluster validation requests</h3>
          
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="bg-gray-50 text-gray-400 font-mono uppercase text-[9px] border-b border-gray-100">
                  <th className="px-4 py-3">Applicant Cluster Node</th>
                  <th className="px-4 py-3">Sector</th>
                  <th className="px-4 py-3">Geographic Hub</th>
                  <th className="px-4 py-3 text-center">Security Checks</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 font-semibold text-gray-700">
                {sellerQueue.map((req) => (
                  <tr key={req.id} className="hover:bg-gray-50/20">
                    <td className="px-4 py-4">{req.name}</td>
                    <td className="px-4 py-4 text-orange-600 font-mono text-[10px]">{req.sector}</td>
                    <td className="px-4 py-4 font-sans text-gray-500 font-normal">{req.region}</td>
                    <td className="px-4 py-4 text-center">
                      <span className={`py-1 px-3 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                        req.certified ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                      }`}>
                        {req.certified ? 'Certified Verified' : 'Awaiting physical review'}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-right">
                      {!req.certified ? (
                        <div className="flex gap-2 justify-end text-[10px]">
                          <button 
                            onClick={() => handleApproveSeller(req.id)}
                            className="bg-green-600 text-white font-bold py-1 px-3 rounded hover:bg-green-700 transition"
                          >
                            Verify Approved
                          </button>
                          <button 
                            onClick={() => handleHoldSeller(req.id)}
                            className="bg-gray-100 text-gray-500 hover:text-black hover:bg-gray-200 font-bold py-1 px-3 rounded transition"
                          >
                            Hold Request
                          </button>
                        </div>
                      ) : (
                        <span className="text-green-600 text-xs font-bold flex items-center gap-0.5 justify-end">
                          <Check size={14} /> Completed
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab C: Announcements & Bulletins */}
      {activeTab === 'bulletins' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Publish form (4 COLS) */}
          <div className="md:col-span-4 bg-white p-6 rounded-xl border border-red-150 shadow-sm space-y-4 h-fit">
            <h3 className="text-xs font-bold text-red-900 uppercase tracking-widest font-mono flex items-center gap-1.5">
              <Bell size={14} className="text-red-600" />
              <span>Broadcast Alert</span>
            </h3>
            
            <form onSubmit={handlePublishBulletin} className="space-y-4">
              <div className="space-y-1.5 text-xs font-bold">
                <label className="text-gray-400 uppercase text-[9px]">Announcement Bulletin (displays in public headers)</label>
                <textarea 
                  placeholder="NAMASTE! Festive Swadeshi sale details..." 
                  value={newBulletinText}
                  onChange={(e) => setNewBulletinText(e.target.value)}
                  className="w-full p-2 bg-gray-50 border border-gray-100 rounded focus:bg-white h-24 font-sans font-medium"
                  required
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-[#021430] hover:bg-[#f28500] text-white font-bold text-xs py-2.5 rounded transition shadow-md"
              >
                Broadcast Announcement
              </button>
            </form>
          </div>

          {/* List of active bulletins (8 COLS) */}
          <div className="md:col-span-8 bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-gray-800 uppercase tracking-widest font-mono border-b border-gray-50 pb-2">Active platform announcement logs</h3>
            
            <div className="space-y-3">
              {bulletins.map((b) => (
                <div key={b.id} className="p-4 bg-red-50/30 rounded-xl border border-red-100/40 flex items-start gap-3 text-xs leading-relaxed font-semibold text-gray-700">
                  <span className="h-6 w-6 rounded-full bg-red-100 text-red-700 flex items-center justify-center shrink-0">📢</span>
                  <div>
                    <p className="font-medium text-gray-800">{b.text}</p>
                    <p className="text-[9px] text-gray-400 font-mono mt-1">Status: Active Broadcast Billet</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
