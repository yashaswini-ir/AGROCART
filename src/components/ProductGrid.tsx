import React, { useState, useMemo } from 'react';
import { useApp } from './AppContext';
import { ProductCard } from './ProductCard';
import { getTranslation } from '../translations';
import { Search, Grid, Filter, Sprout, Tractor } from 'lucide-react';
import { motion } from 'motion/react';

export const ProductGrid: React.FC = () => {
  const { 
    products, 
    language,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory
  } = useApp();

  // Categories requested: Fruits, Vegetables, Dairy, Rice & Grains, Organic Products
  const categoriesList = ['All', 'Vegetables', 'Fruits', 'Dairy', 'Rice & Grains', 'Organic Products'];

  const categoryTranslations: Record<string, string> = {
    'All': getTranslation(language, 'products.filter_all'),
    'Vegetables': getTranslation(language, 'products.veg'),
    'Fruits': getTranslation(language, 'products.fruit'),
    'Dairy': getTranslation(language, 'products.dairy'),
    'Rice & Grains': 'Rice & Grains',
    'Organic Products': 'Organic Products'
  };

  // Filter and Search Logic
  const filteredProducts = useMemo(() => {
    return products.filter((prod) => {
      // Show approved products publically
      if (!prod.approved) return false;

      const matchesSearch = 
        prod.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prod.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prod.farmerName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prod.category.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory = 
        selectedCategory === 'All' || 
        prod.category.toLowerCase() === selectedCategory.toLowerCase() ||
        (selectedCategory === 'Dairy' && prod.category.toLowerCase().includes('dairy')) ||
        (selectedCategory === 'Rice & Grains' && (prod.category.toLowerCase().includes('grain') || prod.category.toLowerCase().includes('rice'))) ||
        (selectedCategory === 'Organic Products' && (prod.category.toLowerCase().includes('organic') || prod.category.toLowerCase().includes('honey') || prod.category.toLowerCase().includes('egg')));

      return matchesSearch && matchesCategory;
    });
  }, [products, searchQuery, selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Category Selection Tabs & Filters */}
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-neutral-900 flex items-center space-x-2">
              <Sprout className="h-6 w-6 text-emerald-600 animate-bounce" />
              <span>{getTranslation(language, 'nav.browse')}</span>
            </h2>
            <p className="text-sm text-neutral-400 font-sans mt-1">Directly bought from rural farmers using dynamic UPI transfer.</p>
          </div>

          {/* Direct Search Bar */}
          <div className="relative max-w-sm w-full">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-400">
              <Search className="h-4 w-4" />
            </div>
            <input
              id="grid-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={getTranslation(language, 'products.search_placeholder')}
              className="w-full pl-10 pr-4 py-2.5 bg-neutral-50 hover:bg-neutral-100/50 border border-neutral-200/80 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-sans text-neutral-800 transition-all placeholder:text-neutral-400"
            />
          </div>
        </div>

        {/* Category Tabs list */}
        <div className="flex flex-wrap items-center gap-2 border-b border-neutral-100 pb-4 overflow-x-auto scroller-hide">
          {categoriesList.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                id={`grid-cat-btn-${cat.replace(/\s+/g, '')}`}
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer transition-all ${
                  isActive 
                    ? 'bg-emerald-600 text-white shadow-sm' 
                    : 'bg-neutral-100 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/70'
                }`}
              >
                {categoryTranslations[cat] || cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid List Products */}
      {filteredProducts.length > 0 ? (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {filteredProducts.map((prod) => (
            <ProductCard key={prod.productId} product={prod} />
          ))}
        </motion.div>
      ) : (
        <div id="grid-no-results" className="text-center py-20 px-4 bg-white border border-neutral-100 rounded-3xl mt-8">
          <div className="max-w-md mx-auto space-y-4">
            <div className="mx-auto w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-650">
              <Sprout className="h-8 w-8 text-emerald-600" />
            </div>
            <h3 className="text-lg font-bold text-neutral-805">{getTranslation(language, 'products.no_products')}</h3>
            <p className="text-sm text-neutral-400 font-sans">Wait a few seconds for database seed setup or try clearing your search keyword filters!</p>
          </div>
        </div>
      )}

      {/* Section 5: Trust and Security Features Section */}
      <section className="mt-20 pt-16 border-t border-neutral-100">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="text-[11px] font-black uppercase text-emerald-700 tracking-wider bg-emerald-50 px-3 py-1 rounded-full">Why Choose Agri Cart?</span>
          <h3 className="text-2xl font-black text-neutral-850 tracking-tight">The Modern Way to Buy Direct</h3>
          <p className="text-sm text-neutral-400">We bridge the gap between hard-working rural farmers and health-conscious families with next-generation secure transactions.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-white border border-neutral-100 p-8 rounded-3xl shadow-sm hover:shadow-md transition-all text-center space-y-4">
            <div className="mx-auto w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
              <Sprout className="h-7 w-7" />
            </div>
            <h4 className="text-base font-extrabold text-neutral-850">100% Farm Fresh Delivery</h4>
            <p className="text-xs text-neutral-400 leading-normal font-medium">
              Harvested at dawn upon your order placement, sorted under strict hygiene standards and delivered chilled to your doorstep to lock in peak natural nutrients.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white border border-neutral-100 p-8 rounded-3xl shadow-sm hover:shadow-md transition-all text-center space-y-4">
            <div className="mx-auto w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600">
              <Tractor className="h-7 w-7" />
            </div>
            <h4 className="text-base font-extrabold text-neutral-850">Direct Sourced from Farmers</h4>
            <p className="text-xs text-neutral-400 leading-normal font-medium">
              We cut out middleman logistics entirely, allowing local agricultural growers to claim fair wholesale market values and build resilient commercial livelihoods.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white border border-neutral-100 p-8 rounded-3xl shadow-sm hover:shadow-md transition-all text-center space-y-4">
            <div className="mx-auto w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7 text-amber-600">
                <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>
            <h4 className="text-base font-extrabold text-neutral-850">Secure Direct UPI Payments</h4>
            <p className="text-xs text-neutral-400 leading-normal font-medium">
              Features an encrypted dynamic bank network settlement corridor that verifies UPI payments directly into private farmer accounts securely on checkouts.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
