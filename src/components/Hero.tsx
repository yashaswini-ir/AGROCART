import React, { useState, useEffect } from 'react';
import { useApp } from './AppContext';
import { getTranslation } from '../translations';
import { Tractor, Sprout, ShoppingBag, ShieldCheck, Zap, Ticket, Clock, CheckCircle, Tag, Copy } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeroProps {
  onBrowse: () => void;
  onSell: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBrowse, onSell }) => {
  const { language, currentUser, userProfile, showToast, setSelectedCategory } = useApp();
  const [currentSlide, setCurrentSlide] = useState(0);

  // High-fidelity real grocery-themed sliding banner advertisements
  const promoSlides = [
    {
      id: 1,
      tag: "MANGO MANIA SPECIAL",
      title: "Devgad Alphonso Mango Season Is Here!",
      desc: "Plump, aromatic mangoes hand-harvested direct from organic coastal orchards. Sweetness guaranteed.",
      badge: "Flat ₹100 Off",
      code: "MANGO100",
      bgImage: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=1200",
      accent: "text-amber-650 bg-amber-50"
    },
    {
      id: 2,
      tag: "FARM-FRESH EXOTICS",
      title: "Vibrant Hydroponic & Organic Greens",
      desc: "Baby spinach, organic cauliflower, and fresh tomatoes picked at dawn and delivered within hours to your kitchen.",
      badge: "Up to 25% Off",
      code: "FRESH25",
      bgImage: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1200",
      accent: "text-emerald-700 bg-emerald-50"
    },
    {
      id: 3,
      tag: "RURAL INDIA INITIATIVE",
      title: "100% Middlemen Free Green Marketplace",
      desc: "Every rupee you pay goes directly to verified farmers via certified UPI corridor pings. Empower rural Bharat today.",
      badge: "Free Delivery",
      code: "DIRECTPAY",
      bgImage: "https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&q=80&w=1200",
      accent: "text-blue-700 bg-blue-50"
    }
  ];

  // Rotate slides automatically
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % promoSlides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyCode = (code: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(code);
    showToast(`Coupon code "${code}" copied to clipboard!`, 'success');
  };

  const handleCategoryNav = (cat: string) => {
    setSelectedCategory(cat);
    const scrollTarget = document.getElementById('grid-search-input');
    if (scrollTarget) {
      scrollTarget.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="bg-white py-6 sm:py-8 lg:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left Column: Sliding Vegetable/Fruit Banner (Blinkit Header Promo style) */}
          <div className="lg:col-span-8 relative overflow-hidden rounded-3xl border border-neutral-100 shadow-sm min-h-[360px] flex flex-col justify-between">
            
            {/* Absolute Background Slideshow */}
            <div className="absolute inset-0 z-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8 }}
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ 
                    backgroundImage: `linear-gradient(to right, rgba(255, 255, 255, 0.96) 45%, rgba(255, 255, 255, 0.7) 70%, rgba(255, 255, 255, 0.2) 100%), url(${promoSlides[currentSlide].bgImage})` 
                  }}
                />
              </AnimatePresence>
            </div>

            {/* Slider Content */}
            <div className="relative z-10 p-8 sm:p-12 max-w-lg flex flex-col justify-between h-full space-y-6">
              
              <div className="space-y-4">
                {/* Accent Tag */}
                <span className={`inline-block px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${promoSlides[currentSlide].accent}`}>
                  {promoSlides[currentSlide].tag}
                </span>

                {/* Offer Header */}
                <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight leading-tighter">
                  {promoSlides[currentSlide].title}
                </h1>

                {/* Offer Subtext */}
                <p className="text-neutral-500 text-sm font-medium leading-relaxed">
                  {promoSlides[currentSlide].desc}
                </p>
              </div>

              {/* Action Buttons Row */}
              <div className="flex flex-wrap items-center gap-3.5 pt-4">
                <button
                  onClick={onBrowse}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3.5 rounded-2xl text-xs font-black shadow-sm flex items-center space-x-2 cursor-pointer transition-colors"
                >
                  <ShoppingBag className="h-4.5 w-4.5" />
                  <span>Order Fresh Now</span>
                </button>

                <div 
                  onClick={(e) => handleCopyCode(promoSlides[currentSlide].code, e)}
                  className="flex items-center space-x-1.5 bg-white hover:bg-neutral-50 border border-neutral-200/80 px-4 py-3 rounded-2xl text-xs font-bold text-neutral-700 cursor-pointer transition-all"
                  title="Click to copy coupon code"
                >
                  <Tag className="h-4 w-4 text-emerald-600" />
                  <span>Use: <b className="font-mono text-emerald-750 font-black">{promoSlides[currentSlide].code}</b></span>
                  <Copy className="h-3 w-3 text-neutral-400 pl-0.5" />
                </div>
              </div>

            </div>

            {/* Slider Navigation Dots */}
            <div className="relative z-10 px-8 sm:px-12 pb-6 flex space-x-2">
              {promoSlides.map((slide, idx) => (
                <button
                  key={slide.id}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-2 rounded-full cursor-pointer transition-all ${
                    currentSlide === idx ? 'w-8 bg-emerald-600' : 'w-2 bg-neutral-300'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

          </div>

          {/* Right Column: Zepto-Style Promo Tickets Cards Dashboard */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            
            {/* Express Delivery Card info */}
            <div className="bg-neutral-50 rounded-3xl p-6 border border-neutral-150/70 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-wider font-extrabold text-neutral-400">Live Delivery Services</span>
                  <span className="flex items-center text-xs font-bold text-emerald-600 animate-pulse">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 mr-1.5"></span>
                    Operational
                  </span>
                </div>
                
                <div className="mt-4 flex items-start space-x-3.5">
                  <div className="p-3 bg-emerald-100 rounded-2xl text-emerald-700">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-neutral-850 text-sm">Super Express Slots</h3>
                    <p className="text-xs text-neutral-400 leading-normal mt-0.5">
                      Direct organic transit is sorted in localized slots. Real-time delivery to your doorsteps in Chikkaballapur or Bangalore within 15-30 minutes.
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-start space-x-3.5">
                  <div className="p-3 bg-blue-50 rounded-2xl text-blue-700">
                    <ShieldCheck className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-neutral-850 text-sm">Zero Commission corridor</h3>
                    <p className="text-xs text-neutral-400 leading-normal mt-0.5">
                      No middle agent cuts. 100% of your payout reaches your respective grower instantly through dynamic UPI QR codes.
                    </p>
                  </div>
                </div>
              </div>

              {(!currentUser || userProfile?.role === 'farmer') && (
                <button
                  onClick={onSell}
                  className="mt-6 w-full py-3 bg-white hover:bg-neutral-50 border border-neutral-200 rounded-2xl text-xs font-black text-neutral-700 flex items-center justify-center space-x-2 cursor-pointer transition-colors"
                >
                  <Tractor className="h-4.5 w-4.5 text-emerald-600" />
                  <span>Farmer Portal: Start Selling</span>
                </button>
              )}
            </div>

            {/* Coupons Board (Instamart Promo Look) */}
            <div className="bg-amber-50/40 rounded-3xl p-5 border border-amber-200/50 flex flex-col justify-between">
              <div>
                <h4 className="flex items-center space-x-1.5 text-xs font-black text-amber-900 uppercase tracking-widest">
                  <Ticket className="h-4 w-4 text-amber-600" />
                  <span>Available Quick Coupons</span>
                </h4>
                
                <div className="mt-3.5 space-y-2.5">
                  <div 
                    onClick={(e) => handleCopyCode('FRESH25', e)}
                    className="bg-white border border-dashed border-amber-200 hover:border-amber-400 p-2.5 rounded-xl flex justify-between items-center cursor-pointer transition-all hover:scale-[1.01]"
                  >
                    <div>
                      <div className="text-[11px] font-bold text-neutral-850">Vegetable Special 25% Off</div>
                      <p className="text-[10px] text-neutral-400">Save up to ₹150 on fresh vegetables</p>
                    </div>
                    <div className="bg-amber-100 text-amber-800 font-mono text-xs font-black px-2 py-1 rounded">FRESH25</div>
                  </div>

                  <div 
                    onClick={(e) => handleCopyCode('MANGO100', e)}
                    className="bg-white border border-dashed border-amber-200 hover:border-amber-400 p-2.5 rounded-xl flex justify-between items-center cursor-pointer transition-all hover:scale-[1.01]"
                  >
                    <div>
                      <div className="text-[11px] font-bold text-neutral-850">Flat ₹100 Off Alphonso Mangoes</div>
                      <p className="text-[10px] text-neutral-400">Valid on order of Mango boxes</p>
                    </div>
                    <div className="bg-amber-100 text-amber-800 font-mono text-xs font-black px-2 py-1 rounded">MANGO100</div>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Circular Blinkit-Style Category Shortcut Tiles Grid */}
        <div className="mt-12">
          <div className="flex items-center justify-between border-b border-neutral-100 pb-3 mb-6">
            <h3 className="text-base font-extrabold text-neutral-850 tracking-tight flex items-center space-x-2">
              <Sprout className="h-5 w-5 text-emerald-600" />
              <span>Shop Popular Categories</span>
            </h3>
            <span className="text-xs font-semibold text-emerald-700 cursor-pointer hover:underline" onClick={onBrowse}>
              View All Categories &rarr;
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            
            <div 
              onClick={() => handleCategoryNav('Vegetables')}
              className="bg-white border border-neutral-100 hover:border-emerald-200 hover:shadow-md p-4 rounded-3xl text-center cursor-pointer transition-all group"
            >
              <div className="w-16 h-16 bg-emerald-50 rounded-full mx-auto flex items-center justify-center overflow-hidden mb-3 group-hover:scale-105 transition-transform">
                <img referrerPolicy="no-referrer" src="https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&q=80&w=150" alt="Vegetables" className="w-12 h-12 object-cover rounded-xl" />
              </div>
              <h5 className="text-xs font-extrabold text-neutral-800 group-hover:text-emerald-700">Vegetables</h5>
              <span className="text-[10px] text-neutral-400 font-medium">From local farms</span>
            </div>

            <div 
              onClick={() => handleCategoryNav('Fruits')}
              className="bg-white border border-neutral-100 hover:border-emerald-200 hover:shadow-md p-4 rounded-3xl text-center cursor-pointer transition-all group"
            >
              <div className="w-16 h-16 bg-amber-50 rounded-full mx-auto flex items-center justify-center overflow-hidden mb-3 group-hover:scale-105 transition-transform">
                <img referrerPolicy="no-referrer" src="https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=150" alt="Fruits" className="w-12 h-12 object-cover rounded-xl" />
              </div>
              <h5 className="text-xs font-extrabold text-neutral-800 group-hover:text-emerald-700">Fruits</h5>
              <span className="text-[10px] text-neutral-400 font-medium">Juicy Alphonso & more</span>
            </div>

            <div 
              onClick={() => handleCategoryNav('Dairy')}
              className="bg-white border border-neutral-100 hover:border-emerald-200 hover:shadow-md p-4 rounded-3xl text-center cursor-pointer transition-all group"
            >
              <div className="w-16 h-16 bg-blue-50 rounded-full mx-auto flex items-center justify-center overflow-hidden mb-3 group-hover:scale-105 transition-transform">
                <img referrerPolicy="no-referrer" src="https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=150" alt="Dairy" className="w-12 h-12 object-cover rounded-xl" />
              </div>
              <h5 className="text-xs font-extrabold text-neutral-800 group-hover:text-emerald-700">Dairy & Paneer</h5>
              <span className="text-[10px] text-neutral-400 font-medium">Bilona Ghee, Paneer</span>
            </div>

            <div 
              onClick={() => handleCategoryNav('Rice & Grains')}
              className="bg-white border border-neutral-100 hover:border-emerald-200 hover:shadow-md p-4 rounded-3xl text-center cursor-pointer transition-all group"
            >
              <div className="w-16 h-16 bg-stone-50 rounded-full mx-auto flex items-center justify-center overflow-hidden mb-3 group-hover:scale-105 transition-transform">
                <img referrerPolicy="no-referrer" src="https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=150" alt="Grains" className="w-12 h-12 object-cover rounded-xl" />
              </div>
              <h5 className="text-xs font-extrabold text-neutral-800 group-hover:text-emerald-700">Rice & Grains</h5>
              <span className="text-[10px] text-neutral-400 font-medium">Aged Basmati, Wheat</span>
            </div>

            <div 
              onClick={() => handleCategoryNav('Organic Products')}
              className="bg-white border border-neutral-100 hover:border-emerald-200 hover:shadow-md p-4 rounded-3xl text-center cursor-pointer transition-all group"
            >
              <div className="w-16 h-16 bg-stone-50 rounded-full mx-auto flex items-center justify-center overflow-hidden mb-3 group-hover:scale-105 transition-transform">
                <img referrerPolicy="no-referrer" src="https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=150" alt="Organic" className="w-12 h-12 object-cover rounded-xl" />
              </div>
              <h5 className="text-xs font-extrabold text-neutral-800 group-hover:text-emerald-700">Organic & Honey</h5>
              <span className="text-[10px] text-neutral-400 font-medium">Forest Honey, Eggs</span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
