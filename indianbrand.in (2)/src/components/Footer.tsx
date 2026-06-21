import React, { useState } from 'react';
import { useStore } from '../store';
import { 
  Mail, 
  MapPin, 
  PhoneCall, 
  Globe, 
  ShieldCheck, 
  Sparkles, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube 
} from 'lucide-react';

export default function Footer() {
  const { setView, resetFilters } = useStore();
  const [newsEmail, setNewsEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsEmail.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setNewsEmail('');
        setSubscribed(false);
      }, 3000);
    }
  };

  return (
    <footer className="bg-[#021430] text-gray-300 pt-16 pb-8 border-t-4 border-[#f28500]">
      {/* 1. UPPER NEWSLETTER SECTION */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 border-b border-white/5">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          <div className="lg:col-span-2">
            <h3 className="text-xl sm:text-2xl font-bold font-display text-white tracking-tight flex items-center gap-2">
              <Sparkles className="text-[#f28500] shrink-0" size={24} />
              <span>Join India’s Modern Swadeshi Commercial Movement</span>
            </h3>
            <p className="text-sm mt-2 text-gray-400 max-w-2xl leading-relaxed">
              Get notified of exclusive weekly flash sales, direct artisan collections, local factory bulk-deals, and certified herbal farm releases.
            </p>
          </div>
          <div className="w-full">
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <div className="relative flex-grow">
                <input 
                  type="email" 
                  placeholder="Enter your email address" 
                  value={newsEmail}
                  onChange={(e) => setNewsEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#f28500] transition"
                  required
                />
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
              </div>
              <button 
                type="submit" 
                className="bg-[#f28500] hover:bg-orange-600 active:scale-95 text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-lg transition shrink-0"
              >
                {subscribed ? 'Subscribed!' : 'Subscribe'}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* 2. MAIN FOUR COLUMNS FEED */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Column 1: Brand Info */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-col cursor-pointer" onClick={() => { resetFilters(); setView('home'); }}>
            <span className="text-2xl font-bold text-white tracking-tight">
              Indian<span className="text-[#f28500] font-display font-extrabold italic">Brand</span>.in
            </span>
            <span className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">
              Buy Swadeshi. Grow Swadeshi.
            </span>
          </div>
          <p className="text-xs text-gray-400 leading-relaxed mt-2">
            A premium full-stack marketplace connecting micro-manufacturers, organic farms, and craft artisans directly to nationwide households. Fully tax compliant, transparent, and built with certified trust.
          </p>
          <div className="flex items-center gap-3 mt-2 text-gray-400">
            <a href="#" className="hover:text-white transition"><Facebook size={16} /></a>
            <a href="#" className="hover:text-white transition"><Twitter size={16} /></a>
            <a href="#" className="hover:text-white transition"><Instagram size={16} /></a>
            <a href="#" className="hover:text-white transition"><Youtube size={16} /></a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-6 pb-2 border-b border-white/5">
            Core Directories
          </h4>
          <ul className="flex flex-col gap-3.5 text-xs text-gray-400 font-semibold">
            <li>
              <button onClick={() => { resetFilters(); setView('products'); }} className="hover:text-[#f28500] transition">
                Explore Marketplace
              </button>
            </li>
            <li>
              <button onClick={() => setView('about')} className="hover:text-[#f28500] transition">
                Our Founding Story
              </button>
            </li>
            <li>
              <button onClick={() => setView('faq')} className="hover:text-[#f28500] transition">
                Buyer Protection Guarantee
              </button>
            </li>
            <li>
              <button onClick={() => setView('contact')} className="hover:text-[#f28500] transition">
                Corporate Inquiries
              </button>
            </li>
            <li className="flex items-center gap-1 text-[#f28500]">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-400 animate-ping" />
              <button onClick={() => setView('seller-dash')} className="hover:underline text-xs">
                Seller Command Center
              </button>
            </li>
          </ul>
        </div>

        {/* Column 3: Legal & Standards */}
        <div>
          <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-6 pb-2 border-b border-white/5">
            Buyer Trust & Legal
          </h4>
          <ul className="flex flex-col gap-3.5 text-xs text-gray-400 font-semibold">
            <li>
              <button onClick={() => setView('faq')} className="hover:text-[#f28500] transition">
                Frequently Asked FAQ
              </button>
            </li>
            <li>
              <button onClick={() => setView('contact')} className="hover:text-[#f28500] transition">
                Privacy Policies
              </button>
            </li>
            <li>
              <button onClick={() => setView('faq')} className="hover:text-[#f28500] transition">
                Terms & Conditions
              </button>
            </li>
            <li>
              <button onClick={() => setView('about')} className="hover:text-[#f28500] transition">
                Farmer & Artisan Welfare
              </button>
            </li>
            <li>
              <button onClick={() => setView('faq')} className="hover:text-[#f28500] transition">
                Returns & Cancellations
              </button>
            </li>
          </ul>
        </div>

        {/* Column 4: Contact Core */}
        <div className="flex flex-col gap-4">
          <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-2 pb-2 border-b border-white/5">
            Contact Support
          </h4>
          <div className="flex flex-col gap-3 text-xs text-gray-400 leading-relaxed font-semibold">
            <div className="flex items-start gap-2.5">
              <MapPin className="text-[#f28500] shrink-0 mt-0.5" size={15} />
              <span>
                IndianBrand HQ, Level 8, Maker Towers E, Cuffe Parade, Colaba, Mumbai - 400005
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <PhoneCall className="text-[#f28500] shrink-0" size={15} />
              <span>+91 1800-419-8800 (Toll Free)</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="text-[#f28500] shrink-0" size={15} />
              <span>support@indianbrand.in</span>
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="text-green-400 shrink-0" size={15} />
              <span className="text-green-400 font-mono">GSTIN: 27AACCI2874E2ZZ</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. LOWER STRIP */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-white/5 text-gray-500 text-xs flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <p>© 2026 IndianBrand.in Marketplace Private Limited. All rights reserved.</p>
          <p className="text-[10px] text-gray-600 mt-1">Made in India with pride using React, Tailwind CSS 4.0, and high-fidelity motion engines.</p>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono">
          <span className="hidden sm:inline">Approved Gateways:</span>
          <span className="text-gray-400">RUPAY UPI</span>
          <span className="text-gray-400">BHIM UPI</span>
          <span className="text-gray-400">NET BANKING</span>
        </div>
      </div>
    </footer>
  );
}
