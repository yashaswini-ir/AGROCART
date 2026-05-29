import React from 'react';
import { useApp } from './AppContext';
import { getTranslation } from '../translations';
import { ShieldAlert, CheckCircle, Trash2, Shield, Users, Tractor, Sprout, Clipboard, UserCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { UserRole } from '../types';

export const AdminDashboard: React.FC = () => {
  const { 
    products, 
    orders, 
    allUsers, 
    allFarmers, 
    language, 
    approveProduct, 
    rejectProduct, 
    updateUserRole, 
    showToast 
  } = useApp();

  // Filter products needing approval (approved is false)
  const pendingProducts = products.filter((p) => p.approved === false);

  const handlePromoteUser = async (uid: string, nextRole: UserRole) => {
    if (window.confirm(`Are you sure you want to promote this user to ${nextRole.toUpperCase()}?`)) {
      await updateUserRole(uid, nextRole);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Title Header */}
      <div>
        <h1 className="text-2xl font-black text-neutral-900 tracking-tight flex items-center space-x-2">
          <Shield className="h-6 w-6 text-emerald-600 animate-pulse" />
          <span>{getTranslation(language, 'admin.title')}</span>
        </h1>
        <p className="text-sm text-neutral-500 font-sans mt-0.5">{getTranslation(language, 'admin.subtitle')}</p>
      </div>

      {/* Admin stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white border border-neutral-200 rounded-2xl p-5 shadow-sm space-y-1 flex items-center space-x-4">
          <div className="p-3 bg-neutral-100 text-neutral-700 rounded-xl">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-[10px] text-neutral-400 font-extrabold uppercase tracking-widest">{getTranslation(language, 'admin.stats_users')}</span>
            <span className="block text-xl font-bold font-sans mt-0.5">{allUsers.length}</span>
          </div>
        </div>

        <div className="bg-white border border-neutral-200 rounded-2xl p-5 shadow-sm space-y-1 flex items-center space-x-4">
          <div className="p-3 bg-emerald-50 text-emerald-700 rounded-xl">
            <Tractor className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-[10px] text-neutral-400 font-extrabold uppercase tracking-widest">{getTranslation(language, 'admin.stats_farmers')}</span>
            <span className="block text-xl font-bold font-sans mt-0.5">{allFarmers.length}</span>
          </div>
        </div>

        <div className="bg-white border border-neutral-200 rounded-2xl p-5 shadow-sm space-y-1 flex items-center space-x-4">
          <div className="p-3 bg-indigo-50 text-indigo-700 rounded-xl">
            <Sprout className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-[10px] text-neutral-400 font-extrabold uppercase tracking-widest">{getTranslation(language, 'admin.stats_products')}</span>
            <span className="block text-xl font-bold font-sans mt-0.5">{products.length}</span>
          </div>
        </div>

        <div className="bg-white border border-neutral-200 rounded-2xl p-5 shadow-sm space-y-1 flex items-center space-x-4">
          <div className="p-3 bg-amber-50 text-amber-700 rounded-xl">
            <Clipboard className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-[10px] text-neutral-400 font-extrabold uppercase tracking-widest">Total Orders Handled</span>
            <span className="block text-xl font-bold font-sans mt-0.5">{orders.length}</span>
          </div>
        </div>
      </div>

      {/* Main Approval Table Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Product Approval Queue (Col span 7) */}
        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-lg font-black text-neutral-800 flex items-center space-x-2">
            <ShieldAlert className="h-5 w-5 text-amber-500" />
            <span>{getTranslation(language, 'admin.manage_products')}</span>
          </h2>

          {pendingProducts.length > 0 ? (
            <div className="bg-white border border-neutral-200/90 rounded-2xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-neutral-100 text-left">
                  <thead className="bg-neutral-50 text-xs text-neutral-400 uppercase tracking-widest font-bold">
                    <tr>
                      <th className="px-5 py-4">Produce details</th>
                      <th className="px-5 py-4">Farmer Brand</th>
                      <th className="px-5 py-4">Price</th>
                      <th className="px-5 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100 text-xs">
                    {pendingProducts.map((p) => (
                      <tr id={`admin-row-prod-${p.productId}`} key={p.productId} className="hover:bg-neutral-50/50">
                        <td className="px-5 py-4">
                          <div className="font-extrabold text-neutral-800">{p.productName}</div>
                          <div className="text-[10px] text-neutral-400 font-mono mt-0.5">{p.category}</div>
                        </td>
                        <td className="px-5 py-4 font-sans text-neutral-500 font-medium">{p.farmerName}</td>
                        <td className="px-5 py-4 font-bold text-emerald-800 font-mono">₹{p.price} / kg</td>
                        <td className="px-5 py-4 text-right space-x-1">
                          <button
                            id={`admin-approve-${p.productId}`}
                            onClick={() => approveProduct(p.productId)}
                            className="bg-emerald-50 hover:bg-emerald-100 text-emerald-700 px-2.5 py-1.5 rounded-lg font-bold transition-all cursor-pointer"
                          >
                            Approve
                          </button>
                          <button
                            id={`admin-reject-${p.productId}`}
                            onClick={() => rejectProduct(p.productId)}
                            className="bg-red-50 hover:bg-red-100 text-red-650 px-2.5 py-1.5 rounded-lg font-bold transition-all cursor-pointer"
                          >
                            Decline
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div id="admin-empty-p-queue" className="text-center py-12 bg-white border border-neutral-100 rounded-2xl flex flex-col items-center justify-center space-y-2">
              <CheckCircle className="h-6 w-6 text-emerald-500 animate-pulse" />
              <p className="text-xs text-neutral-450 font-sans">{getTranslation(language, 'admin.no_pending_products')}</p>
            </div>
          )}
        </div>

        {/* User Roles directory & Promotion panel (Col span 5) */}
        <div className="lg:col-span-5 space-y-4">
          <h2 className="text-lg font-black text-neutral-800 flex items-center space-x-2">
            <UserCheck className="h-5 w-5 text-emerald-600" />
            <span>{getTranslation(language, 'admin.manage_users')}</span>
          </h2>

          <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-sm">
            <div className="divide-y divide-neutral-100">
              {allUsers.map((u) => (
                <div 
                  id={`admin-user-block-${u.uid}`}
                  key={u.uid} 
                  className="p-4 flex items-center justify-between text-xs hover:bg-neutral-50/50"
                >
                  <div className="space-y-0.5">
                    <div className="font-bold text-neutral-850 select-all font-mono">{u.name}</div>
                    <div className="text-[10px] text-neutral-400 font-mono">{u.email}</div>
                  </div>

                  <div className="flex items-center space-x-3.5">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-extrabold uppercase tracking-wider ${
                      u.role === 'admin' ? 'bg-amber-100 text-amber-800' :
                      u.role === 'farmer' ? 'bg-emerald-100 text-emerald-800' : 'bg-neutral-100 text-neutral-700'
                    }`}>
                      {u.role}
                    </span>

                    {u.role !== 'admin' && (
                      <div className="flex gap-1">
                        {u.role === 'customer' && (
                          <button
                            id={`admin-user-promote-farmer-${u.uid}`}
                            onClick={() => handlePromoteUser(u.uid, 'farmer')}
                            className="bg-neutral-100 hover:bg-neutral-200 text-neutral-600 px-2 py-1 rounded font-bold cursor-pointer transition-colors"
                          >
                            To Farmer
                          </button>
                        )}
                        <button
                          id={`admin-user-promote-admin-${u.uid}`}
                          onClick={() => handlePromoteUser(u.uid, 'admin')}
                          className="bg-neutral-800 hover:bg-neutral-900 text-white px-2 py-1 rounded font-bold cursor-pointer transition-colors"
                        >
                          To Admin
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
