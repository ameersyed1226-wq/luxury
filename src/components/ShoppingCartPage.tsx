import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Trash2, ShoppingBag, ArrowRight, ShieldCheck, Tag, X, RefreshCw } from 'lucide-react';

export const ShoppingCartPage: React.FC = () => {
  const { 
    cart, 
    adjustCartQuantity, 
    removeFromCart, 
    couponCode, 
    applyCoupon, 
    couponDiscount, 
    setScreen 
  } = useApp();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');

  const subTotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const discountAmount = Math.ceil(subTotal * couponDiscount);
  const shippingCost = subTotal > 150 ? 0 : 15;
  const grandTotal = subTotal - discountAmount + shippingCost;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    setCouponSuccess('');
    
    if (couponInput.trim() === '') return;
    
    const success = applyCoupon(couponInput);
    if (success) {
      setCouponSuccess(`Coupon "${couponInput.trim().toUpperCase()}" applied successfully!`);
      setCouponInput('');
    } else {
      setCouponError('Invalid coupon code. Try "LUXURY20", "WELCOME10", or "ROYAL50"!');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center font-sans space-y-6">
        <div className="inline-flex p-4 rounded-full bg-zinc-50 dark:bg-zinc-90a border border-zinc-200 dark:border-zinc-800 text-zinc-400">
          <ShoppingBag className="w-12 h-12" />
        </div>
        <div className="space-y-1.5">
          <h2 className="font-serif text-2xl font-bold text-zinc-800 dark:text-zinc-200">Your shopping bag is empty</h2>
          <p className="text-zinc-500 text-xs">Exquisite fragrances and exclusive extraits are awaiting your discovery.</p>
        </div>
        <button
          onClick={() => setScreen('collection')}
          className="px-6 py-3 bg-zinc-950 dark:bg-amber-500 hover:bg-amber-600 text-white dark:text-zinc-950 text-xs tracking-widest uppercase font-bold rounded-full transition-all shadow-md shadow-amber-500/5 hover:shadow-amber-500/15"
        >
          Explore Perfumes list
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-sans text-left" id="shopping-cart-view">
      <h1 className="font-serif text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 mb-8">
        Your Scent Selection ({cart.length})
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Column: Cart items table */}
        <div className="col-span-1 lg:col-span-8 space-y-6">
          <div className="bg-white dark:bg-zinc-950 rounded-2xl border border-zinc-200/50 dark:border-zinc-850 overflow-hidden shadow-sm">
            
            {/* Headers row (desktop only) */}
            <div className="hidden sm:grid grid-cols-12 p-5 bg-zinc-50/50 dark:bg-zinc-900/30 border-b border-zinc-150 dark:border-zinc-900 font-mono text-[10px] text-zinc-450 uppercase font-bold tracking-wider">
              <div className="col-span-6">Perfume Product</div>
              <div className="col-span-2 text-center">Volume</div>
              <div className="col-span-2 text-center">Quantity</div>
              <div className="col-span-2 text-right">Subtotal</div>
            </div>

            {/* Items Stream */}
            <div className="divide-y divide-zinc-150 dark:divide-zinc-900">
              {cart.map((item, idx) => (
                <div 
                  key={`${item.product.id}-${item.selectedVolume}`} 
                  className="p-5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center"
                >
                  
                  {/* Photo & description */}
                  <div className="col-span-1 sm:col-span-6 flex items-center space-x-4">
                    <div 
                      onClick={() => { setScreen('details'); }}
                      className="w-18 h-18 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-850 flex-shrink-0 cursor-pointer"
                    >
                      <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" referrerpolicy="no-referrer" />
                    </div>
                    <div className="text-left space-y-0.5">
                      <p className="text-[9px] uppercase tracking-wider font-mono text-zinc-400">{item.product.brand}</p>
                      <h3 
                        onClick={() => { setScreen('details'); }}
                        className="font-serif text-sm sm:text-base font-bold text-zinc-905 dark:text-zinc-100 hover:text-amber-500 transition-colors cursor-pointer"
                      >
                        {item.product.name}
                      </h3>
                      <button 
                        onClick={() => removeFromCart(item.product.id, item.selectedVolume)}
                        className="text-[10px] text-red-500 hover:text-red-600 font-semibold flex items-center space-x-1 pt-1 opacity-80 hover:opacity-100"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove scent</span>
                      </button>
                    </div>
                  </div>

                  {/* Volume block */}
                  <div className="col-span-1 sm:col-span-2 text-left sm:text-center">
                    <span className="sm:hidden text-xs text-zinc-450 mr-2 font-mono uppercase">Volume:</span>
                    <span className="px-2 py-1 bg-zinc-100 dark:bg-zinc-900 text-zinc-650 dark:text-zinc-300 text-[10px] font-semibold uppercase font-mono rounded-md">
                      {item.selectedVolume}
                    </span>
                  </div>

                  {/* Quantities editor */}
                  <div className="col-span-1 sm:col-span-2 flex items-center justify-start sm:justify-center">
                    <span className="sm:hidden text-xs text-zinc-455 mr-2 font-mono uppercase">Qty:</span>
                    <div className="flex items-center border border-zinc-200 dark:border-zinc-800 rounded-full h-9 px-1.5 bg-zinc-50/50 dark:bg-zinc-901">
                      <button 
                        onClick={() => adjustCartQuantity(item.product.id, item.selectedVolume, -1)}
                        className="w-6 h-full flex items-center justify-center font-mono hover:text-amber-500"
                      >
                        -
                      </button>
                      <span className="w-8 text-center font-mono text-xs font-semibold">
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => adjustCartQuantity(item.product.id, item.selectedVolume, 1)}
                        className="w-6 h-full flex items-center justify-center font-mono hover:text-amber-500"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Summed Prices */}
                  <div className="col-span-1 sm:col-span-2 text-left sm:text-right font-serif font-bold text-sm sm:text-base text-zinc-900 dark:text-zinc-100">
                    <span className="sm:hidden text-xs text-zinc-450 mr-2 font-mono uppercase font-normal">Subtotal:</span>
                    ${item.product.price * item.quantity}
                  </div>

                </div>
              ))}
            </div>

          </div>

          {/* Continue shopping buttons */}
          <button 
            onClick={() => setScreen('collection')}
            className="text-xs font-semibold text-amber-500 uppercase tracking-widest hover:underline flex items-center space-x-1.5"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Right Column: Checkout forms & Invoice calculation */}
        <div className="col-span-1 lg:col-span-4 space-y-6">
          
          {/* Coupon Entry */}
          <div className="p-6 bg-zinc-50 dark:bg-zinc-900/40 rounded-2xl border border-zinc-200/50 dark:border-zinc-850 text-left">
            <h4 className="font-serif font-bold text-sm tracking-wide text-zinc-850 dark:text-zinc-200 mb-3 flex items-center space-x-1.5">
              <Tag className="w-4.5 h-4.5 text-amber-500" />
              <span>Scent Promotional Coupon</span>
            </h4>
            
            {couponCode ? (
              <div className="flex items-center justify-between p-3.5 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-600 dark:text-amber-400 font-semibold text-xs">
                <div>
                  <p>Coupon "{couponCode}" Applied!</p>
                  <p className="text-[10px] font-mono font-normal mt-0.5">({Math.round(couponDiscount * 100)}% Discount activated)</p>
                </div>
                {/* Clear coupon state */}
                <button 
                  onClick={() => applyCoupon('')}
                  className="p-1 rounded-full hover:bg-amber-500/20"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="space-y-3">
                <p className="text-[10px] text-zinc-400">Unlock luxury offsets by applying promotional codes (Example: WELCOME10, LUXURY20).</p>
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    placeholder="Promocode (LUXURY20)"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    className="flex-1 text-xs p-2.5 uppercase font-mono bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-850 dark:text-zinc-200 focus:outline-none focus:border-amber-500 rounded-xl"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 bg-zinc-950 dark:bg-zinc-800 hover:bg-zinc-900 hover:border-amber-500/30 text-white text-xs tracking-wider uppercase font-bold rounded-xl border border-zinc-700/50"
                  >
                    Apply
                  </button>
                </div>
                {couponError && <p className="text-[10px] text-red-500">{couponError}</p>}
                {couponSuccess && <p className="text-[10px] text-emerald-500">{couponSuccess}</p>}
              </form>
            )}
          </div>

          {/* Pricing Totals Card */}
          <div className="p-6 bg-zinc-50 dark:bg-zinc-950 text-left border border-zinc-200/50 dark:border-zinc-850 rounded-2xl space-y-4">
            <h4 className="font-serif font-bold text-base text-zinc-900 dark:text-zinc-100 border-b border-zinc-150 dark:border-zinc-900 pb-3">
              Order Pricing Summary
            </h4>

            <div className="space-y-2.5 font-sans text-xs">
              <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                <span>Subtotal of bottle(s):</span>
                <span className="font-mono font-semibold">${subTotal}</span>
              </div>
              
              {couponDiscount > 0 && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                  <span>Scent discount ({Math.round(couponDiscount * 100)}%):</span>
                  <span className="font-mono font-semibold">-${discountAmount}</span>
                </div>
              )}

              <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                <span>Vetted shipping & handling:</span>
                {shippingCost === 0 ? (
                  <span className="font-mono font-semibold text-amber-500 uppercase">FREE SHIPPING</span>
                ) : (
                  <span className="font-mono font-semibold">${shippingCost}</span>
                )}
              </div>

              {shippingCost > 0 && (
                <p className="text-[9px] text-zinc-400 leading-normal">
                  💡 Fill up for <strong>${150 - subTotal}</strong> more to unlock <strong>FREE Premium Shipping</strong>!
                </p>
              )}
            </div>

            <div className="border-t border-zinc-150 dark:border-zinc-900/80 pt-4 flex justify-between items-baseline">
              <span className="font-serif font-bold text-sm tracking-wide text-zinc-850 dark:text-zinc-200">Grand Total:</span>
              <span className="font-serif font-bold text-2xl sm:text-3xl text-amber-600 dark:text-amber-400">
                ${grandTotal}
              </span>
            </div>

            <button
              onClick={() => setScreen('checkout')}
              className="w-full py-4 bg-gradient-to-r from-yellow-600 via-amber-500 to-yellow-600 hover:from-amber-600 hover:to-amber-500 text-zinc-950 text-xs tracking-[0.2em] font-bold uppercase rounded-full flex items-center justify-center space-x-2 shadow-xl shadow-amber-500/10 hover:shadow-amber-500/20 transition-all duration-300"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Secure lock Guarantee */}
          <div className="flex items-center justify-center space-x-2 text-zinc-400">
            <ShieldCheck className="w-4.5 h-4.5 text-amber-500" />
            <span className="text-[10px] tracking-wider uppercase font-mono">100% Secure Checkout Guaranteed</span>
          </div>

        </div>
      </div>
    </div>
  );
};
