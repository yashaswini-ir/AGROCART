import React, { useState } from 'react';
import { useApp } from './AppContext';
import { getTranslation } from '../translations';
import { User, Mail, Lock, UserPlus, Sparkles, AlertCircle, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { UserRole } from '../types';

export const AuthForm: React.FC = () => {
  const { 
    registerUser, 
    loginUser, 
    loginWithGoogle, 
    resetPassword, 
    language, 
    loading 
  } = useApp();

  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<UserRole>('customer');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || (mode !== 'forgot' && !password)) return;
    
    setSubmitting(true);
    try {
      if (mode === 'login') {
        await loginUser(email, password);
      } else if (mode === 'register') {
        await registerUser(email, name || email.split('@')[0], role, password);
      } else if (mode === 'forgot') {
        await resetPassword(email);
        setMode('login');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-md w-full mx-auto px-4 sm:px-6 py-8">
      <div className="bg-white border border-neutral-200/90 shadow-lg rounded-3xl p-6 sm:p-8 space-y-6">
        
        {/* Brand visual header */}
        <div className="text-center space-y-2">
          <div className="inline-flex p-3 bg-emerald-50 rounded-2xl text-emerald-600 mb-2">
            <User className="h-6 w-6" />
          </div>
          <h2 className="text-2xl font-black text-neutral-900 tracking-tight">
            {mode === 'login' && getTranslation(language, 'auth.sign_in_title')}
            {mode === 'register' && getTranslation(language, 'auth.sign_up_title')}
            {mode === 'forgot' && getTranslation(language, 'auth.reset_title')}
          </h2>
          <p className="text-xs text-neutral-450 font-sans">
            Connect directly to farm inventories with instant secure UPI checkouts.
          </p>
        </div>

        {/* Auth form inputs */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {mode === 'register' && (
            <>
              {/* Full Name */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider">{getTranslation(language, 'auth.name')}</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-400">
                    <User className="h-4 w-4" />
                  </span>
                  <input
                    id="auth-input-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Shiva Gowda"
                    className="w-full pl-9 pr-4 py-2.5 bg-neutral-50 border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded-xl text-sm text-neutral-800"
                  />
                </div>
              </div>

              {/* Role elector radio buttons */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-neutral-500 uppercase tracking-wide block">{getTranslation(language, 'auth.role')}</label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    id="auth-role-customer"
                    type="button"
                    onClick={() => setRole('customer')}
                    className={`p-3.5 rounded-xl border text-left flex flex-col justify-between cursor-pointer transition-all ${
                      role === 'customer' 
                        ? 'border-emerald-600 bg-emerald-50/40 ring-2 ring-emerald-500/10' 
                        : 'border-neutral-200 hover:bg-neutral-50'
                    }`}
                  >
                    <span className="block text-xs font-black text-neutral-800 tracking-tight">Customer</span>
                    <span className="block text-[9px] text-neutral-400 mt-1">Buy fresh products</span>
                  </button>

                  <button
                    id="auth-role-farmer"
                    type="button"
                    onClick={() => setRole('farmer')}
                    className={`p-3.5 rounded-xl border text-left flex flex-col justify-between cursor-pointer transition-all ${
                      role === 'farmer' 
                        ? 'border-emerald-600 bg-emerald-50/40 ring-2 ring-emerald-500/10' 
                        : 'border-neutral-200 hover:bg-neutral-50'
                    }`}
                  >
                    <span className="block text-xs font-black text-neutral-800 tracking-tight">Farmer</span>
                    <span className="block text-[9px] text-neutral-400 mt-1">Sell your harvest</span>
                  </button>
                </div>
              </div>
            </>
          )}

          {/* Email input */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider">{getTranslation(language, 'auth.email')}</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-400">
                <Mail className="h-4 w-4" />
              </span>
              <input
                id="auth-input-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your.email@domain.com"
                className="w-full pl-9 pr-4 py-2.5 bg-neutral-50 border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded-xl text-sm text-neutral-800"
              />
            </div>
          </div>

          {/* Password Input (Only when not in Forgot password state) */}
          {mode !== 'forgot' && (
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider">{getTranslation(language, 'auth.password')}</label>
                {mode === 'login' && (
                  <button
                    id="auth-forgot-trigger"
                    type="button"
                    onClick={() => setMode('forgot')}
                    className="text-[10px] text-emerald-600 font-bold hover:underline cursor-pointer"
                  >
                    {getTranslation(language, 'auth.forgot_password')}
                  </button>
                )}
              </div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-400">
                  <Lock className="h-4 w-4" />
                </span>
                <input
                  id="auth-input-pwd"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-4 py-2.5 bg-neutral-50 border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded-xl text-sm text-neutral-800"
                />
              </div>
            </div>
          )}

          <button
            id="auth-action-btn"
            type="submit"
            disabled={submitting}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-2xl text-xs uppercase tracking-widest transition-all shadow-sm hover:shadow active:scale-98 cursor-pointer flex items-center justify-center space-x-1.5"
          >
            {submitting ? (
              <span className="animate-pulse">Loading...</span>
            ) : (
              <>
                <span>
                  {mode === 'login' && getTranslation(language, 'auth.btn_login')}
                  {mode === 'register' && getTranslation(language, 'auth.btn_register')}
                  {mode === 'forgot' && getTranslation(language, 'auth.reset_cta')}
                </span>
              </>
            )}
          </button>
        </form>

        {/* Mode switches block toggling */}
        <div className="text-center pt-2">
          {mode === 'login' && (
            <button
              id="auth-reg-toggle"
              onClick={() => setMode('register')}
              className="text-xs font-bold text-neutral-500 hover:text-neutral-900 cursor-pointer"
            >
              {getTranslation(language, 'auth.switch_register')}
            </button>
          )}

          {mode === 'register' && (
            <button
              id="auth-login-toggle"
              onClick={() => setMode('login')}
              className="text-xs font-bold text-neutral-500 hover:text-neutral-900 cursor-pointer"
            >
              {getTranslation(language, 'auth.switch_login')}
            </button>
          )}

          {mode === 'forgot' && (
            <button
              id="auth-back-login-toggle"
              onClick={() => setMode('login')}
              className="text-xs font-bold text-neutral-600 hover:text-neutral-900 font-serif cursor-pointer underline"
            >
              Back to Sign In
            </button>
          )}
        </div>

        {/* Divider and Google auth integrations */}
        <div className="relative flex items-center justify-center py-2">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-neutral-150"></div>
          </div>
          <span className="relative px-3 bg-white text-[10px] uppercase font-extrabold tracking-widest text-neutral-400">or</span>
        </div>

        <button
          id="auth-google-btn"
          onClick={loginWithGoogle}
          className="w-full py-3 px-4 border border-neutral-200 hover:bg-neutral-50 active:bg-neutral-150 rounded-2xl text-xs font-bold text-neutral-700 transition-all flex items-center justify-center space-x-2 cursor-pointer shadow-sm"
        >
          {/* Flat Google logo asset vector code */}
          <svg className="h-4 w-4" viewBox="0 0 24 24">
            <path
              fill="#EA4335"
              d="M12 5.04c1.67 0 3.19.58 4.38 1.69l3.27-3.27C17.65 1.57 15.01 1 12 1 7.24 1 3.23 3.73 1.34 7.72l3.86 3C6.1 7.73 8.81 5.04 12 5.04z"
            />
            <path
              fill="#4285F4"
              d="M23.49 12.27c0-.81-.07-1.59-.2-2.34H12v4.44h6.49c-.29 1.48-1.12 2.73-2.38 3.57l3.7 2.87c2.16-1.99 3.68-4.92 3.68-8.54z"
            />
            <path
              fill="#FBBC05"
              d="M5.2 14.28c-.23-.69-.36-1.42-.36-2.18s.13-1.49.36-2.18L1.34 6.92C.48 8.63 0 10.51 0 12.5s.48 3.87 1.34 5.58l3.86-3z"
            />
            <path
              fill="#34A853"
              d="M12 23c3.24 0 5.97-1.07 7.96-2.91l-3.7-2.87c-1.03.69-2.35 1.1-4.26 1.1-3.19 0-5.9-2.69-6.86-5.68l-3.86 3C3.23 20.27 7.24 23 12 23z"
            />
          </svg>
          <span>{getTranslation(language, 'auth.google_btn')}</span>
        </button>

        {/* Security instructions disclaimer */}
        {mode === 'register' && (
          <div className="p-3 bg-amber-50 border border-amber-200/50 rounded-xl flex items-start space-x-2 text-[10px] text-amber-900 font-sans leading-normal">
            <Info className="h-4 w-4 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <strong>Console Activation Required:</strong> To enable email credentials logins in other deployment projects, you must activate the "Email/Password" provider inside your Firebase Console under Auths &gt; Sign-In Methods. Google popup sign in is pre-configured and active!
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
