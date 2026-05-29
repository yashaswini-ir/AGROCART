import React, { useState } from 'react';
import { useApp } from './AppContext';
import { getTranslation } from '../translations';
import { Tractor, Sprout, ShoppingBag, Plus, Sparkles, Pencil, Trash, FileText, CheckCircle, PackageCheck, AlertCircle, TrendingUp, IndianRupee } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types';

export const FarmerDashboard: React.FC = () => {
  const { 
    userProfile, 
    farmerProfile, 
    products, 
    orders, 
    language, 
    saveFarmerProfile, 
    addProduct, 
    editProduct, 
    deleteProduct, 
    updateOrderStatus, 
    showToast 
  } = useApp();

  const [farmName, setFarmName] = useState(farmerProfile?.farmerName || userProfile?.name || '');
  const [farmLocation, setFarmLocation] = useState(farmerProfile?.farmLocation || '');
  const [upiId, setUpiId] = useState(farmerProfile?.upiId || '');
  
  // Product dialog triggers
  const [openAddModal, setOpenAddModal] = useState(false);
  const [editingProd, setEditingProd] = useState<Product | null>(null);

  // Form states for adding/editing product
  const [prodName, setProdName] = useState('');
  const [prodCategory, setProdCategory] = useState('Vegetables');
  const [prodPrice, setProdPrice] = useState(0);
  const [prodStock, setProdStock] = useState(0);
  const [prodDesc, setProdDesc] = useState('');
  const [prodImage, setProdImage] = useState('');

  // Filter listings representing this farmer
  const farmerId = userProfile?.uid || '';
  const myProducts = products.filter((p) => p.farmerId === farmerId);
  const myOrders = orders.filter((o) => o.farmerId === farmerId);

  // Stats calculate
  const totalSalesCount = myOrders
    .filter(o => o.orderStatus === 'completed')
    .reduce((acc, o) => acc + o.totalAmount, 0);

  const pendingFulfillmentsCount = myOrders
    .filter(o => o.orderStatus === 'pending' || o.orderStatus === 'processing')
    .length;

  const handleUpdateFarmProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!farmName || !farmLocation || !upiId) {
      showToast("All farm profile parameters are mandatory", "error");
      return;
    }
    await saveFarmerProfile(farmName, farmLocation, upiId);
  };

  const handleOpenAdd = () => {
    setProdName('');
    setProdCategory('Vegetables');
    setProdPrice(0);
    setProdStock(0);
    setProdDesc('');
    setProdImage('');
    setEditingProd(null);
    setOpenAddModal(true);
  };

  const handleOpenEdit = (p: Product) => {
    setEditingProd(p);
    setProdName(p.productName);
    setProdCategory(p.category);
    setProdPrice(p.price);
    setProdStock(p.stock);
    setProdDesc(p.description || '');
    setProdImage(p.images?.[0] || '');
    setOpenAddModal(true);
  };

  const handleSubmitProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName.trim() || prodPrice <= 0 || prodStock < 0) {
      showToast("Please enter valid product specifications", "error");
      return;
    }

    if (editingProd) {
      await editProduct(editingProd.productId, prodName, prodCategory, prodPrice, prodStock, prodDesc, prodImage);
    } else {
      await addProduct(prodName, prodCategory, prodPrice, prodStock, prodDesc, prodImage);
    }
    setOpenAddModal(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Welcome Banner metrics */}
      <div className="bg-emerald-950 text-white rounded-3xl p-6 md:p-8 relative overflow-hidden flex flex-col md:flex-row md:items-center md:justify-between gap-6 shadow-md border border-emerald-900">
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-emerald-800 rounded-full text-xs font-semibold tracking-wider uppercase text-emerald-300">
            <Tractor className="h-3 w-3" />
            <span>{getTranslation(language, 'dashboard.role_farmer')}</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">
            {getTranslation(language, 'dashboard.welcome', { name: userProfile?.name || 'Farmer' })}
          </h1>
          <p className="text-sm text-emerald-200/80 font-sans max-w-md">
            Manage your crop listings, track incoming customer orders, and update UPI payment settings.
          </p>
        </div>

        {/* Quick stats board */}
        <div className="relative z-10 grid grid-cols-3 gap-4 md:w-auto w-full">
          <div className="bg-emerald-900/60 p-4 rounded-2xl border border-emerald-850 text-center min-w-[100px]">
            <TrendingUp className="h-4 w-4 text-emerald-400 mx-auto mb-1" />
            <span className="block text-[10px] text-emerald-200 uppercase tracking-widest font-extrabold">{getTranslation(language, 'dashboard.stats.total_sales')}</span>
            <span className="block text-xl font-bold font-sans mt-1">₹{totalSalesCount}</span>
          </div>
          <div className="bg-emerald-900/60 p-4 rounded-2xl border border-emerald-850 text-center min-w-[100px]">
            <Sprout className="h-4 w-4 text-emerald-400 mx-auto mb-1" />
            <span className="block text-[10px] text-emerald-200 uppercase tracking-widest font-extrabold">{getTranslation(language, 'dashboard.stats.active_listings')}</span>
            <span className="block text-xl font-bold font-sans mt-1">{myProducts.length}</span>
          </div>
          <div className="bg-emerald-900/60 p-4 rounded-2xl border border-emerald-850 text-center min-w-[100px]">
            <ShoppingBag className="h-4 w-4 text-emerald-400 mx-auto mb-1 animate-pulse" />
            <span className="block text-[10px] text-emerald-200 uppercase tracking-widest font-extrabold">{getTranslation(language, 'dashboard.stats.pending_orders')}</span>
            <span className="block text-xl font-bold font-sans mt-1 text-amber-350">{pendingFulfillmentsCount}</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Farm profile Settings vs Products listings */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left column: Setup UI Settings Form (Col span 4) */}
        <div className="lg:col-span-4 bg-white border border-neutral-200 rounded-3xl p-6 shadow-sm space-y-6 h-fit">
          <h2 className="text-lg font-black text-neutral-800 border-b border-neutral-100 pb-3 flex items-center space-x-2">
            <Tractor className="h-5 w-5 text-emerald-600" />
            <span>{getTranslation(language, 'dashboard.farm_settings')}</span>
          </h2>

          <form onSubmit={handleUpdateFarmProfile} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider">Farm Brand / User Name</label>
              <input
                id="farm-input-name"
                type="text"
                value={farmName}
                onChange={(e) => setFarmName(e.target.value)}
                className="w-full px-4 py-2.5 bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-emerald-500 border border-neutral-200 rounded-xl text-sm font-sans text-neutral-800"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider">{getTranslation(language, 'dashboard.farm_location')}</label>
              <input
                id="farm-input-loc"
                type="text"
                placeholder="e.g. Mandya, Karnataka"
                value={farmLocation}
                onChange={(e) => setFarmLocation(e.target.value)}
                className="w-full px-4 py-2.5 bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-emerald-500 border border-neutral-200 rounded-xl text-sm font-sans text-neutral-800"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider">{getTranslation(language, 'dashboard.upi_id')}</label>
              <input
                id="farm-input-upi"
                type="text"
                placeholder="e.g. farmername@okhdfc"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                className="w-full px-4 py-2.5 bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-emerald-500 border border-neutral-200 rounded-xl text-sm font-sans text-neutral-800"
              />
            </div>

            <button
              id="farm-btn-save"
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl text-xs uppercase tracking-widest transition-colors shadow-sm cursor-pointer"
            >
              {getTranslation(language, 'dashboard.btn_save_farm')}
            </button>
          </form>
        </div>

        {/* Right column: Listings Grid + Add Produces button (Col span 8) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-neutral-900 tracking-tight">{getTranslation(language, 'dashboard.my_listings')}</h2>
              <p className="text-xs text-neutral-400 font-sans mt-0.5">Listings require Admin approval before being visible on public Browse markets.</p>
            </div>
            
            <button
              id="farm-add-prod-btn"
              onClick={handleOpenAdd}
              className="inline-flex items-center space-x-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer transition-all shadow-sm"
            >
              <Plus className="h-4 w-4" />
              <span>{getTranslation(language, 'dashboard.add_product')}</span>
            </button>
          </div>

          {/* Table List Products */}
          {myProducts.length > 0 ? (
            <div className="bg-white border border-neutral-200 rounded-3xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-neutral-100 text-left">
                  <thead className="bg-neutral-50">
                    <tr>
                      <th className="px-6 py-4.5 text-xs font-bold text-neutral-400 uppercase tracking-widest">Crop</th>
                      <th className="px-6 py-4.5 text-xs font-bold text-neutral-400 uppercase tracking-widest">Category</th>
                      <th className="px-6 py-4.5 text-xs font-bold text-neutral-400 uppercase tracking-widest">Price</th>
                      <th className="px-6 py-4.5 text-xs font-bold text-neutral-400 uppercase tracking-widest">Stock</th>
                      <th className="px-6 py-4.5 text-xs font-bold text-neutral-400 uppercase tracking-widest">Status</th>
                      <th className="px-6 py-4.5 text-xs font-bold text-neutral-400 uppercase tracking-widest text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100 text-sm">
                    {myProducts.map((p) => {
                      const isLowStock = p.stock < 10;
                      return (
                        <tr 
                          id={`farm-row-prod-${p.productId}`} 
                          key={p.productId} 
                          className={`transition-colors duration-150 ${
                            isLowStock 
                              ? 'bg-red-50/20 hover:bg-red-50/40' 
                              : 'hover:bg-neutral-50/50'
                          }`}
                        >
                          <td className="px-6 py-4 font-bold text-neutral-800">
                            <div className="flex items-center space-x-2">
                              <span>{p.productName}</span>
                              {isLowStock && (
                                <span className="inline-flex items-center space-x-1 bg-red-100 text-red-700 text-[9px] font-black tracking-wide uppercase px-2 py-0.5 rounded border border-red-200 animate-pulse">
                                  <AlertCircle className="h-3 w-3" />
                                  <span>Low Stock</span>
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4 text-xs text-neutral-500">{p.category}</td>
                          <td className="px-6 py-4 font-semibold text-emerald-800 font-mono">₹{p.price} / kg</td>
                          <td className="px-6 py-4 font-mono">
                            <div className="flex items-center space-x-2">
                              <span className={isLowStock ? 'text-red-650 font-black' : 'text-neutral-700'}>
                                {p.stock} kg
                              </span>
                              {isLowStock && (
                                <span className="relative flex h-2.5 w-2.5">
                                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-550"></span>
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-0.5 rounded-lg text-[10px] font-extrabold uppercase tracking-wide ${
                              p.approved ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                            }`}>
                              {p.approved ? 'Approved' : 'Pending'}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right space-x-2">
                            <button
                              id={`farm-edit-prod-${p.productId}`}
                              onClick={() => handleOpenEdit(p)}
                              className="p-1.5 hover:bg-neutral-100 text-neutral-500 hover:text-neutral-900 rounded-lg transition-colors cursor-pointer"
                            >
                              <Pencil className="h-4 w-4" />
                            </button>
                            <button
                              id={`farm-delete-prod-${p.productId}`}
                              onClick={() => deleteProduct(p.productId)}
                              className="p-1.5 hover:bg-red-50 text-neutral-400 hover:text-red-600 rounded-lg transition-colors cursor-pointer"
                            >
                              <Trash className="h-4 w-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div id="farm-no-listings" className="text-center py-16 bg-white border border-neutral-100 rounded-3xl">
              <div className="max-w-xs mx-auto space-y-3.5">
                <Sprout className="h-10 w-10 text-emerald-600 mx-auto animate-bounce" />
                <h3 className="text-sm font-bold text-neutral-800">{getTranslation(language, 'products.no_products')}</h3>
                <p className="text-xs text-neutral-400">Click the plus button in the upper right corner to list your first crop!</p>
              </div>
            </div>
          )}

          {/* Received Orders section */}
          <div className="space-y-4 pt-4">
            <div>
              <h2 className="text-xl font-extrabold text-neutral-900 tracking-tight">{getTranslation(language, 'dashboard.orders_received')}</h2>
              <p className="text-xs text-neutral-400 font-sans mt-0.5">These orders are created when buyers checkout with products from your farm.</p>
            </div>

            {myOrders.length > 0 ? (
              <div className="space-y-4">
                {myOrders.map((o) => (
                  <div 
                    id={`farm-order-block-${o.orderId}`}
                    key={o.orderId} 
                    className="bg-white p-5 rounded-2xl border border-neutral-200/80 space-y-4 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <span className="text-neutral-400 uppercase text-[9px] font-bold">CUSTOMER ORDER</span>
                        <div className="font-bold text-neutral-850 select-all font-mono">ID: {o.orderId}</div>
                      </div>
                      
                      <span className={`px-2.5 py-0.5 rounded-lg font-extrabold uppercase tracking-wide ${
                        o.orderStatus === 'completed' ? 'bg-emerald-50 text-emerald-700' :
                        o.orderStatus === 'cancelled' ? 'bg-red-50 text-red-700' :
                        o.orderStatus === 'processing' ? 'bg-blue-50 text-blue-700' : 'bg-amber-50 text-amber-700'
                      }`}>
                        {o.orderStatus}
                      </span>
                    </div>

                    <div className="border-t border-b border-dashed border-neutral-150 py-3 flex justify-between items-start gap-4">
                      <div className="space-y-1">
                        <span className="block font-bold text-neutral-700">Buyer: {o.customerName}</span>
                        <span className="block text-neutral-400 leading-normal max-w-sm">Shipping: {o.deliveryAddress}</span>
                      </div>
                      <div className="text-right space-y-1 min-w-[80px]">
                        <span className="block text-neutral-400 uppercase tracking-wide text-[9px] font-extrabold">Total payout</span>
                        <span className="block text-sm font-bold text-emerald-700">₹{o.totalAmount}</span>
                        <span className="block text-[10px] text-neutral-500 font-mono capitalize">{o.paymentMethod.replace('_', ' ')}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="space-y-0.5">
                        <span className="text-[10px] text-neutral-400 font-bold uppercase">Harvest Ordered:</span>
                        <span className="text-[11px] font-medium text-neutral-750 font-mono">
                          {o.products.map(itm => `${itm.productName} (${itm.quantity} kg)`).join(', ')}
                        </span>
                      </div>

                      {/* Progression status actions buttons */}
                      {o.orderStatus !== 'completed' && o.orderStatus !== 'cancelled' && (
                        <div className="flex gap-2">
                          {o.orderStatus === 'pending' && (
                            <button
                              id={`farm-order-ship-${o.orderId}`}
                              onClick={() => updateOrderStatus(o.orderId, 'processing')}
                              className="px-3 py-1.5 bg-blue-650 hover:bg-blue-700 text-white rounded-lg font-bold hover:shadow-sm"
                            >
                              Fulfill Crop
                            </button>
                          )}
                          {o.orderStatus === 'processing' && (
                            <button
                              id={`farm-order-comp-${o.orderId}`}
                              onClick={() => updateOrderStatus(o.orderId, 'completed')}
                              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold hover:shadow-sm flex items-center space-x-1"
                            >
                              <CheckCircle className="h-3.5 w-3.5" />
                              <span>Delivered</span>
                            </button>
                          )}
                          <button
                            id={`farm-order-cancel-${o.orderId}`}
                            onClick={() => updateOrderStatus(o.orderId, 'cancelled')}
                            className="px-3 py-1.5 border border-red-200 text-red-600 hover:bg-red-55 rounded-lg font-bold"
                          >
                            Declined
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div id="farm-no-orders" className="text-center py-10 bg-white border border-neutral-105 rounded-3xl">
                <div className="max-w-xs mx-auto space-y-2">
                  <FileText className="h-8 w-8 text-neutral-300 mx-auto" />
                  <h3 className="text-xs font-bold text-neutral-400">{getTranslation(language, 'dashboard.no_orders')}</h3>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* --- MODAL DIALOG: Add / Edit Product --- */}
      <AnimatePresence>
        {openAddModal && (
          <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="fixed inset-0 bg-black/45 backdrop-blur-sm transition-opacity" onClick={() => setOpenAddModal(false)}></div>
            
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <motion.div
                id="farm-product-dialog"
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                className="relative transform overflow-hidden rounded-3xl bg-white p-6 sm:p-8 text-left shadow-xl transition-all w-full max-w-lg border border-neutral-200"
              >
                <h3 className="text-lg font-black text-neutral-800 mb-6 flex items-center space-x-2">
                  <Sparkles className="h-5 w-5 text-emerald-500 animate-spin" />
                  <span>{editingProd ? getTranslation(language, 'dashboard.edit_product') : getTranslation(language, 'dashboard.add_product')}</span>
                </h3>

                <form onSubmit={handleSubmitProduct} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider">{getTranslation(language, 'dashboard.product_name')}</label>
                      <input
                        id="dialog-prod-name"
                        type="text"
                        required
                        value={prodName}
                        onChange={(e) => setProdName(e.target.value)}
                        className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-sans"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider">{getTranslation(language, 'dashboard.category')}</label>
                      <select
                        id="dialog-prod-cat"
                        value={prodCategory}
                        onChange={(e) => setProdCategory(e.target.value)}
                        className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-sans"
                      >
                        <option value="Vegetables">Vegetables</option>
                        <option value="Fruits">Fruits</option>
                        <option value="Grains & Pulses">Grains & Pulses</option>
                        <option value="Dairy & Others">Dairy & Others</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider">{getTranslation(language, 'dashboard.price')}</label>
                      <input
                        id="dialog-prod-price"
                        type="number"
                        required
                        min={1}
                        value={prodPrice}
                        onChange={(e) => setProdPrice(Number(e.target.value))}
                        className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-mono font-bold"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider">{getTranslation(language, 'dashboard.stock')}</label>
                      <input
                        id="dialog-prod-stock"
                        type="number"
                        required
                        min={0}
                        value={prodStock}
                        onChange={(e) => setProdStock(Number(e.target.value))}
                        className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-mono font-bold"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider">{getTranslation(language, 'dashboard.description')}</label>
                    <textarea
                      id="dialog-prod-desc"
                      rows={2}
                      value={prodDesc}
                      onChange={(e) => setProdDesc(e.target.value)}
                      className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-sans"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider">{getTranslation(language, 'dashboard.images')}</label>
                    <input
                      id="dialog-prod-image"
                      type="text"
                      placeholder="https://images.unsplash.com/photo-..."
                      value={prodImage}
                      onChange={(e) => setProdImage(e.target.value)}
                      className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-xs font-mono"
                    />
                  </div>

                  <div className="flex justify-end gap-2.5 pt-4 border-t border-neutral-100">
                    <button
                      id="dialog-prod-cancel"
                      type="button"
                      onClick={() => setOpenAddModal(false)}
                      className="px-4 py-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-600 rounded-xl text-xs font-bold cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      id="dialog-prod-save"
                      type="submit"
                      className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold cursor-pointer"
                    >
                      {getTranslation(language, 'dashboard.btn_save')}
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
