import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Order, SavedAddress } from '../types';
import { ShieldCheck, CreditCard, Sparkles, CheckCircle2, ChevronRight, FileDown, ExternalLink, Copy, Check } from 'lucide-react';

export const CheckoutPage: React.FC = () => {
  const { 
    cart, 
    userProfile, 
    placeOrder, 
    couponDiscount, 
    setScreen 
  } = useApp();

  const [shippingForm, setShippingForm] = useState({
    name: userProfile?.name || '',
    email: userProfile?.email || '',
    street: '',
    city: '',
    state: '',
    postalCode: '',
    phone: ''
  });

  const [paymentOption, setPaymentOption] = useState<Order['paymentMethod']>('UPI');
  
  // Payment detailed fields
  const [upiId, setUpiId] = useState('');
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText('luxuryperfumes@okaxis');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Scent invoice calculations
  const subTotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const discountAmount = Math.ceil(subTotal * couponDiscount);
  const shippingCost = subTotal > 150 ? 0 : 15;
  const grandTotal = subTotal - discountAmount + shippingCost;

  // Checkout states
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  // Autofill address if user has saved addresses
  useEffect(() => {
    if (userProfile && userProfile.savedAddresses?.length > 0) {
      const defaultAddr = userProfile.savedAddresses.find((a) => a.isDefault) || userProfile.savedAddresses[0];
      setShippingForm({
        name: userProfile.name,
        email: userProfile.email,
        street: defaultAddr.street,
        city: defaultAddr.city,
        state: defaultAddr.state,
        postalCode: defaultAddr.postalCode,
        phone: defaultAddr.phone
      });
    }
  }, [userProfile]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setShippingForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setSubmitting(true);
    try {
      const placed = await placeOrder(
        {
          name: shippingForm.name,
          street: shippingForm.street,
          city: shippingForm.city,
          state: shippingForm.state,
          postalCode: shippingForm.postalCode,
          phone: shippingForm.phone
        },
        paymentOption
      );
      setConfirmedOrder(placed);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleInvoiceDownload = () => {
    if (!confirmedOrder) return;
    
    // Simple custom alert simulating receipt printing
    const invoiceContent = `
========================================
           LUXURY PERFUMES
          OFFICIAL INVOICE
========================================
Order ID: ${confirmedOrder.id}
Date: ${new Date(confirmedOrder.createdAt).toLocaleDateString()}
Client Name: ${confirmedOrder.shippingAddress.name}
Phone: ${confirmedOrder.shippingAddress.phone}
Address: ${confirmedOrder.shippingAddress.street}, ${confirmedOrder.shippingAddress.city}, ${confirmedOrder.shippingAddress.state} - ${confirmedOrder.shippingAddress.postalCode}
Payment Method: ${confirmedOrder.paymentMethod}
----------------------------------------
Items Purchased:
${confirmedOrder.items.map((i) => `- ${i.name} (${i.volume}) x${i.quantity} @ $${i.price}`).join('\n')}
----------------------------------------
Total Paid: $${confirmedOrder.totalAmount}
========================================
Thank you for collecting with Luxury Perfumes.
    `;
    
    // Create actual temporary download blob to generate real invoice mock file!
    const blob = new Blob([invoiceContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Invoice_${confirmedOrder.id}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // If order is successfully generated, show receipt screen
  if (confirmedOrder) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 font-sans text-center space-y-8 animate-fade" id="receipt-confirmation">
        <div className="inline-flex p-4 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500">
          <CheckCircle2 className="w-16 h-16 animate-bounce" />
        </div>
        
        <div className="space-y-2">
          <span className="text-[10px] uppercase font-mono tracking-widest text-amber-500 font-bold bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
            Scent Collection Locked
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-zinc-150 mt-4">
            Thank you for your order!
          </h1>
          <p className="text-zinc-500 text-xs max-w-md mx-auto">
            Your exclusive olfactory decanters are being prepared in our climate chambers. A confirmation receipt has been dispatched.
          </p>
        </div>

        {/* Paper Receipt Mockup */}
        <div className="max-w-md mx-auto bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-850 p-6 sm:p-8 rounded-2xl shadow-md text-left space-y-4">
          <div className="flex justify-between items-center border-b border-zinc-200 dark:border-zinc-900 pb-3">
            <div>
              <p className="text-[10px] text-zinc-400 font-mono">Invoice Reference:</p>
              <p className="text-sm font-extrabold font-mono text-zinc-800 dark:text-amber-100">{confirmedOrder.id}</p>
            </div>
            <span className="px-2.5 py-1 text-[9px] bg-amber-500/20 text-amber-600 dark:text-amber-400 font-bold tracking-wider rounded-md uppercase font-mono">
              Fulfillment: Pending
            </span>
          </div>

          <div className="space-y-2.5 text-xs text-zinc-600 dark:text-zinc-300">
            <p><strong>Deliver To:</strong> {confirmedOrder.shippingAddress.name}</p>
            <p><strong>Shipping Address:</strong> {confirmedOrder.shippingAddress.street}, {confirmedOrder.shippingAddress.city}, {confirmedOrder.shippingAddress.state} - {confirmedOrder.shippingAddress.postalCode}</p>
            <p><strong>Payment Strategy:</strong> {confirmedOrder.paymentMethod}</p>
          </div>

          <div className="border-t border-dashed border-zinc-200 dark:border-zinc-900 pt-3.5 space-y-2">
            <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">Bottles Surcharged</p>
            {confirmedOrder.items.map((item, id) => (
              <div key={id} className="flex justify-between text-xs text-zinc-700 dark:text-zinc-250">
                <span>{item.name} ({item.volume}) x{item.quantity}</span>
                <span className="font-semibold">${item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-zinc-200 dark:border-zinc-900 pt-3.5 flex justify-between items-baseline">
            <span className="text-xs font-bold text-zinc-850 dark:text-zinc-200">Amount Charged:</span>
            <span className="text-xl font-serif font-extrabold text-amber-500">${confirmedOrder.totalAmount}</span>
          </div>
        </div>

        {/* Confirmed actions list */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <button
            onClick={handleInvoiceDownload}
            className="px-6 py-3.5 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500/30 text-zinc-750 dark:text-zinc-200 text-xs tracking-wider uppercase font-bold rounded-full transition-all flex items-center space-x-2"
          >
            <FileDown className="w-4 h-4 text-amber-500" />
            <span>Download PDF Invoice</span>
          </button>

          <button
            onClick={() => {
              setScreen('profile');
            }}
            className="px-6 py-3.5 bg-zinc-950 dark:bg-amber-500 hover:bg-amber-600 text-white dark:text-zinc-950 text-xs tracking-wider uppercase font-bold rounded-full transition-all shadow-lg flex items-center space-x-2"
          >
            <span>Track Delivery Progress</span>
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans text-left" id="checkout-view">
      <h1 className="font-serif text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 mb-8">
        Secure Decanter Checkout
      </h1>

      <form onSubmit={handleCheckoutSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Column: Delivery coordinates form, credit card layout */}
        <div className="col-span-1 lg:col-span-8 space-y-8">
          
          {/* Shipping addresses Block */}
          <div className="bg-white dark:bg-zinc-950 p-6 sm:p-8 rounded-2xl border border-zinc-200/50 dark:border-zinc-850 shadow-sm space-y-6">
            <h3 className="font-serif text-xl font-bold text-zinc-900 dark:text-zinc-150 border-b border-zinc-100 dark:border-zinc-900 pb-3">
              1. Delivery Coordinates
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
              <div className="space-y-1.5 col-span-2">
                <label className="text-[10px] uppercase font-mono tracking-wider font-semibold text-zinc-400">Addressee Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={shippingForm.name}
                  onChange={handleInputChange}
                  className="w-full p-3 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-xl focus:outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-mono tracking-wider font-semibold text-zinc-400">Recipient Email</label>
                <input
                  type="email"
                  name="email"
                  value={shippingForm.email}
                  onChange={handleInputChange}
                  className="w-full p-3 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-xl focus:outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-mono tracking-wider font-semibold text-zinc-400">Telephone Line</label>
                <input
                  type="tel"
                  name="phone"
                  value={shippingForm.phone}
                  onChange={handleInputChange}
                  className="w-full p-3 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-xl focus:outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div className="space-y-1.5 col-span-2">
                <label className="text-[10px] uppercase font-mono tracking-wider font-semibold text-zinc-400">Street & Apartment Details</label>
                <input
                  type="text"
                  name="street"
                  placeholder="e.g. 518 Park Avenue, Suite 12B"
                  value={shippingForm.street}
                  onChange={handleInputChange}
                  className="w-full p-3 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-xl focus:outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-mono tracking-wider font-semibold text-zinc-400">City</label>
                <input
                  type="text"
                  name="city"
                  value={shippingForm.city}
                  onChange={handleInputChange}
                  className="w-full p-3 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-xl focus:outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-mono tracking-wider font-semibold text-zinc-400">State / Region</label>
                <input
                  type="text"
                  name="state"
                  value={shippingForm.state}
                  onChange={handleInputChange}
                  className="w-full p-3 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-xl focus:outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div className="space-y-1.5 col-span-2 sm:col-span-1">
                <label className="text-[10px] uppercase font-mono tracking-wider font-semibold text-zinc-400">ZIP / Postal Code</label>
                <input
                  type="text"
                  name="postalCode"
                  value={shippingForm.postalCode}
                  onChange={handleInputChange}
                  className="w-full p-3 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-xl focus:outline-none focus:border-amber-500"
                  required
                />
              </div>
            </div>
          </div>

          {/* Secure Payment Options */}
          <div className="bg-white dark:bg-zinc-950 p-6 sm:p-8 rounded-2xl border border-zinc-200/50 dark:border-zinc-850 shadow-sm space-y-6">
            <h3 className="font-serif text-xl font-bold text-zinc-900 dark:text-zinc-150 border-b border-zinc-100 dark:border-zinc-900 pb-3">
              2. Surcharge Method
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { id: 'UPI', icon: Sparkles, label: 'UPI Payment / Transfer' },
                { id: 'Cash on Delivery', icon: ShieldCheck, label: 'Cash on Delivery' }
              ].map((opt) => {
                const Icon = opt.icon;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPaymentOption(opt.id as any)}
                    className={`p-5 border-2 rounded-xl flex flex-col items-center justify-center space-y-2 text-center transition-all ${paymentOption === opt.id ? 'border-amber-500 bg-amber-500/5 text-amber-500 scale-102 font-bold' : 'border-zinc-105 dark:border-zinc-850 text-zinc-500 dark:text-zinc-400 hover:border-zinc-300'}`}
                  >
                    <Icon className="w-5 h-5 text-amber-500" />
                    <span className="text-xs uppercase tracking-wider font-mono font-medium">{opt.label}</span>
                  </button>
                );
              })}
            </div>

            {/* UPI Payment */}
            {paymentOption === 'UPI' && (
              <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-100 dark:border-zinc-900 space-y-4 text-xs animate-fade">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between p-3.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-850 rounded-xl">
                    <span className="font-mono text-xs font-bold text-zinc-800 dark:text-amber-100 select-all">
                      luxuryperfumes@okaxis
                    </span>
                    <button
                      type="button"
                      onClick={copyToClipboard}
                      className="p-1 px-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500 hover:text-amber-500 rounded-lg transition-all flex items-center space-x-1.5"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                          <span className="text-[10px] text-emerald-500 font-mono font-bold">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-amber-500" />
                          <span className="text-[10px] font-mono">Copy UPI</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <input
                    type="text"
                    placeholder="Enter Your UPI ID or Phone Number"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="w-full p-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-850 text-zinc-800 dark:text-zinc-200 rounded-xl focus:outline-none focus:border-amber-500"
                    required
                  />
                </div>
                <p className="text-[9px] text-zinc-400 font-mono">Our boutique team will verify your transaction upon order placement to begin packing.</p>
              </div>
            )}

            {/* Cash on Delivery */}
            {paymentOption === 'Cash on Delivery' && (
              <div className="p-5 rounded-2xl bg-amber-500/5 border border-amber-500/25 space-y-1.5 text-xs animate-fade">
                <p className="font-bold text-amber-600 dark:text-amber-400">Cash on Delivery Confirmation</p>
                <p className="text-zinc-500 leading-normal text-[11px]">Pay the courier using cash, UPI, or local card readers upon direct physical delivery. Standard security callbacks will be executed to verify coordinates before dispatch.</p>
              </div>
            )}
          </div>

        </div>

        {/* Right Column: Dynamic Invoice Summary */}
        <div className="col-span-1 lg:col-span-4 space-y-6">
          <div className="p-6 bg-zinc-50 dark:bg-zinc-950 text-left border border-zinc-200/50 dark:border-zinc-850 rounded-2xl space-y-5 shadow-sm">
            <h4 className="font-serif font-bold text-base text-zinc-900 dark:text-zinc-100 border-b border-zinc-150 dark:border-zinc-900 pb-3 flex items-center justify-between">
              <span>Checkout Summary</span>
              <span className="font-mono text-xs text-zinc-400">({cart.length} scents)</span>
            </h4>

            {/* List of checkout items */}
            <div className="max-h-52 overflow-y-auto divide-y divide-zinc-100 dark:divide-zinc-900 pr-1 space-y-3">
              {cart.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs py-2 text-zinc-700 dark:text-zinc-300">
                  <div className="space-y-0.5 max-w-[70%]">
                    <p className="font-bold truncate">{item.product.name}</p>
                    <p className="text-[10px] text-zinc-400 font-mono">{item.selectedVolume} x{item.quantity}</p>
                  </div>
                  <span className="font-semibold font-mono">${item.product.price * item.quantity}</span>
                </div>
              ))}
            </div>

            {/* Totals section */}
            <div className="border-t border-zinc-150 dark:border-zinc-900/80 pt-4 space-y-2.5 text-xs text-zinc-650 dark:text-zinc-400">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span className="font-semibold font-mono">${subTotal}</span>
              </div>
              {couponDiscount > 0 && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                  <span>Coupon Offset:</span>
                  <span className="font-semibold font-mono">-${discountAmount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Vetted Scent Courier:</span>
                {shippingCost === 0 ? (
                  <span className="font-semibold text-amber-500 uppercase font-mono text-[10px]">FREE SHIPPING</span>
                ) : (
                  <span className="font-semibold font-mono">${shippingCost}</span>
                )}
              </div>
              <div className="border-t border-zinc-150 dark:border-zinc-900/80 pt-4 flex justify-between items-baseline">
                <span className="font-serif font-bold text-sm tracking-wide text-zinc-800 dark:text-zinc-200 animate-pulse">Total Invoice:</span>
                <span className="font-serif font-bold text-2xl text-amber-600 dark:text-amber-400 font-mono">
                  ${grandTotal}
                </span>
              </div>
            </div>

            {/* Place Order submit CTA button */}
            <button
              type="submit"
              disabled={submitting || cart.length === 0}
              className="w-full py-4 bg-gradient-to-r from-yellow-600 via-amber-500 to-yellow-600 hover:from-amber-600 hover:to-amber-500 text-zinc-950 text-xs tracking-[0.2em] font-bold uppercase rounded-full flex items-center justify-center space-x-1.5 shadow-xl shadow-amber-500/10 hover:shadow-amber-500/20 transition-all duration-300"
            >
              <span>{submitting ? 'locking custom order...' : 'Lock Scent Order Now'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center justify-center space-x-2 text-zinc-400">
            <ShieldCheck className="w-4.5 h-4.5 text-amber-500 font-bold" />
            <span className="text-[9px] tracking-wider uppercase font-mono">Secure Stripe & Surcharges Core</span>
          </div>
        </div>

      </form>
    </div>
  );
};
