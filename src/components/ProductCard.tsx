import React from 'react';
import { Product } from '../types';
import { useApp } from './AppContext';
import { getTranslation } from '../translations';
import { ShoppingCart, Sprout, ShieldCheck, Star, Sparkles, Check, Heart, Plus, Minus } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { language, cart, addToCart, updateCartQuantity, removeFromCart } = useApp();

  const isOutOfStock = product.stock <= 0;

  // Find if product already in cart
  const cartItem = cart.find(item => item.product.productId === product.productId);
  const cartQuantity = cartItem ? cartItem.quantity : 0;

  // Stable procedural ratings to achieve beautiful, static ratings
  const nameLen = product.productName.length;
  const ratingVal = (4.4 + (nameLen % 6) * 0.1).toFixed(1);
  const totalReviews = 25 + Math.round((product.price * nameLen) % 230);

  // Cross-out original retail price tracker simulation (e.g. 25% markup)
  const originalPrice = Math.round(product.price * 1.25);
  const discountPercent = 20;

  // Category tags mapping translate helper
  const getCategoryTranslation = (cat: string) => {
    if (cat.toLowerCase().includes('veg')) return getTranslation(language, 'products.veg');
    if (cat.toLowerCase().includes('fruit')) return getTranslation(language, 'products.fruit');
    if (cat.toLowerCase().includes('grain') || cat.toLowerCase().includes('pulse') || cat.toLowerCase().includes('rice')) return 'Rice & Grains';
    if (cat.toLowerCase().includes('dairy') || cat.toLowerCase().includes('paneer') || cat.toLowerCase().includes('milk')) return 'Dairy';
    return 'Organic Prods';
  };

  return (
    <div 
      id={`prod-card-${product.productId}`}
      className="group bg-white rounded-3xl border border-neutral-100 hover:border-emerald-200 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
    >
      {/* Product Image Frame */}
      <div className="relative pt-[75%] bg-neutral-50 overflow-hidden select-none">
        
        {/* Unsplash Image with soft scaling hover */}
        <img
          id={`prod-img-${product.productId}`}
          referrerPolicy="no-referrer"
          src={product.images?.[0] || "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=600"}
          alt={product.productName}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />

        {/* Top-row elements */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 items-center">
          {/* Category Pill Tag */}
          <span className="bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full border border-neutral-150/40 text-[9px] font-black uppercase tracking-wider text-emerald-800 flex items-center gap-1 shadow-sm">
            <Sprout className="h-3 w-3 text-emerald-600" />
            <span>{getCategoryTranslation(product.category)}</span>
          </span>

          {/* Discount Badge */}
          <span className="bg-emerald-600 text-white text-[9px] font-black px-2 py-1 rounded-full shadow-sm">
            {discountPercent}% OFF
          </span>
        </div>

        {/* Direct Sourced Verified Seal Badge Right Corner */}
        <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm text-emerald-600 p-1.5 rounded-full border border-neutral-150/40 shadow-sm" title="100% Direct From Verified Farmer">
          <ShieldCheck className="h-4 w-4" />
        </div>

        {/* Stock Level Out of Stock Alert overlay */}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-white/80 backdrop-blur-xs flex items-center justify-center">
            <span className="bg-neutral-900 border border-neutral-800 text-white px-4 py-2 rounded-2xl text-xs font-black uppercase tracking-wider shadow-md">
              {getTranslation(language, 'products.out_of_stock')}
            </span>
          </div>
        )}
      </div>

      {/* Card Content details */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        
        {/* Info Area */}
        <div className="space-y-2">
          
          {/* Sourcing Farmer Label */}
          <div className="flex items-center space-x-1">
            <span className="text-[10px] text-emerald-700 bg-emerald-50 font-extrabold uppercase tracking-widest px-2 py-0.5 rounded-lg">
              Farmer: {product.farmerName}
            </span>
          </div>

          {/* Product Name Title */}
          <h3 className="text-sm font-extrabold text-neutral-850 line-clamp-1 group-hover:text-emerald-700 transition-colors">
            {product.productName}
          </h3>

          {/* E-Commerce Star Rating Widget */}
          <div className="flex items-center space-x-1.5 text-xs">
            <div className="flex items-center text-amber-500">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
              <span className="ml-0.5 font-bold text-neutral-850">{ratingVal}</span>
            </div>
            <span className="text-neutral-350 text-[10px] font-bold">•</span>
            <span className="text-neutral-400 font-semibold text-[11px]">{totalReviews} ratings</span>
          </div>

          {/* Description line */}
          <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed min-h-[32px]">
            {product.description || "Cultivated organically & harvested with strict quality tests directly on rural family grounds."}
          </p>

        </div>

        {/* Price & Add to Cart Controls */}
        <div className="mt-5 pt-4 border-t border-neutral-50 flex items-center justify-between">
          
          {/* Price Tag Details */}
          <div>
            <span className="text-[9px] text-neutral-400 font-bold uppercase tracking-wider block leading-none mb-1">Direct Price</span>
            <div className="flex items-baseline space-x-1.5">
              <span className="text-lg font-black text-neutral-900">₹{product.price}</span>
              <span className="text-xs text-neutral-400 font-bold line-through">₹{originalPrice}</span>
              <span className="text-[11px] text-neutral-500 font-semibold">/ kg</span>
            </div>
            
            {/* Real Stock Level count */}
            <span className={`text-[10px] font-bold inline-block mt-1 ${product.stock < 15 ? 'text-rose-500' : 'text-neutral-400'}`}>
              Stock: {product.stock} kg
            </span>
          </div>

          {/* Action Button: Interactive Blinkit morphing Add Counter */}
          <div className="min-h-[40px] flex items-center">
            {isOutOfStock ? (
              <button
                disabled
                className="px-4 py-2 bg-neutral-100 text-neutral-400 rounded-xl text-xs font-black uppercase tracking-wider cursor-not-allowed border border-neutral-200/40"
              >
                Inactive
              </button>
            ) : cartQuantity === 0 ? (
              <button
                id={`prod-btn-add-${product.productId}`}
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(product, 1);
                }}
                className="px-5 py-2.5 bg-white hover:bg-emerald-50 border border-emerald-200 text-emerald-700 hover:text-emerald-800 rounded-xl text-xs font-black shadow-none hover:shadow-sm transition-all duration-200 flex items-center space-x-1 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5 mr-0.5 stroke-[3px]" />
                <span>ADD</span>
              </button>
            ) : (
              <div 
                id={`cart-qty-counter-${product.productId}`}
                className="flex items-center justify-between bg-emerald-600 rounded-xl text-white text-xs font-bold shadow-md h-9 p-1 min-w-[90px] select-none"
              >
                <button
                  onClick={() => {
                    if (cartQuantity === 1) {
                      removeFromCart(product.productId);
                    } else {
                      updateCartQuantity(product.productId, cartQuantity - 1);
                    }
                  }}
                  className="w-7 h-7 flex items-center justify-center font-black cursor-pointer rounded-lg hover:bg-emerald-700 active:scale-90 transition-all text-sm leading-none"
                  title="Decrease amount"
                >
                  <Minus className="h-3 w-3 stroke-[3px]" />
                </button>
                
                <span className="font-sans font-black px-1.5 min-w-[12px] text-center text-sm">{cartQuantity}</span>
                
                <button
                  onClick={() => updateCartQuantity(product.productId, cartQuantity + 1)}
                  className="w-7 h-7 flex items-center justify-center font-black cursor-pointer rounded-lg hover:bg-emerald-700 active:scale-90 transition-all text-sm leading-none"
                  title="Increase amount"
                >
                  <Plus className="h-3 w-3 stroke-[3px]" />
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
