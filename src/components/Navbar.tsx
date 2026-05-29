import React, { useState } from 'react';
import { useApp } from './AppContext';
import { getTranslation } from '../translations';
import { ShoppingCart, LogOut, Shield, Tractor, User, Menu, X, Globe, Leaf, Search, MapPin, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onNav: (view: 'market' | 'dashboard' | 'admin' | 'auth' | 'cart') => void;
  activeView: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onNav, activeView }) => {
  const { 
    userProfile, 
    logoutUser, 
    language, 
    changeLanguage, 
    cart, 
    currentUser,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory
  } = useApp();
  
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  const handleLanguageChange = (lang: 'en' | 'hi' | 'kn') => {
    changeLanguage(lang);
    setLangMenuOpen(false);
  };

  const handleCategorySelect = (cat: string) => {
    setSelectedCategory(cat);
    onNav('market');
    // Scroll down to the products list slightly if on the market page
    const gridElement = document.getElementById('grid-search-input');
    if (gridElement) {
      gridElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  // Grocery Categories List
  const categoriesList = ['All', 'Vegetables', 'Fruits', 'Dairy', 'Rice & Grains', 'Organic Products'];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-neutral-100 shadow-sm">
      {/* Top Banner (Blinkit/Zepto Coupon Style Alert) */}
      <div className="bg-emerald-600 text-white text-center py-1.5 px-4 text-xs font-semibold tracking-wide flex justify-center items-center gap-2">
        <span className="bg-emerald-500/50 text-[10px] uppercase font-black px-1.5 py-0.5 rounded border border-white/25">SUPER SAVER</span>
        <span>Get up to 25% Off on Organic Mangoes & Fresh Greens! Use UPI QR direct checkout for free delivery.</span>
      </div>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Header Row */}
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Logo & Delivery Location Mock */}
          <div className="flex items-center space-x-6 min-w-max">
            <button 
              id="nav-logo"
              onClick={() => { onNav('market'); setSelectedCategory('All'); setSearchQuery(''); }} 
              className="flex items-center space-x-2.5 cursor-pointer group"
            >
              <div className="p-2.5 bg-emerald-50 rounded-2xl group-hover:bg-emerald-100 transition-colors">
                <Leaf className="h-6 w-6 text-emerald-600" />
              </div>
              <div className="text-left">
                <span className="font-black text-2xl tracking-tighter text-neutral-900 block leading-none">
                  Agri<span className="text-emerald-650">Cart</span>
                </span>
                <span className="text-[10px] text-emerald-600 font-extrabold tracking-widest uppercase pl-0.5">DIRECT HARVEST</span>
              </div>
            </button>

            {/* Delivery address widget */}
            <div className="hidden lg:flex items-center space-x-2 border-l border-neutral-200 pl-6 h-10">
              <div className="p-2 bg-neutral-50 rounded-xl text-neutral-500">
                <MapPin className="h-4.5 w-4.5 text-emerald-600" />
              </div>
              <div className="text-left text-xs">
                <span className="font-extrabold text-neutral-800 flex items-center gap-0.5">
                  Delivery in 15 mins
                  <span className="bg-emerald-100 text-emerald-700 text-[9px] font-bold px-1 py-0.2 rounded-full scale-90">FAST</span>
                </span>
                <p className="text-neutral-400 font-medium truncate max-w-[150px]">
                  {userProfile?.address || "HSR Layout, Bangalore - 560102"}
                </p>
              </div>
            </div>
          </div>

          {/* Expansive Search bar - Just like Zepto/Instamart */}
          <div className="flex-1 max-w-2xl relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-neutral-400">
              <Search className="h-5 w-5 text-neutral-400" />
            </div>
            <input
              id="nav-global-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (activeView !== 'market') {
                  onNav('market');
                }
              }}
              placeholder="Search fresh vegetables, organic milk, basmati rice, forest honey..."
              className="w-full pl-11 pr-4 py-3 bg-neutral-50 hover:bg-neutral-100/50 border border-neutral-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white font-sans text-neutral-800 transition-all placeholder:text-neutral-400"
            />
          </div>

          {/* Actions & Profiles */}
          <div className="hidden md:flex items-center space-x-4 min-w-max">
            {/* Language Selection */}
            <div className="relative">
              <button
                id="nav-lang-picker"
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center space-x-1.5 px-3 py-2 rounded-xl border border-neutral-200 hover:bg-neutral-50 text-neutral-700 text-sm font-semibold cursor-pointer"
              >
                <Globe className="h-4 w-4 text-neutral-500" />
                <span>{language === 'en' ? 'English' : language === 'hi' ? 'हिंदी' : 'ಕನ್ನಡ'}</span>
                <ChevronDown className="h-3 w-3 text-neutral-400" />
              </button>

              <AnimatePresence>
                {langMenuOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setLangMenuOpen(false)}></div>
                    <motion.div
                      id="lang-dropdown"
                      initial={{ opacity: 0, scale: 0.95, y: 5 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: 5 }}
                      className="absolute right-0 mt-2 w-32 bg-white rounded-2xl shadow-xl border border-neutral-100 py-1.5 z-20 origin-top-right overflow-hidden"
                    >
                      <button
                        id="lang-opt-en"
                        onClick={() => handleLanguageChange('en')}
                        className={`w-full text-left px-4 py-2 text-sm hover:bg-neutral-50 cursor-pointer transition-colors ${language === 'en' ? 'text-emerald-600 bg-emerald-50/50 font-bold' : 'text-neutral-700'}`}
                      >
                        English
                      </button>
                      <button
                        id="lang-opt-hi"
                        onClick={() => handleLanguageChange('hi')}
                        className={`w-full text-left px-4 py-2 text-sm hover:bg-neutral-50 cursor-pointer transition-colors ${language === 'hi' ? 'text-emerald-600 bg-emerald-50/50 font-bold' : 'text-neutral-700'}`}
                      >
                        हिंदी
                      </button>
                      <button
                        id="lang-opt-kn"
                        onClick={() => handleLanguageChange('kn')}
                        className={`w-full text-left px-4 py-2 text-sm hover:bg-neutral-50 cursor-pointer transition-colors ${language === 'kn' ? 'text-emerald-600 bg-emerald-50/50 font-bold' : 'text-neutral-700'}`}
                      >
                        ಕನ್ನಡ
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Authentication Buttons & Roles */}
            {currentUser ? (
              <div className="flex items-center space-x-3.5 border-l border-neutral-200 pl-4 h-10">
                <button
                  onClick={() => onNav('dashboard')}
                  className="text-left cursor-pointer hover:opacity-85"
                >
                  <div className="text-xs font-extrabold text-neutral-800 max-w-[110px] truncate">{userProfile?.name}</div>
                  <div className={`text-[9px] uppercase tracking-wider font-semibold flex items-center text-emerald-650`}>
                    <Tractor className="h-2.5 w-2.5 mr-0.5 inline" />
                    <span>{userProfile?.role || 'customer'}</span>
                  </div>
                </button>

                {userProfile?.role === 'admin' && (
                  <button
                    id="nav-btn-admin-shield"
                    onClick={() => onNav('admin')}
                    className={`p-2 rounded-xl text-neutral-600 hover:text-amber-700 hover:bg-amber-50 cursor-pointer ${activeView === 'admin' ? 'bg-amber-50 text-amber-850' : ''}`}
                    title="Admin Console"
                  >
                    <Shield className="h-5 w-5" />
                  </button>
                )}

                <button
                  id="nav-logout-btn"
                  onClick={logoutUser}
                  className="p-2 hover:bg-red-50 text-neutral-400 hover:text-red-650 rounded-xl transition-colors cursor-pointer"
                  title="Sign Out"
                >
                  <LogOut className="h-4.5 w-4.5" />
                </button>
              </div>
            ) : (
              <button
                id="nav-signin-btn"
                onClick={() => onNav('auth')}
                className="flex items-center space-x-1.5 hover:bg-neutral-50 text-neutral-800 px-3.5 py-2 rounded-xl text-sm font-bold border border-neutral-200 cursor-pointer transition-all"
              >
                <User className="h-4 w-4 text-emerald-600" />
                <span>Sign In</span>
              </button>
            )}

            {/* Premium Zepto Cart Pill */}
            <button
              id="nav-btn-cart-premium"
              onClick={() => onNav('cart')}
              className={`flex items-center space-x-3 py-2.5 px-4 rounded-xl cursor-pointer transition-all ${
                cartCount > 0 
                  ? 'bg-emerald-600 text-white font-bold hover:bg-emerald-700 shadow-md hover:shadow-lg' 
                  : 'bg-neutral-50 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 border border-neutral-200/40'
              }`}
            >
              <div className="relative">
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-2.5 -right-2.5 bg-red-500 text-white font-black text-[9px] w-5 h-5 rounded-full flex items-center justify-center ring-2 ring-emerald-600 font-mono animate-bounce">
                    {cartCount}
                  </span>
                )}
              </div>
              <div className="text-left text-xs font-sans">
                {cartCount > 0 ? (
                  <>
                    <span className="block font-bold leading-none">{cartCount} {cartCount === 1 ? 'item' : 'items'}</span>
                    <span className="text-[10px] text-emerald-100 leading-none block font-semibold">₹{cartSubtotal}</span>
                  </>
                ) : (
                  <span className="font-bold leading-none py-1 block">My Cart</span>
                )}
              </div>
            </button>
          </div>

          {/* Mobile Menu Action Controls */}
          <div className="flex items-center md:hidden gap-2">
            <button
              id="nav-mob-cart-badge"
              onClick={() => onNav('cart')}
              className="relative p-2.5 bg-neutral-100 hover:bg-neutral-200 rounded-xl text-neutral-700 cursor-pointer"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex items-center justify-center bg-emerald-600 text-white font-bold text-[9px] w-5 h-5 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              id="nav-mob-menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>

        {/* Secondary Category Ribbon Layer (Visible on Desktop) */}
        <div className="hidden md:flex items-center space-x-1.5 py-3 border-t border-neutral-50 overflow-x-auto select-none scroller-hide">
          <span className="text-xs font-bold text-neutral-400 mr-4 uppercase tracking-wider min-w-max">Groceries:</span>
          {categoriesList.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                id={`nav-ribbon-cat-${cat.replace(/\s+/g, '')}`}
                key={cat}
                onClick={() => handleCategorySelect(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer min-w-max ${
                  isActive 
                    ? 'bg-emerald-600 text-white shadow-sm' 
                    : 'bg-neutral-50 text-neutral-600 hover:bg-neutral-100 hover:text-neutral-850'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-t border-neutral-100 bg-white/95 backdrop-blur-md overflow-hidden"
          >
            <div className="px-4 pt-2.5 pb-6 space-y-4">
              
              {/* Delivery Address Indicator in Mobile */}
              <div className="flex items-center space-x-3 bg-neutral-50 p-3 rounded-2xl border border-neutral-100">
                <MapPin className="h-5 w-5 text-emerald-600" />
                <div className="text-left text-xs">
                  <span className="font-extrabold text-neutral-850 block">Delivering to:</span>
                  <p className="text-neutral-500 leading-tight truncate max-w-[200px]">
                    {userProfile?.address || "HSR Layout, Bangalore - 560102"}
                  </p>
                </div>
              </div>

              {/* Language Selector in Mobile drawer */}
              <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                <span className="text-xs font-bold text-neutral-500">Pick Language:</span>
                <div className="flex gap-1.5">
                  {(['en', 'hi', 'kn'] as const).map(lang => (
                    <button
                      key={lang}
                      onClick={() => handleLanguageChange(lang)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold uppercase ${language === lang ? 'bg-emerald-600 text-white' : 'bg-neutral-100 text-neutral-600'}`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Actions Links */}
              <div className="space-y-1.5">
                <button
                  id="mob-nav-browse"
                  onClick={() => { onNav('market'); setMobileMenuOpen(false); }}
                  className="block w-full text-left px-3 py-2.5 rounded-xl text-sm font-extrabold text-neutral-700 hover:bg-neutral-50"
                >
                  🏡 Home Marketplace
                </button>
                
                {currentUser && (
                  <button
                    id="mob-nav-dash"
                    onClick={() => { onNav('dashboard'); setMobileMenuOpen(false); }}
                    className="block w-full text-left px-3 py-2.5 rounded-xl text-sm font-extrabold text-neutral-700 hover:bg-neutral-50"
                  >
                    📊 My Dashboard ({userProfile?.role})
                  </button>
                )}

                {userProfile?.role === 'admin' && (
                  <button
                    id="mob-nav-admin"
                    onClick={() => { onNav('admin'); setMobileMenuOpen(false); }}
                    className="block w-full text-left px-3 py-2.5 rounded-xl text-sm font-extrabold text-amber-800 hover:bg-amber-50"
                  >
                    🛡️ System Admin Panel
                  </button>
                )}
              </div>

              {/* Mobile Logout/Login Trigger */}
              <div className="border-t border-neutral-100 pt-4">
                {currentUser ? (
                  <div className="space-y-3">
                    <div className="px-3">
                      <div className="text-neutral-800 font-black">{userProfile?.name}</div>
                      <div className="text-emerald-650 text-xs tracking-wider capitalize font-semibold">{userProfile?.role} Member</div>
                    </div>
                    <button
                      id="mob-logout-btn"
                      onClick={() => { logoutUser(); setMobileMenuOpen(false); }}
                      className="flex items-center space-x-2 w-full px-3 py-2.5 rounded-xl text-red-650 hover:bg-red-50 text-sm font-black"
                    >
                      <LogOut className="h-5 w-5" />
                      <span>Log Out</span>
                    </button>
                  </div>
                ) : (
                  <button
                    id="mob-signin-redirect"
                    onClick={() => { onNav('auth'); setMobileMenuOpen(false); }}
                    className="flex justify-center items-center space-x-1.5 w-full bg-emerald-650 text-white px-4 py-3 rounded-2xl text-sm font-extrabold text-center shadow-sm"
                  >
                    <User className="h-4 w-4" />
                    <span>Sign In to Account</span>
                  </button>
                )}
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
};
