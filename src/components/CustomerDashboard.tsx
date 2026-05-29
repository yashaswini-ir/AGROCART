import React, { useState } from 'react';
import { useApp } from './AppContext';
import { getTranslation } from '../translations';
import { User, MapPin, ClipboardList, Ban, RefreshCw, Smile, Calendar, BadgePercent } from 'lucide-react';
import { motion } from 'motion/react';

export const CustomerDashboard: React.FC = () => {
  const { 
    userProfile, 
    orders, 
    language, 
    updateProfileAddress, 
    cancelOrder, 
    showToast 
  } = useApp();

  const [address, setAddress] = useState(userProfile?.address || '');
  const [savingAddr, setSavingAddr] = useState(false);

  const myOrders = orders; // Automatically filtered to the customer's owned items in context

  const handleUpdateAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!address.trim()) {
      showToast("Please enter a valid address", "error");
      return;
    }
    setSavingAddr(true);
    await updateProfileAddress(address);
    setSavingAddr(false);
  };

  const handleCancelOrder = async (orderId: string) => {
    if (window.confirm("Are you sure you want to cancel this pending harvest order?")) {
      await cancelOrder(orderId);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Welcome Board */}
      <div className="bg-neutral-900 text-white rounded-3xl p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6 border border-neutral-800">
        <div className="space-y-1.5Col">
          <div className="inline-flex items-center space-x-1 px-2.5 py-1 bg-neutral-850 rounded-full border border-neutral-800 text-xs font-bold text-neutral-300 tracking-wider uppercase">
            <User className="h-3.5 w-3.5 text-emerald-500" />
            <span>{getTranslation(language, 'dashboard.role_customer')}</span>
          </div>
          <h1 className="text-2xl font-black mt-2">
            {getTranslation(language, 'dashboard.welcome', { name: userProfile?.name || 'Customer' })}
          </h1>
          <p className="text-xs text-neutral-400 font-sans mt-1">
            Track your delivery stages, cancel pending farmer lists, and configure your default shipping address.
          </p>
        </div>

        <div className="text-left md:text-right">
          <div className="text-[10px] text-neutral-400 uppercase tracking-widest font-extrabold">Active Purchases</div>
          <div className="text-3xl font-black text-emerald-500 font-sans mt-1">
            {myOrders.filter(o => o.orderStatus !== 'cancelled' && o.orderStatus !== 'completed').length}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Address Settings Manager */}
        <div className="lg:col-span-4 bg-white border border-neutral-200 rounded-3xl p-6 shadow-sm space-y-6 h-fit">
          <h2 className="text-lg font-black text-neutral-800 border-b border-neutral-100 pb-3 flex items-center space-x-2">
            <MapPin className="h-5 w-5 text-emerald-600" />
            <span>Delivery Preferences</span>
          </h2>

          <form onSubmit={handleUpdateAddress} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider">{getTranslation(language, 'cart.address_placeholder')}</label>
              <textarea
                id="customer-address-area"
                rows={4}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House No., Street, City, ZIP Code"
                className="w-full px-4 py-3 bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-emerald-500 border border-neutral-200 rounded-xl text-sm font-sans text-neutral-800"
              />
            </div>

            <button
              id="customer-address-save-btn"
              type="submit"
              disabled={savingAddr}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl text-xs uppercase tracking-widest cursor-pointer transition-colors"
            >
              Update Address
            </button>
          </form>
        </div>

        {/* Right Orders List */}
        <div className="lg:col-span-8 space-y-6">
          <h2 className="text-xl font-extrabold text-neutral-900 tracking-tight flex items-center space-x-2">
            <ClipboardList className="h-6 w-6 text-emerald-600" />
            <span>{getTranslation(language, 'dashboard.customer_orders')}</span>
          </h2>

          {myOrders.length > 0 ? (
            <div className="space-y-4">
              {myOrders.map((o) => (
                <div 
                  id={`cust-order-block-${o.orderId}`}
                  key={o.orderId} 
                  className="bg-white p-5 rounded-2xl border border-neutral-200/80 space-y-4"
                >
                  <div className="flex items-center justify-between text-xs">
                    <div className="space-y-0.5">
                      <span className="text-neutral-400 font-bold uppercase text-[9px] tracking-wide flex items-center">
                        <Calendar className="h-3 w-3 mr-1 text-neutral-500" />
                        Placed: {new Date(o.createdAt).toLocaleDateString()}
                      </span>
                      <div className="font-extrabold text-neutral-800 font-mono select-all">ORDER: {o.orderId}</div>
                    </div>

                    <span className={`px-2.5 py-0.5 rounded-lg text-[10px] font-extrabold uppercase tracking-widest ${
                      o.orderStatus === 'completed' ? 'bg-emerald-50 text-emerald-800' :
                      o.orderStatus === 'cancelled' ? 'bg-red-50 text-red-800' :
                      o.orderStatus === 'processing' ? 'bg-blue-50 text-blue-800' : 'bg-amber-50 text-amber-800'
                    }`}>
                      {o.orderStatus}
                    </span>
                  </div>

                  <div className="border-t border-b border-dashed border-neutral-150 py-3.5 flex justify-between gap-4 text-xs">
                    <div>
                      <span className="block text-neutral-400 uppercase tracking-wider text-[9px] font-bold">Producing items</span>
                      <div className="mt-1 font-extrabold text-neutral-800 font-mono">
                        {o.products.map(itm => `${itm.productName} (${itm.quantity} kg)`).join(', ')}
                      </div>
                    </div>

                    <div className="text-right min-w-[100px]">
                      <span className="block text-neutral-400 uppercase tracking-wider text-[9px] font-bold">Amount Paid</span>
                      <span className="text-base font-black text-emerald-700 font-sans mt-0.5 block">₹{o.totalAmount}</span>
                      <span className="text-[10px] text-neutral-400 uppercase tracking-wider font-semibold font-sans">via {o.paymentMethod.replace('_', ' ')}</span>
                    </div>
                  </div>

                  {/* Actions Area */}
                  <div className="flex items-center justify-between text-xs pt-1">
                    <div className="text-neutral-400 font-sans select-all leading-normal">
                      UPI Ref: <span className="font-mono text-neutral-600 font-bold">{o.upiTransactionId || 'COD Direct'}</span>
                    </div>

                    {o.orderStatus === 'pending' && (
                      <button
                        id={`cust-order-cancel-btn-${o.orderId}`}
                        onClick={() => handleCancelOrder(o.orderId)}
                        className="inline-flex items-center space-x-1 text-red-600 hover:text-red-700 hover:bg-red-50 border border-red-100 px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer"
                      >
                        <Ban className="h-3.5 w-3.5" />
                        <span>Cancel</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div id="customer-no-orders" className="text-center py-20 bg-white border border-neutral-100 rounded-3xl">
              <div className="max-w-xs mx-auto space-y-3">
                <Smile className="h-10 w-10 text-emerald-500 mx-auto animate-bounce" />
                <h3 className="text-md font-bold text-neutral-800">{getTranslation(language, 'dashboard.no_orders')}</h3>
                <p className="text-xs text-neutral-450 leading-relaxed">You haven't bought anything fresh yet. Head to the Browse listings to supply your pantry!</p>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
