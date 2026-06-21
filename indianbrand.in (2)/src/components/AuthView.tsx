import React, { useState } from 'react';
import { useStore } from '../store';
import { 
  Lock, 
  Mail, 
  Smartphone, 
  User as UserIcon, 
  Check, 
  ShieldCheck, 
  Unlock,
  Building,
  Key
} from 'lucide-react';

export default function AuthView() {
  const { setView, setUserRole, login } = useStore();
  const [activeTab, setActiveTab] = useState<'login' | 'signup' | 'forgot' | 'otp'>('login');
  const [role, setRole] = useState<'customer' | 'seller' | 'admin'>('customer');
  
  // Input fields
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  
  // OTP codes
  const [otpCode, setOtpCode] = useState(['', '', '', '']);
  const [otpValidated, setOtpValidated] = useState(false);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, role);
    if (role === 'customer') {
      setView('home');
    } else if (role === 'seller') {
      setView('seller-dash');
    } else {
      setView('admin-dash');
    }
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveTab('otp');
  };

  const handleOtpVal = (e: React.FormEvent) => {
    e.preventDefault();
    setOtpValidated(true);
    setTimeout(() => {
      login(email, role, name, phone);
      if (role === 'customer') {
        setView('home');
      } else if (role === 'seller') {
        setView('seller-dash');
      } else {
        setView('admin-dash');
      }
    }, 2000);
  };

  const handleOtpChange = (val: string, index: number) => {
    if (isNaN(Number(val))) return;
    const nextCode = [...otpCode];
    nextCode[index] = val;
    setOtpCode(nextCode);
    
    // Auto focus next input
    if (val && index < 3) {
      document.getElementById(`otp-in-${index + 1}`)?.focus();
    }
  };

  return (
    <div className="max-w-md mx-auto py-12 px-6 my-16 bg-white border border-gray-100 rounded-3xl premium-shadow space-y-8 text-left">
      
      {/* Brand logo top header */}
      <div className="text-center space-y-1 select-none">
        <h2 className="text-2xl font-black text-[#021430] uppercase tracking-tight font-display flex items-center justify-center gap-1">
          <span>Indian</span>
          <span className="text-[#f28500] font-extrabold italic">Brand</span>.in
        </h2>
        <p className="text-[10px] text-gray-400 font-mono tracking-widest uppercase">Certified trust Commercial network</p>
      </div>

      {/* Role Picker Section */}
      {activeTab !== 'otp' && (
        <div className="space-y-2">
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider font-mono text-center">Choose Your Account Role Persona</p>
          <div className="grid grid-cols-3 gap-1.5 p-1 bg-gray-50 border border-gray-100 rounded-xl">
            <button 
              type="button"
              onClick={() => setRole('customer')}
              className={`text-xs py-2 font-bold rounded-lg transition ${role === 'customer' ? 'bg-[#021430] text-orange-400 shadow-sm' : 'text-gray-500 hover:text-gray-800 hover:bg-white/50'}`}
            >
              Customer
            </button>
            <button 
              type="button"
              onClick={() => setRole('seller')}
              className={`text-xs py-2 font-bold rounded-lg transition ${role === 'seller' ? 'bg-[#f28500] text-white shadow-sm' : 'text-gray-500 hover:text-gray-800 hover:bg-white/50'}`}
            >
              Merchant
            </button>
            <button 
              type="button"
              onClick={() => setRole('admin')}
              className={`text-xs py-2 font-bold rounded-lg transition ${role === 'admin' ? 'bg-red-650 bg-red-600 text-white' : 'text-gray-500 hover:text-gray-800 hover:bg-white/50'}`}
            >
              Platform Admin
            </button>
          </div>
        </div>
      )}

      {/* Form tab structures */}

      {/* T1: LOGIN FORM */}
      {activeTab === 'login' && (
        <form onSubmit={handleLoginSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] text-gray-400 font-bold uppercase font-mono">Email Address</label>
            <div className="relative">
              <input 
                type="email" 
                placeholder="e.g. rajesh@mumbaistar.in" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full text-xs font-semibold pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-lg outline-none focus:bg-white focus:border-[#f28500]"
                required
              />
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <label className="text-[10px] text-gray-400 font-bold uppercase font-mono">Secret Password</label>
              <button 
                type="button" 
                onClick={() => setActiveTab('forgot')}
                className="text-[10px] font-bold text-[#f28500] hover:underline"
              >
                Forgot Password?
              </button>
            </div>
            <div className="relative">
              <input 
                type="password" 
                placeholder="••••••••••" 
                className="w-full text-xs font-semibold pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-lg outline-none focus:bg-white focus:border-[#f28500]"
                required
              />
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-[#f28500] hover:bg-orange-600 text-white font-bold text-sm py-3 px-4 rounded-xl transition shadow-lg shadow-orange-500/10 cursor-pointer"
          >
            Sign-In Securely ({role.toUpperCase()})
          </button>

          <div className="text-center pt-2">
            <p className="text-xs text-gray-400 font-medium">
              New to modern Swadeshi?{' '}
              <button 
                type="button" 
                onClick={() => setActiveTab('signup')}
                className="font-bold text-[#f28500] hover:underline"
              >
                Create Account
              </button>
            </p>
          </div>
        </form>
      )}

      {/* T2: SIGN UP */}
      {activeTab === 'signup' && (
        <form onSubmit={handleSignupSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] text-gray-400 font-bold uppercase font-mono">Receiver Full Name</label>
            <div className="relative">
              <input 
                type="text" 
                placeholder="e.g. Anand Mahindra" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full text-xs font-semibold pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-lg outline-none focus:bg-white focus:border-[#f28500]"
                required
              />
              <UserIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] text-gray-400 font-bold uppercase font-mono">Email Address</label>
            <div className="relative">
              <input 
                type="email" 
                placeholder="anand@mahindra.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full text-xs font-semibold pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-lg outline-none focus:bg-white"
                required
              />
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] text-gray-400 font-bold uppercase font-mono">Active Primary Mobile</label>
            <div className="relative">
              <input 
                type="tel" 
                placeholder="+91 90000 00000" 
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full text-xs font-semibold pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-lg outline-none focus:bg-white"
                required
              />
              <Smartphone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] text-gray-400 font-bold uppercase font-mono">Create Secure Password</label>
            <div className="relative">
              <input 
                type="password" 
                placeholder="••••••••••" 
                className="w-full text-xs font-semibold pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-lg outline-none focus:bg-white"
                required
              />
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-[#f28500] hover:bg-orange-600 text-white font-bold text-sm py-3 px-4 rounded-xl transition"
          >
            Sign-Up &amp; Generate SMS OTP ({role.toUpperCase()})
          </button>

          <div className="text-center pt-2">
            <p className="text-xs text-gray-400 font-medium">
              Registered Swadeshi Partner already?{' '}
              <button 
                type="button" 
                onClick={() => setActiveTab('login')}
                className="font-bold text-[#f28500] hover:underline"
              >
                Sign In
              </button>
            </p>
          </div>
        </form>
      )}

      {/* T3: OTP VERIFICATION DISPLAY */}
      {activeTab === 'otp' && (
        <form onSubmit={handleOtpVal} className="space-y-6 text-center">
          <Smartphone className="text-[#f28500] mx-auto animate-bounce" size={40} />
          <div className="space-y-1.5">
            <h3 className="text-base font-bold text-gray-800">Verification Code Required</h3>
            <p className="text-xs text-gray-500 max-w-[280px] mx-auto leading-normal">
              Kindly input the 4-digit verification code triggered on your mobile line <span className="font-mono font-bold">{phone || '+91 90*** **000'}</span>.
            </p>
          </div>

          {/* 4 Digit block */}
          <div className="flex gap-3 justify-center">
            {otpCode.map((digit, i) => (
              <input 
                key={i}
                type="text"
                id={`otp-in-${i}`}
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(e.target.value, i)}
                className="h-12 w-12 text-center text-lg font-black bg-gray-50 border border-gray-200 rounded-lg outline-none focus:bg-white focus:border-[#f28500] font-mono shadow-sm"
              />
            ))}
          </div>

          {otpValidated && (
            <div className="p-2.5 bg-green-500 text-white rounded-lg text-xs font-bold leading-none flex items-center justify-center gap-1.5">
              <ShieldCheck size={14} /> Identity validated successfully! Redirecting...
            </div>
          )}

          <div className="space-y-3 pt-2">
            <button 
              type="submit"
              className="w-full bg-[#021430] hover:bg-opacity-95 text-white font-bold text-sm py-3 px-4 rounded-xl transition"
            >
              Submit and Authenticate
            </button>
            <button 
              type="button"
              onClick={() => { setOtpCode(['', '', '', '']); }}
              className="text-xs font-semibold text-gray-500 hover:text-black hover:underline"
            >
              Trigger fresh code SMS
            </button>
          </div>
        </form>
      )}

      {/* T4: FORGOT PASSWORD */}
      {activeTab === 'forgot' && (
        <form onSubmit={(e) => { e.preventDefault(); setActiveTab('login'); }} className="space-y-4">
          <Key size={36} className="text-[#f28500] mx-auto" />
          <div className="space-y-1 text-center">
            <h3 className="text-md font-bold text-gray-800">Recover Account Password</h3>
            <p className="text-xs text-gray-400 max-w-[250px] mx-auto">
              Submit your verified email below to trigger password recovery.
            </p>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] text-gray-400 font-bold uppercase font-mono">Email Address</label>
            <div className="relative">
              <input 
                type="email" 
                placeholder="rajesh.patel@mumbaistar.in" 
                className="w-full text-xs font-semibold pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-lg outline-none focus:bg-white"
                required
              />
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-[#f28500] hover:bg-orange-600 text-white font-bold text-sm py-3 px-4 rounded-xl transition"
          >
            Trigger Password Reset Mail
          </button>

          <div className="text-center">
            <button 
              type="button" 
              onClick={() => setActiveTab('login')}
              className="text-xs font-bold text-gray-500 hover:text-black hover:underline"
            >
              Back to Sign In
            </button>
          </div>
        </form>
      )}

    </div>
  );
}
