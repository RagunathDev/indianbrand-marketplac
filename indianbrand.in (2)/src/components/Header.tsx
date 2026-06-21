import React, { useState } from 'react';
import { useStore, ActiveView } from '../store';
import { categories, brands } from '../mockData';
import { 
  Search, 
  Heart, 
  ShoppingCart, 
  User as UserIcon, 
  Menu, 
  ChevronDown, 
  Tag, 
  Percent, 
  Sparkles, 
  Globe, 
  Boxes,
  HelpCircle,
  Truck,
  ShieldCheck,
  Building,
  LogOut,
  X,
  LayoutDashboard
} from 'lucide-react';

export default function Header() {
  const { 
    currentView, 
    setView, 
    currentUser, 
    setUserRole, 
    cart, 
    wishlist, 
    setFilters,
    resetFilters,
    logout
  } = useStore();
  
  const [catMenuOpen, setCatMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const [searchCategory, setSearchCategory] = useState('all');
  
  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setFilters({ 
      searchQuery: searchInput, 
      selectedCategoryId: searchCategory === 'all' ? null : searchCategory 
    });
    setView('products');
  };

  const selectCategory = (catId: string | null) => {
    setFilters({ selectedCategoryId: catId });
    setView('products');
    setCatMenuOpen(false);
  };

  const handleRoleChange = (role: 'customer' | 'seller' | 'admin') => {
    setUserRole(role);
    setProfileOpen(false);
    if (role === 'customer') {
      setView('home');
    } else if (role === 'seller') {
      setView('seller-dash');
    } else {
      setView('admin-dash');
    }
  };

  return (
    <header className="w-full bg-white/80 backdrop-blur-xl border-b border-slate-200/50 sticky top-0 z-50 premium-shadow">
      {/* 1. TOP UTILITY LINE */}
      <div className="bg-[#021430] text-gray-300 text-xs py-2 px-4 sm:px-6 lg:px-8 border-b border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-orange-400">
              <Truck size={13} />
              <span>Pan India Delivery (Free on spends &gt; ₹2,000)</span>
            </span>
            <span className="hidden sm:inline text-gray-500">|</span>
            <span className="hidden sm:inline">100% Sourced Direct from Local Manufacturers</span>
          </div>
          <div className="flex items-center gap-4 font-medium">
            <button onClick={() => handleRoleChange('seller')} className="hover:text-white transition flex items-center gap-1">
              <Building size={13} /> Become a Seller
            </button>
            <span className="text-gray-600">|</span>
            <button onClick={() => setView('faq')} className="hover:text-white transition flex items-center gap-1">
              <ShieldCheck size={13} /> Buyer Protection
            </button>
            <span className="text-gray-600">|</span>
            {currentUser?.role === 'customer' && (
              <button onClick={() => setView('customer-dash')} className="hover:text-white transition">
                Track Order
              </button>
            )}
            <span className="text-gray-600">|</span>
            <button onClick={() => setView('faq')} className="hover:text-white transition flex items-center gap-1">
              <HelpCircle size={13} /> Help Center
            </button>
          </div>
        </div>
      </div>

      {/* 2. MAIN LOGO & ACTION ROW */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo and Brand tagline */}
        <div className="flex items-center justify-between w-full md:w-auto">
          <div 
            onClick={() => { resetFilters(); setView('home'); }} 
            className="cursor-pointer group flex flex-col"
          >
            <div className="flex items-center gap-1 text-2xl font-bold tracking-tight">
              <span className="text-[#021430] font-sans">Indian</span>
              <span className="text-[#f28500] font-display font-extrabold italic">Brand</span>
              <span className="text-orange-600 text-sm font-sans font-medium">.in</span>
            </div>
            <span className="text-[10px] text-gray-400 font-sans tracking-widest uppercase">
              Discover India. Buy Swadeshi. Grow India.
            </span>
          </div>
          
          {/* Mobile indicator buttons */}
          <div className="flex md:hidden items-center gap-3">
            <button 
              onClick={() => setView('cart')} 
              className="relative p-2 text-slate-700 hover:text-[#f28500] transition"
              id="mobile-cart-btn"
            >
              <ShoppingCart size={22} />
              {totalCartItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-orange-500 to-red-600 text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                  {totalCartItems}
                </span>
              )}
            </button>
            <button 
              onClick={() => handleRoleChange('seller')}
              className="bg-orange-50 text-[#f28500] text-[11px] font-bold py-1 px-2.5 rounded-full border border-orange-200"
            >
              Sell
            </button>
          </div>
        </div>

        {/* Dynamic Interactive Search Form */}
        <form onSubmit={handleSearch} className="w-full md:max-w-2xl flex items-center border border-gray-200 rounded-lg overflow-hidden focus-within:border-[#f28500] focus-within:ring-2 focus-within:ring-orange-100 transition bg-slate-50 premium-shadow">
          <div className="hidden sm:flex items-center px-3 border-r border-gray-200 bg-white text-gray-500 text-xs font-semibold shrink-0 cursor-pointer">
            <select 
              value={searchCategory}
              onChange={(e) => setSearchCategory(e.target.value)}
              className="bg-transparent border-none outline-none pr-6 py-2.5 hover:text-[#021430] cursor-pointer"
            >
              <option value="all">All Categories</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>
          <div className="relative flex-grow">
            <input 
              type="text" 
              placeholder="Search premium apparel, high-tech tools, organic wellness products..." 
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full px-4 py-2.5 bg-transparent text-sm text-[#021430] placeholder-gray-400 outline-none"
            />
            {searchInput && (
              <button 
                type="button" 
                onClick={() => setSearchInput('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X size={15} />
              </button>
            )}
          </div>
          <button 
            type="submit" 
            className="bg-[#f28500] hover:bg-orange-600 text-white px-6 py-3 font-semibold text-sm transition shrink-0 flex items-center gap-1.5 cursor-pointer shadow-sm"
          >
            <Search size={16} />
            <span className="hidden sm:inline">Search</span>
          </button>
        </form>

        {/* User Account Controls & Cart Icons */}
        <div className="hidden md:flex items-center gap-6">
          {/* Active Persona Badge Display */}
          <div className="flex flex-col text-right">
            <span className="text-[10px] text-gray-400 font-mono tracking-wider uppercase">Active Persona</span>
            <div className="flex items-center gap-1.5">
              <span className={`h-2 w-2 rounded-full ${
                currentUser?.role === 'customer' ? 'bg-green-500' :
                currentUser?.role === 'seller' ? 'bg-[#021430]' : 'bg-red-500'
              }`} />
              <span className="text-xs font-bold text-gray-700 capitalize">
                {currentUser?.role === 'admin' ? 'Master Admin' : currentUser?.role}
              </span>
            </div>
          </div>          {/* Quick Profile Drawer Trigger */}
          <div className="relative">
            <div 
              onClick={() => {
                if (!currentUser) {
                  setView('auth');
                } else {
                  setProfileOpen(!profileOpen);
                }
              }}
              className="flex items-center gap-2 cursor-pointer group py-1"
            >
              <button className="h-9 w-9 rounded-full bg-orange-50 border border-orange-100 flex items-center justify-center text-[#f28500] group-hover:bg-[#f28500] group-hover:text-white transition overflow-hidden">
                {currentUser?.avatarUrl ? (
                  <img src={currentUser.avatarUrl} alt="Avatar" className="h-full w-full object-cover" />
                ) : (
                  <UserIcon size={18} />
                )}
              </button>
              <div className="text-left leading-tight hidden lg:block">
                <p className="text-[10px] text-slate-400 font-sans">
                  {currentUser ? 'Namaste' : 'Namaste, Guest'}
                </p>
                <p className="text-xs font-bold text-slate-700 group-hover:text-[#f28500] transition flex items-center gap-0.5">
                  {currentUser ? currentUser.name.split(' ')[0] : 'Login / SignUp'}
                  {currentUser && <ChevronDown size={12} className="text-slate-400" />}
                </p>
              </div>
            </div>

            {/* Premium Interactive Dropdown */}
            {profileOpen && currentUser && (
              <div className="absolute right-0 mt-2.5 w-64 bg-white rounded-xl border border-slate-100 shadow-2xl py-3 z-50 animate-float-short">
                <div className="px-4 py-2 border-b border-slate-50 mb-2">
                  <p className="text-xs text-slate-400">Authenticated user</p>
                  <p className="text-sm font-bold text-slate-800">{currentUser?.name}</p>
                  <p className="text-[11px] text-[#f28500] font-medium">{currentUser?.email}</p>
                </div>
                
                {/* Simulated Quick Role Swapper */}
                <div className="px-3 py-1 bg-orange-50/50 mx-2.5 rounded-lg border border-orange-100/40 mb-2">
                  <p className="text-[10px] text-slate-500 font-semibold mb-1">Switch Role Dashboard:</p>
                  <div className="grid grid-cols-3 gap-1">
                    <button 
                      onClick={() => handleRoleChange('customer')}
                      className={`text-[10px] font-bold py-1 rounded transition ${currentUser?.role === 'customer' ? 'bg-[#f28500] text-white' : 'bg-white text-slate-600 hover:bg-slate-100'}`}
                    >
                      Buyer
                    </button>
                    <button 
                      onClick={() => handleRoleChange('seller')}
                      className={`text-[10px] font-bold py-1 rounded transition ${currentUser?.role === 'seller' ? 'bg-[#021430] text-white' : 'bg-white text-slate-600 hover:bg-slate-100'}`}
                    >
                      Seller
                    </button>
                    <button 
                      onClick={() => handleRoleChange('admin')}
                      className={`text-[10px] font-bold py-1 rounded transition ${currentUser?.role === 'admin' ? 'bg-[#ea580c] text-white' : 'bg-white text-slate-600 hover:bg-slate-100'}`}
                    >
                      Admin
                    </button>
                  </div>
                </div>

                <div className="py-1">
                  {currentUser?.role === 'customer' && (
                    <>
                      <button onClick={() => { setView('customer-dash'); setProfileOpen(false); }} className="w-full text-left px-4 py-1.5 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#f28500] font-medium transition flex items-center gap-2">
                        <LayoutDashboard size={14} /> My Profile Dashboard
                      </button>
                      <button onClick={() => { setView('customer-dash'); setProfileOpen(false); }} className="w-full text-left px-4 py-1.5 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#f28500] font-medium transition flex items-center gap-2">
                        <Boxes size={14} /> Order Logs & Tracking
                      </button>
                    </>
                  )}
                  {currentUser?.role === 'seller' && (
                    <button onClick={() => { setView('seller-dash'); setProfileOpen(false); }} className="w-full text-left px-4 py-1.5 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#f28500] font-medium transition flex items-center gap-2">
                      <LayoutDashboard size={14} /> Seller Control Cockpit
                    </button>
                  )}
                  {currentUser?.role === 'admin' && (
                    <button onClick={() => { setView('admin-dash'); setProfileOpen(false); }} className="w-full text-left px-4 py-1.5 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#f28500] font-medium transition flex items-center gap-2">
                      <LayoutDashboard size={14} /> Global Admin Central
                    </button>
                  )}
                </div>
                
                <div className="border-t border-gray-50 mt-2 pt-2 px-4">
                  <button 
                    onClick={() => {
                      logout();
                      setView('auth');
                      setProfileOpen(false);
                    }}
                    className="w-full flex items-center gap-2 text-xs font-semibold text-red-650 hover:text-red-750 transition"
                  >
                    <LogOut size={13} /> Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Wishlist Icon */}
          <button 
            onClick={() => { setFilters({ sortBy: 'popular' }); setView('customer-dash'); }}
            className="relative p-2 text-slate-600 hover:text-[#f28500] transition group"
            title="My Wishlist"
          >
            <Heart size={21} className="group-hover:scale-110 transition" />
            {wishlist.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-orange-500 text-white text-[9px] font-bold h-4 w-4 rounded-full flex items-center justify-center animate-pulse">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Cart Icon */}
          <button 
            onClick={() => setView('cart')}
            className="relative p-2 text-slate-600 hover:text-[#f28500] transition group"
            title="My Cart"
          >
            <ShoppingCart size={21} className="group-hover:scale-110 transition" />
            {totalCartItems > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-gradient-to-r from-orange-500 to-red-600 text-white text-[9px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                {totalCartItems}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* 3. LOWER CATEGORY LIST & NAVIGATION LINKS */}
      <div className="border-t border-slate-100 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-6 overflow-x-auto no-scrollbar scroll-smooth py-1 sm:py-0">
            {/* Category Mega dropdown button */}
            <div className="relative shrink-0">
              <button 
                onClick={() => setCatMenuOpen(!catMenuOpen)}
                className="bg-[#021430] hover:bg-[#032353] text-white px-4 py-3 text-xs sm:text-sm font-bold tracking-tight transition flex items-center gap-2"
              >
                <Menu size={15} />
                <span>Shop by Categories</span>
                <ChevronDown size={14} className={`transition-transform duration-200 ${catMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Mega Category Menu */}
              {catMenuOpen && (
                <div className="absolute left-0 mt-0 w-80 bg-white rounded-b-xl border-x border-b border-slate-100 shadow-2xl z-55 py-2.5">
                  <p className="px-4 py-1.5 text-[10px] text-slate-400 font-bold tracking-wider uppercase font-mono">Select Core Category</p>
                  <div className="divide-y divide-slate-50 max-h-96 overflow-y-auto">
                    {categories.map((cat) => (
                      <div 
                        key={cat.id} 
                        onClick={() => selectCategory(cat.id)}
                        className="px-4 py-2.5 hover:bg-orange-50/40 cursor-pointer flex items-center justify-between group transition"
                      >
                        <div>
                          <p className="text-xs font-bold text-slate-800 group-hover:text-[#f28500] transition">{cat.name}</p>
                          <p className="text-[10px] text-slate-400 truncate w-60">{cat.description}</p>
                        </div>
                        <ChevronDown size={14} className="text-slate-300 -rotate-90 group-hover:text-[#f28500] transition" />
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-slate-100 mt-2 pt-2 px-4 pb-1">
                    <button 
                      onClick={() => selectCategory(null)}
                      className="w-full text-center bg-orange-50 hover:bg-[#f28500] hover:text-white transition text-[11px] font-bold text-[#f28500] py-2 rounded-lg"
                    >
                      View All Products
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Standard navigation links */}
            <nav className="flex items-center gap-1 sm:gap-4 md:gap-6 text-xs sm:text-sm font-bold text-slate-700 shrink-0 select-none">
              <button 
                onClick={() => { resetFilters(); setView('home'); }}
                className={`py-3.5 px-1 border-b-2 hover:text-[#f28500] transition ${currentView === 'home' ? 'border-[#f28500] text-[#f28500]' : 'border-transparent text-slate-500'}`}
              >
                Home
              </button>
              <button 
                onClick={() => { resetFilters(); setView('products'); }}
                className={`py-3.5 px-1 border-b-2 hover:text-[#f28500] transition ${currentView === 'products' ? 'border-[#f28500] text-[#f28500]' : 'border-transparent text-slate-500'}`}
              >
                Products
              </button>
              <button 
                onClick={() => { setFilters({ sortBy: 'popular' }); setView('products'); }}
                className="py-3.5 px-1 hover:text-[#f28500] text-slate-500 transition hidden lg:inline-block"
              >
                Brands
              </button>
              <button 
                onClick={() => { setFilters({ sortBy: 'best-rating' }); setView('products'); }}
                className="py-3.5 px-1 hover:text-[#f28500] text-rose-500 transition flex items-center gap-1"
              >
                <Tag size={13} /> Deals
              </button>
              <button 
                onClick={() => { setFilters({ sortBy: 'newest' }); setView('products'); }}
                className="py-3.5 px-1 hover:text-[#f28500] text-orange-600 transition flex items-center gap-1"
              >
                <Sparkles size={13} /> New Launches
              </button>
              <button 
                onClick={() => { setFilters({ selectedCategoryId: 'cat-crafts' }); setView('products'); }}
                className="py-3.5 px-1 hover:text-[#f28500] text-[#006400] transition flex items-center gap-1 hidden md:flex"
              >
                <Globe size={13} /> Made in India
              </button>
              <button 
                onClick={() => setView('about')}
                className="py-3.5 px-1 hover:text-[#f28500] text-slate-500 transition hidden sm:inline-block"
              >
                About Us
              </button>
            </nav>
          </div>

          <div className="hidden xl:flex items-center gap-2">
            <span className="flex items-center gap-1 text-xs shrink-0 font-bold text-[#f28500] bg-orange-50 border border-orange-100 py-1.5 px-3 rounded-full">
              <Percent size={13} /> Exclusive Seller Hub
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
