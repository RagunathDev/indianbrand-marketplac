import React, { useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import ProductsView from './components/ProductsView';
import ProductDetailView from './components/ProductDetailView';
import CartView from './components/CartView';
import CheckoutView from './components/CheckoutView';
import OrderSuccessView from './components/OrderSuccessView';
import AuthView from './components/AuthView';
import CustomerDashboard from './components/CustomerDashboard';
import SellerDashboard from './components/SellerDashboard';
import AdminDashboard from './components/AdminDashboard';
import { useStore } from './store';
import { Sparkles, X } from 'lucide-react';

export default function App() {
  const { currentView, setView } = useStore();

  // Scroll to top on view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as any });
  }, [currentView]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50/50 text-gray-900 selection:bg-[#f28500]/20 selection:text-[#f28500] font-sans antialiased text-center">
      
      {/* 1. TOP ANNOUNCEMENT BROADCAST BANNER */}
      <div className="bg-[#021430] text-gray-100 text-[10px] sm:text-xs py-2 px-4 flex items-center justify-center gap-2 select-none relative overflow-hidden font-semibold">
        <Sparkles size={12} className="text-[#f28500] animate-pulse shrink-0" />
        <span className="tracking-wide uppercase text-[#f28500] font-mono font-bold">LATEST CAMPAIGN:</span>
        <span className="truncate max-w-[280px] sm:max-w-none">Independence Day Sale is active! Apply code "SWADESHI" for Flat 15% instant savings.</span>
        <span className="hidden md:inline text-white/50">| Sourced Direct From Loom Clusters</span>
      </div>

      {/* 2. GLOBAL STICKY HEADER */}
      <Header />

      {/* 3. DYNAMIC BODY PORTAL ROUTER */}
      <main className="flex-grow">
        {currentView === 'home' && <HomeView />}
        {currentView === 'products' && <ProductsView />}
        {currentView === 'product-detail' && <ProductDetailView />}
        {currentView === 'cart' && <CartView />}
        {currentView === 'checkout' && <CheckoutView />}
        {currentView === 'order-success' && <OrderSuccessView />}
        {currentView === 'auth' && <AuthView />}
        {currentView === 'customer-dash' && <CustomerDashboard />}
        {currentView === 'seller-dash' && <SellerDashboard />}
        {currentView === 'admin-dash' && <AdminDashboard />}
      </main>

      {/* 4. GLOBAL FOOTER CONTAINER */}
      <Footer />

    </div>
  );
}
