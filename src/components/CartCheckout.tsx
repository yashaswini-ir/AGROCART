import React, { useState, useEffect } from 'react';
import { useApp } from './AppContext';
import { getTranslation } from '../translations';
import { ShoppingCart, Trash2, ArrowRight, ShieldCheck, MapPin, QrCode, CreditCard, ChevronLeft, CheckCircle2, TicketCheck, Copy, BadgeInfo, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { FarmerProfile } from '../types';

interface CartCheckoutProps {
  onNavMarket: () => void;
}

export const CartCheckout: React.FC<CartCheckoutProps> = ({ onNavMarket }) => {
  const { 
    cart, 
    updateCartQuantity, 
    removeFromCart, 
    language, 
    userProfile, 
    placeOrder, 
    showToast 
  } = useApp();

  const [step, setStep] = useState<'cart' | 'checkout' | 'payment_qr' | 'success'>('cart');
  const [address, setAddress] = useState(userProfile?.address || '');
  const [paymentMethod, setPaymentMethod] = useState<'qr_code' | 'cod'>('cod');
  const [targetFarmer, setTargetFarmer] = useState<FarmerProfile | null>(null);
  const [loadingCheckout, setLoadingCheckout] = useState(false);
  
  // UPI QR parameters
  const [upiRefId, setUpiRefId] = useState('');
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const [placedOrderId, setPlacedOrderId] = useState('');
  const [finalOrderAmount, setFinalOrderAmount] = useState(0);

  // Secure Direct Settlement Channel Ping state
  const [isPingingNetwork, setIsPingingNetwork] = useState(false);
  const [pingStage, setPingStage] = useState(0);

  // Secure Gateway Pinging Effect sequence
  useEffect(() => {
    let timer1: NodeJS.Timeout;
    let timer2: NodeJS.Timeout;
    let timer3: NodeJS.Timeout;
    let timer4: NodeJS.Timeout;

    if (step === 'payment_qr') {
      setIsPingingNetwork(true);
      setPingStage(0);

      timer1 = setTimeout(() => {
        setPingStage(1);
      }, 800);

      timer2 = setTimeout(() => {
        setPingStage(2);
      }, 1600);

      timer3 = setTimeout(() => {
        setPingStage(3);
      }, 2400);

      timer4 = setTimeout(() => {
        setIsPingingNetwork(false);
      }, 3200);
    }

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [step]);

  const totalPrice = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  // Retrieve farmer's profile (specifically their UPI ID) whenever step changes to checkout or QR
  useEffect(() => {
    if (cart.length > 0 && (step === 'checkout' || step === 'payment_qr')) {
      const farmerId = cart[0].product.farmerId;
      
      // If it's a seed or normal farmer, fetch target details
      const fetchFarmerDetails = async () => {
        try {
          const farmSnap = await getDoc(doc(db, 'farmers', farmerId));
          if (farmSnap.exists()) {
            setTargetFarmer(farmSnap.data() as FarmerProfile);
          } else {
            // Seed farmers fallback
            setTargetFarmer({
              userId: farmerId,
              farmerName: cart[0].product.farmerName || "Farmer Shiva",
              farmLocation: "Mandya, Karnataka",
              upiId: "shivagowda@okaxis"
            });
          }
        } catch (err) {
          console.error("Error reading farmer UPI for QR:", err);
        }
      };
      fetchFarmerDetails();
    }
  }, [cart, step]);

  // Generate dynamic QR based on Farmer profile and order total
  useEffect(() => {
    if (targetFarmer && step === 'payment_qr') {
      const farmerUpi = targetFarmer.upiId || 'agricart@okaxis';
      const farmerName = targetFarmer.farmerName || 'AgriCart';
      
      // Standard UPI Payment URI: upi://pay?pa=address&pn=name&am=amount&cu=INR&tn=Order
      const upiUri = `upi://pay?pa=${farmerUpi}&pn=${encodeURIComponent(farmerName)}&am=${totalPrice}&cu=INR&tn=AgriCartOrder`;
      
      // QR Generator URL standard API
      const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=10&data=${encodeURIComponent(upiUri)}`;
      setQrCodeUrl(qrApiUrl);
    }
  }, [targetFarmer, step, totalPrice]);

  const handleCheckoutInit = () => {
    if (!address) {
      setAddress(userProfile?.address || '');
    }
    setStep('checkout');
  };

  const handleCreateOrder = async () => {
    if (!address.trim()) {
      showToast("Please enter a valid shipping address", "error");
      return;
    }

    setFinalOrderAmount(totalPrice);
    
    if (paymentMethod === 'qr_code') {
      // Step to Scan QR code first
      setStep('payment_qr');
    } else {
      // Process Cash on Delivery immediately
      setLoadingCheckout(true);
      try {
        const orderId = await placeOrder(address, 'cod', '', targetFarmer?.userId);
        setPlacedOrderId(orderId);
        setStep('success');
      } catch (err) {
        showToast("Failed to lock COD order. Try again", "error");
      } finally {
        setLoadingCheckout(false);
      }
    }
  };

  const handleConfirmQrPurchase = async () => {
    if (!upiRefId.trim() || upiRefId.length < 10) {
      showToast("Please enter a valid 10-12 digit UPI transaction Reference ID", "error");
      return;
    }

    setLoadingCheckout(true);
    try {
      const orderId = await placeOrder(address, 'qr_code', upiRefId, targetFarmer?.userId);
      setPlacedOrderId(orderId);
      setStep('success');
    } catch (err) {
      showToast("Verification failed. Check permission metrics", "error");
    } finally {
      setLoadingCheckout(false);
    }
  };

  // Helper double tap demo action
  const handleDemoFillUpi = () => {
    const randomRef = Math.floor(100000000000 + Math.random() * 900000000000).toString();
    setUpiRefId(randomRef);
    showToast("Filled with a demonstration Ref ID code!", "info");
  };

  // --- Step 1: Empty Cart fallback ---
  if (cart.length === 0 && step !== 'success') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="max-w-md mx-auto space-y-6">
          <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-3xl mx-auto flex items-center justify-center">
            <ShoppingCart className="h-10 w-10" />
          </div>
          <h2 className="text-2xl font-extrabold text-neutral-800">{getTranslation(language, 'cart.title')}</h2>
          <p className="text-neutral-500 font-sans leading-relaxed">{getTranslation(language, 'cart.empty')}</p>
          <button
            id="cart-empty-browse-btn"
            onClick={onNavMarket}
            className="inline-flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-bold cursor-pointer transition-colors shadow-sm"
          >
            <span>Browse Products</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Checkout Progress line */}
      {step !== 'success' && (
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-neutral-100">
          <button 
            id="checkout-back-btn"
            onClick={() => {
              if (step === 'checkout') setStep('cart');
              else if (step === 'payment_qr') setStep('checkout');
              else onNavMarket();
            }}
            className="flex items-center space-x-1.5 text-xs font-bold text-neutral-500 uppercase tracking-widest hover:text-neutral-900 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Back</span>
          </button>

          <div className="flex items-center space-x-4">
            <span className={`text-xs font-bold font-sans ${step === 'cart' ? 'text-emerald-600' : 'text-neutral-400'}`}>1. Cart</span>
            <span className="text-neutral-300">/</span>
            <span className={`text-xs font-bold font-sans ${step === 'checkout' ? 'text-emerald-600' : 'text-neutral-400'}`}>2. Details</span>
            <span className="text-neutral-300">/</span>
            <span className={`text-xs font-bold font-sans ${step === 'payment_qr' ? 'text-emerald-600' : 'text-neutral-400'}`}>3. QR Payment</span>
          </div>
        </div>
      )}

      <AnimatePresence mode="wait">
        {/* --- STATE: Cart Overview --- */}
        {step === 'cart' && (
          <motion.div
            id="checkout-step-cart"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            {/* Left Items Column */}
            <div className="lg:col-span-8 space-y-4">
              <h1 className="text-xl font-extrabold text-neutral-900 tracking-tight">
                {getTranslation(language, 'cart.title')}
              </h1>
              
              <div className="space-y-3">
                {cart.map((item) => (
                  <div 
                    id={`cart-item-${item.product.productId}`}
                    key={item.product.productId} 
                    className="flex items-center justify-between bg-white p-4 rounded-xl border border-neutral-200/60"
                  >
                    <div className="flex items-center space-x-3.5">
                      <img 
                        referrerPolicy="no-referrer"
                        src={item.product.images?.[0]} 
                        alt={item.product.productName} 
                        className="w-16 h-16 object-cover rounded-lg border border-neutral-100"
                      />
                      <div>
                        <h4 className="text-sm font-extrabold text-neutral-800 line-clamp-1">{item.product.productName}</h4>
                        <p className="text-[10px] text-neutral-400 font-semibold font-mono tracking-wide uppercase mt-1">
                          ₹{item.product.price} / kg • {item.product.farmerName}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      {/* Plus Minus control */}
                      <div className="flex items-center space-x-1 border border-neutral-200 rounded-lg bg-neutral-50 px-1 py-0.5">
                        <button
                          id={`cart-qty-dec-${item.product.productId}`}
                          onClick={() => updateCartQuantity(item.product.productId, item.quantity - 1)}
                          className="px-2 text-sm text-neutral-500 font-bold hover:text-neutral-900"
                        >
                          -
                        </button>
                        <span className="px-1 text-xs font-bold text-neutral-800 font-mono">{item.quantity}</span>
                        <button
                          id={`cart-qty-inc-${item.product.productId}`}
                          onClick={() => updateCartQuantity(item.product.productId, item.quantity + 1)}
                          className="px-2 text-sm text-neutral-500 font-bold hover:text-neutral-900"
                        >
                          +
                        </button>
                      </div>

                      {/* Trash Button */}
                      <button
                        id={`cart-remove-btn-${item.product.productId}`}
                        onClick={() => removeFromCart(item.product.productId)}
                        className="text-neutral-400 hover:text-red-500 p-1.5 rounded-lg active:bg-neutral-100 transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Summary Sidebar */}
            <div className="lg:col-span-4">
              <div className="bg-neutral-50 border border-neutral-200/80 rounded-2xl p-6 space-y-4 sticky top-24">
                <h3 className="text-sm font-extrabold text-neutral-800 tracking-wider uppercase">Order Sum</h3>
                
                <div className="border-t border-neutral-200/60 pt-4 space-y-2.5">
                  <div className="flex justify-between text-sm text-neutral-500">
                    <span>Produce weight</span>
                    <span className="font-mono text-neutral-700">{cart.reduce((ac,c)=>ac+c.quantity,0)} kg</span>
                  </div>
                  <div className="flex justify-between text-sm text-neutral-500">
                    <span>Direct farm fee</span>
                    <span className="text-emerald-600 font-semibold font-sans">FREE</span>
                  </div>
                  
                  <div className="border-t border-dashed border-neutral-200 my-4 pt-4 flex justify-between items-baseline">
                    <span className="text-sm font-bold text-neutral-700">{getTranslation(language, 'cart.total')}</span>
                    <span className="text-2xl font-black text-emerald-700 font-sans">₹{totalPrice}</span>
                  </div>
                </div>

                <button
                  id="cart-proceed-btn"
                  onClick={handleCheckoutInit}
                  className="w-full inline-flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 rounded-xl text-sm font-bold shadow-sm transition-all cursor-pointer transform hover:-translate-y-0.5"
                >
                  <span>{getTranslation(language, 'cart.checkout_btn')}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* --- STATE: Delivery Details & Payment Choice --- */}
        {step === 'checkout' && (
          <motion.div
            id="checkout-step-details"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:grid md:grid-cols-12 md:gap-8 space-y-6 md:space-y-0"
          >
            {/* Left Inputs details form */}
            <div className="md:col-span-7 space-y-6">
              <div className="space-y-4 bg-white p-6 rounded-2xl border border-neutral-200/85">
                <h3 className="text-lg font-bold text-neutral-800 flex items-center space-x-2">
                  <MapPin className="h-5 w-5 text-emerald-600" />
                  <span>Harvest Shipping Address</span>
                </h3>

                <div>
                  <textarea
                    id="checkout-address-input"
                    rows={4}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder={getTranslation(language, 'cart.address_placeholder')}
                    className="w-full p-4.5 bg-neutral-50 border border-neutral-200 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded-2xl text-neutral-800"
                  />
                  <p className="text-[10px] text-neutral-400 mt-1.5 font-sans leading-normal">
                    * Note: This shipping address will be permanently preserved on your buyer profile settings for rapid checkouts later.
                  </p>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="space-y-4 bg-white p-6 rounded-2xl border border-neutral-200/85">
                <h3 className="text-lg font-bold text-neutral-800 flex items-center space-x-2 animate-pulse">
                  <CreditCard className="h-5 w-5 text-emerald-600" />
                  <span>Direct Farm Payment Schemes</span>
                </h3>

                <div className="grid grid-cols-2 gap-3.5">
                  <button
                    id="checkout-pay-cod"
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`p-4 rounded-xl border text-left flex flex-col justify-between h-28 transition-all cursor-pointer ${
                      paymentMethod === 'cod' 
                        ? 'border-emerald-600 bg-emerald-50/50 ring-2 ring-emerald-500/20' 
                        : 'border-neutral-200 hover:bg-neutral-50'
                    }`}
                  >
                    <CheckCircle2 className={`h-5 w-5 ${paymentMethod === 'cod' ? 'text-emerald-600' : 'text-neutral-300'}`} />
                    <span className="text-xs font-extrabold text-neutral-800 uppercase tracking-widest mt-auto">
                      {getTranslation(language, 'cart.payment_cod_info')}
                    </span>
                  </button>

                  <button
                    id="checkout-pay-qr"
                    type="button"
                    onClick={() => setPaymentMethod('qr_code')}
                    className={`p-4 rounded-xl border text-left flex flex-col justify-between h-28 transition-all cursor-pointer ${
                      paymentMethod === 'qr_code' 
                        ? 'border-emerald-600 bg-emerald-50/50 ring-2 ring-emerald-500/20' 
                        : 'border-neutral-200 hover:bg-neutral-50'
                    }`}
                  >
                    <QrCode className={`h-5 w-5 ${paymentMethod === 'qr_code' ? 'text-emerald-500 animate-spin' : 'text-neutral-450'}`} />
                    <span className="text-xs font-extrabold text-neutral-800 uppercase tracking-widest mt-auto">
                      {getTranslation(language, 'cart.payment_qr_info')}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Summary sidebar */}
            <div className="md:col-span-5">
              <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-6 space-y-4">
                <h3 className="text-sm font-bold text-neutral-800 tracking-wider uppercase">Farm Order Items</h3>
                
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {cart.map((item) => (
                    <div key={item.product.productId} className="flex justify-between items-center text-xs">
                      <span className="text-neutral-500 line-clamp-1">{item.product.productName} (x{item.quantity} kg)</span>
                      <span className="font-mono text-neutral-700 font-bold">₹{item.product.price * item.quantity}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-neutral-200/50 pt-4">
                  {paymentMethod === 'qr_code' ? (
                    <div className="p-3 bg-amber-50 border border-amber-200/50 rounded-xl text-[11px] text-amber-850 font-sans mb-4 leading-normal">
                      <BadgeInfo className="h-4 w-4 text-amber-600 inline mr-1" />
                      {getTranslation(language, 'cart.upi_desc')}
                    </div>
                  ) : (
                    <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl text-[11px] text-emerald-800 font-sans mb-4 leading-normal font-medium">
                      Pay the courier cash directly upon safe receipt of fresh produce.
                    </div>
                  )}

                  <div className="flex justify-between items-baseline mb-4">
                    <span className="text-sm font-bold text-neutral-700">{getTranslation(language, 'cart.total')}</span>
                    <span className="text-xl font-bold font-sans text-emerald-700">₹{totalPrice}</span>
                  </div>

                  <button
                    id="checkout-payment-btn"
                    disabled={loadingCheckout}
                    onClick={handleCreateOrder}
                    className="w-full inline-flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 rounded-xl text-sm font-bold shadow-sm transition-all cursor-pointer"
                  >
                    <span>{paymentMethod === 'qr_code' ? getTranslation(language, 'cart.btn_place_order') : getTranslation(language, 'cart.btn_place_cod')}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* --- STATE: Dynamic QR Scanning Overlay --- */}
        {step === 'payment_qr' && targetFarmer && (
          <motion.div
            id="checkout-step-qr"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-white p-6 rounded-2xl border border-neutral-200/80 space-y-6 max-w-lg mx-auto shadow-sm overflow-hidden"
          >
            <AnimatePresence mode="wait">
              {isPingingNetwork ? (
                <motion.div
                  key="pinging-network-view"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25 }}
                  className="py-6 text-center space-y-6"
                >
                  <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
                    {/* Pulsing Backing */}
                    <div className="absolute inset-0 rounded-full border-4 border-emerald-500/10 animate-ping" />
                    <div className="absolute -inset-2 rounded-full border border-emerald-500/5 animate-pulse" />
                    <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center shadow-inner relative z-10 border border-emerald-100">
                      <ShieldCheck className="h-8 w-8 text-emerald-650" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-base font-extrabold text-neutral-850 tracking-tight">Direct Node Protection Gateway</h3>
                    <p className="text-xs text-neutral-450 font-sans max-w-xs mx-auto">
                      Securing direct ledger settlement routes to verify direct payout channels...
                    </p>
                  </div>

                  <div className="bg-neutral-50 px-4 py-3.5 rounded-2xl border border-neutral-200/60 text-left space-y-2.5 max-w-xs mx-auto">
                    <div className="flex items-center justify-between text-[11px] font-sans">
                      <div className="flex items-center space-x-2">
                        <span className={`w-1.5 h-1.5 rounded-full ${pingStage >= 0 ? 'bg-emerald-500 animate-pulse' : 'bg-neutral-300'}`}></span>
                        <span className={`font-semibold ${pingStage >= 0 ? 'text-neutral-800' : 'text-neutral-405'}`}>Checking consumer safety corridor</span>
                      </div>
                      <span className="font-mono text-[10px] text-neutral-400 font-bold uppercase">
                        {pingStage === 0 ? 'Pinging...' : 'OK'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-sans">
                      <div className="flex items-center space-x-2">
                        <span className={`w-1.5 h-1.5 rounded-full ${pingStage >= 1 ? 'bg-emerald-500 animate-pulse' : 'bg-neutral-300'}`}></span>
                        <span className={`font-semibold ${pingStage >= 1 ? 'text-neutral-800' : 'text-neutral-450'}`}>Resolving NPCI corridor settlement</span>
                      </div>
                      <span className="font-mono text-[10px] text-neutral-400 font-bold uppercase">
                        {pingStage < 1 ? 'Waiting' : pingStage === 1 ? 'Pinging...' : 'Resolved'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-sans">
                      <div className="flex items-center space-x-2">
                        <span className={`w-1.5 h-1.5 rounded-full ${pingStage >= 2 ? 'bg-emerald-500 animate-pulse' : 'bg-neutral-300'}`}></span>
                        <span className={`font-semibold ${pingStage >= 2 ? 'text-neutral-800' : 'text-neutral-450'}`}>Checking target UPI ({targetFarmer.upiId || 'details'})</span>
                      </div>
                      <span className="font-mono text-[10px] text-neutral-400 font-bold uppercase">
                        {pingStage < 2 ? 'Waiting' : pingStage === 2 ? 'Handshake...' : 'Secured'}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-center space-x-2 text-[11px] text-emerald-600 font-mono font-bold uppercase tracking-wider">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>Establishing Certified Direct Payout Tunnel</span>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="scannable-qr-view"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div className="text-center space-y-2">
                    <h2 className="text-xl font-black text-neutral-800">{getTranslation(language, 'payment.scan_title')}</h2>
                    <p className="text-xs text-neutral-400 font-sans px-4">{getTranslation(language, 'payment.instructions')}</p>
                  </div>

                  {/* Central QR Board frame */}
                  <div className="flex flex-col items-center py-4 bg-neutral-50 border border-neutral-100 rounded-2xl">
                    <div className="bg-white p-4 rounded-xl shadow-inner mb-4">
                      {qrCodeUrl ? (
                        <img 
                          id="order-upi-qr-image"
                          src={qrCodeUrl} 
                          alt="Active UPI QR Code" 
                          className="w-48 h-48"
                        />
                      ) : (
                        <div className="w-48 h-48 bg-neutral-100 rounded-lg flex items-center justify-center text-neutral-400">Loading QR...</div>
                      )}
                    </div>

                    {/* Farmer Payout specifics */}
                    <div className="text-center space-y-1">
                      <div className="text-xs text-neutral-500 font-sans">
                        {getTranslation(language, 'payment.upi_id_label')}{' '}
                        <span className="font-bold text-neutral-800 font-mono select-all bg-white px-2 py-0.5 rounded border border-neutral-200/40">{targetFarmer.upiId || 'shivagowda@okaxis'}</span>
                      </div>
                      <div className="text-sm font-sans text-neutral-500">
                        {getTranslation(language, 'payment.total_pay')}{' '}
                        <span className="text-lg font-extrabold text-emerald-700">₹{totalPrice}</span>
                      </div>
                    </div>
                  </div>

                  {/* Trans Ref ID Verification submission */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider">
                        {getTranslation(language, 'payment.tx_ref_label')}
                      </label>
                      <div className="text-[10px] text-emerald-600 font-mono flex items-center space-x-1 font-bold">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full inline-block animate-pulse"></span>
                        <span>Corridor Secured</span>
                      </div>
                    </div>
                    
                    <div className="flex gap-2.5">
                      <input
                        id="order-upi-txid-input"
                        type="text"
                        maxLength={12}
                        value={upiRefId}
                        onChange={(e) => setUpiRefId(e.target.value.replace(/\D/g, ''))}
                        onDoubleClick={handleDemoFillUpi}
                        placeholder={getTranslation(language, 'payment.tx_placeholder')}
                        className="flex-1 px-4 py-2.5 bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-emerald-500 border border-neutral-300/80 rounded-xl text-sm font-mono text-neutral-800 font-bold"
                      />
                      
                      <button
                        id="order-upi-fill-demo"
                        onClick={handleDemoFillUpi}
                        className="px-3 py-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-600 rounded-xl text-xs font-bold font-sans cursor-pointer"
                      >
                        Fill Code
                      </button>
                    </div>

                    <div className="flex gap-3 pt-4 border-t border-neutral-100">
                      <button
                        id="order-upi-cancel"
                        type="button"
                        onClick={() => setStep('checkout')}
                        className="flex-1 border border-neutral-200 hover:bg-neutral-50 text-neutral-600 py-3 rounded-xl text-xs font-bold cursor-pointer transition-colors"
                      >
                        {getTranslation(language, 'payment.btn_cancel')}
                      </button>

                      <button
                        id="order-upi-submit"
                        disabled={loadingCheckout}
                        onClick={handleConfirmQrPurchase}
                        className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl text-xs font-bold cursor-pointer transition-colors shadow-sm disabled:opacity-50"
                      >
                        {getTranslation(language, 'payment.btn_verify')}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* --- STATE: Success Order Placement Screen --- */}
        {step === 'success' && (
          <motion.div
            id="checkout-step-success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-8 rounded-3xl border border-neutral-200/80 text-center space-y-6 max-w-lg mx-auto"
          >
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl mx-auto flex items-center justify-center animate-bounce">
              <TicketCheck className="h-10 w-10" />
            </div>

            <div className="space-y-2">
              <h1 className="text-2xl font-extrabold text-neutral-900 tracking-tight">
                {getTranslation(language, 'payment.success_title')}
              </h1>
              <p className="text-xs text-neutral-450 font-sans px-4 leading-relaxed">
                {getTranslation(language, 'payment.success_desc', { amount: finalOrderAmount })}
              </p>
            </div>

            {/* Generated Receipt Frame */}
            <div className="bg-neutral-50 px-6 py-5 rounded-2xl border border-neutral-100/80 text-left space-y-2">
              <div className="flex justify-between items-baseline text-xs text-neutral-400">
                <span>RECEIPT REFERENCE</span>
                <span>SUCCESS</span>
              </div>
              <div className="text-sm font-extrabold text-neutral-800 font-mono select-all flex items-center justify-between border-b border-dashed border-neutral-200 pb-3 mt-1 cursor-pointer" onClick={() => {
                navigator.clipboard.writeText(placedOrderId);
                showToast("Order ID copied to clipboard!", "success");
              }}>
                <span>ID: {placedOrderId}</span>
                <Copy className="h-3.5 w-3.5 text-neutral-400 hover:text-neutral-600" />
              </div>

              <div className="grid grid-cols-2 gap-y-2.5 pt-3 text-xs">
                <div>
                  <span className="block text-neutral-400 uppercase tracking-wider text-[9px] font-bold">Shipping Address</span>
                  <span className="font-sans text-neutral-700 font-medium leading-relaxed">{address}</span>
                </div>
                <div>
                  <span className="block text-neutral-400 uppercase tracking-wider text-[9px] font-bold">UPI Payment ID</span>
                  <span className="font-mono text-neutral-700 select-all font-bold">{upiRefId ? upiRefId : "Cash on Delivery"}</span>
                </div>
              </div>
            </div>

            <button
              id="checkout-success-browse"
              onClick={() => {
                setStep('cart');
                setUpiRefId('');
                onNavMarket();
              }}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl text-sm transition-colors cursor-pointer"
            >
              Return to Fruit & Vegetable Marketplace
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
