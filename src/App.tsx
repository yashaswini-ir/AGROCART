/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './components/AppContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductGrid } from './components/ProductGrid';
import { CartCheckout } from './components/CartCheckout';
import { FarmerDashboard } from './components/FarmerDashboard';
import { CustomerDashboard } from './components/CustomerDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { AuthForm } from './components/AuthForm';
import { Leaf, Info, Sparkles, Sprout, Heart, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

function AppContent() {
  const { 
    currentUser, 
    userProfile, 
    toast, 
    language, 
    loading 
  } = useApp();

  const [activeView, setActiveView] = useState<'market' | 'dashboard' | 'admin' | 'auth' | 'cart'>('market');

  // Route protectors
  useEffect(() => {
    if (activeView === 'dashboard' && !currentUser && !loading) {
      setActiveView('auth');
    }
  }, [activeView, currentUser, loading]);

  const handleSelfJoinSell = () => {
    if (currentUser) {
      setActiveView('dashboard');
    } else {
      setActiveView('auth');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-neutral-50 selection:bg-emerald-100 selection:text-emerald-900 leading-normal font-sans">
      
      {/* 1. Global Navigation Bar */}
      <Navbar onNav={(view) => setActiveView(view)} activeView={activeView} />

      {/* 2. Main Routing Layout viewport */}
      <main className="flex-grow">
        {loading ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
            <Leaf className="h-10 w-10 text-emerald-600 animate-spin" />
            <span className="text-sm text-neutral-400 font-bold uppercase tracking-widest animate-pulse">Initializing Agri Cart...</span>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            {activeView === 'market' && (
              <motion.div
                key="market-view"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <Hero onBrowse={() => setActiveView('market')} onSell={handleSelfJoinSell} />
                <ProductGrid />
              </motion.div>
            )}

            {activeView === 'cart' && (
              <motion.div
                key="cart-view"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <CartCheckout onNavMarket={() => setActiveView('market')} />
              </motion.div>
            )}

            {activeView === 'auth' && (
              <motion.div
                key="auth-view"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35 }}
                className="py-12 flex items-center justify-center min-h-[70vh]"
              >
                {currentUser ? (
                  <div className="text-center space-y-4">
                    <CheckCircleIcon className="h-12 w-12 text-emerald-600 mx-auto" />
                    <h2 className="text-xl font-bold text-neutral-800">You are securely signed in!</h2>
                    <button
                      id="auth-return-dash"
                      onClick={() => setActiveView('dashboard')}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl font-bold"
                    >
                      Go to My Dashboard
                    </button>
                  </div>
                ) : (
                  <AuthForm />
                )}
              </motion.div>
            )}

            {activeView === 'dashboard' && currentUser && (
              <motion.div
                key="dashboard-view"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {userProfile?.role === 'farmer' && <FarmerDashboard />}
                {userProfile?.role === 'customer' && <CustomerDashboard />}
                {userProfile?.role === 'admin' && (
                  <div className="space-y-4">
                    {/* Admins are multi-role; let them toggle between monitoring stats and a buyer preview */}
                    <AdminDashboard />
                  </div>
                )}
              </motion.div>
            )}

            {activeView === 'admin' && currentUser && userProfile?.role === 'admin' && (
              <motion.div
                key="admin-view"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <AdminDashboard />
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </main>

      {/* 3. Professional Gradient Footer */}
      <footer className="bg-neutral-900 text-neutral-400 font-sans border-t border-neutral-800 pt-16 pb-8 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-6 space-y-4 text-left">
              <div className="flex items-center space-x-2 text-white">
                <Leaf className="h-6 w-6 text-emerald-500" />
                <span className="text-lg font-black tracking-tight">Agri <span className="text-emerald-500">Cart</span></span>
              </div>
              <p className="text-sm text-neutral-450 leading-relaxed max-w-sm">
                Empowering smallholder farmers across India by facilitating direct-to-consumer transactions with immediate dynamic UPI QR billing. Eliminating middlemen payouts entirely.
              </p>
              <div className="flex items-center space-x-1 text-xs text-neutral-500 pt-1">
                <span>Certified Secure</span>
                <Heart className="h-3 w-3 text-red-500 animate-pulse inline mx-0.5" />
                <span>Zero Trust Web Architectures.</span>
              </div>
            </div>

            <div className="md:col-span-3 space-y-3.5 text-left">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Quick Actions</h4>
              <ul className="text-sm space-y-2 font-medium">
                <li>
                  <button onClick={() => setActiveView('market')} className="hover:text-emerald-400 transition-colors text-left cursor-pointer">
                    Browse Fresh List
                  </button>
                </li>
                <li>
                  <button onClick={handleSelfJoinSell} className="hover:text-emerald-400 transition-colors text-left cursor-pointer">
                    Join as selling Farmer
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveView('cart')} className="hover:text-emerald-400 transition-colors text-left cursor-pointer">
                    My Shopping basket
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3.5 text-left">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Multilingual persistent help</h4>
              <p className="text-xs text-neutral-500 leading-normal">
                Agri Cart fully supports translations of product names, categories, and shopping interfaces across English, Hindi, and Kannada. Language remains persistent across browser sessions using localized caching keys.
              </p>
            </div>
          </div>

          <div className="border-t border-neutral-800/80 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-neutral-500 gap-4">
            <div>
              &copy; {new Date().getFullYear()} Agri Cart Marketplace Inc. All rights reserved.
            </div>
            <div className="flex space-x-6">
              <span>Made with care for rural empowerment</span>
              <span>•</span>
              <span>Terms & General Spark Policies</span>
            </div>
          </div>

        </div>
      </footer>

      {/* 4. Global Animated Banner Notification Toast popup */}
      <AnimatePresence>
        {toast && (
          <motion.div
            id="toast-notification-banner"
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 p-4 rounded-2xl shadow-xl flex items-center space-x-3 max-w-sm border border-neutral-200/50 backdrop-blur-md bg-white/95 text-neutral-800"
          >
            <div className={`p-2 rounded-xl text-white ${
              toast.type === 'success' ? 'bg-emerald-600' : toast.type === 'error' ? 'bg-red-600' : 'bg-blue-600'
            }`}>
              {toast.type === 'success' && <SparklesIcon className="h-4 w-4" />}
              {toast.type === 'error' && <ShieldAlert className="h-4 w-4" />}
              {toast.type === 'info' && <Sprout className="h-4 w-4 animate-bounce" />}
            </div>
            <div className="text-xs font-bold font-sans tracking-tight">{toast.message}</div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

// Flat icons wrappers to guarantee compliance
function CheckCircleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={props.className}>
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

function SparklesIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={props.className}>
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      <path d="m5 3 1 2.5L8.5 6 6 7 5 9.5 4 7 1.5 6 4 5l1-2.5Z" opacity="0.4" />
      <path d="m19 17 1 2.5 2.5.5-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1 1-2.5Z" opacity="0.4" />
    </svg>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
