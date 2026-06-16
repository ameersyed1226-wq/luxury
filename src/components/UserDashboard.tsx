import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Product, SavedAddress, Order } from '../types';
import { 
  User, 
  ShoppingBag, 
  MapPin, 
  Heart, 
  Settings2, 
  Plus, 
  Trash2, 
  CheckCircle2, 
  Compass, 
  ExternalLink, 
  Clock, 
  Truck, 
  Package, 
  FileDown, 
  RefreshCw,
  X
} from 'lucide-react';

export const UserDashboard: React.FC = () => {
  const { 
    userProfile, 
    firebaseUser, 
    activeProfileTab, 
    setActiveProfileTab,
    products, 
    wishlist, 
    toggleWishlist, 
    addToCart,
    orders, 
    reorder,
    addSavedAddress, 
    deleteSavedAddress,
    logout,
    setScreen
  } = useApp();

  // Address creation states
  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const [addressForm, setAddressForm] = useState({
    name: '',
    street: '',
    city: '',
    state: '',
    postalCode: '',
    phone: '',
    isDefault: false
  });

  // Profiler edit
  const [profileNameInput, setProfileNameInput] = useState(userProfile?.name || '');
  const [editSuccess, setEditSuccess] = useState('');

  if (!firebaseUser) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-6 font-sans">
        <div className="p-4 bg-zinc-50 dark:bg-zinc-900 rounded-full inline-block text-zinc-400 border border-zinc-200 dark:border-zinc-800">
          <User className="w-12 h-12 text-amber-500" />
        </div>
        <div className="space-y-1.5">
          <h2 className="font-serif text-2xl font-bold text-zinc-900 dark:text-zinc-100">Unlock your scent wardrobe</h2>
          <p className="text-zinc-500 text-xs max-w-sm mx-auto">Authenticate through Google to access custom order tracking, permanent wishlists, and personalized saved addresses.</p>
        </div>
        <button
          onClick={() => setScreen('home')}
          className="px-6 py-3 bg-zinc-950 dark:bg-amber-500 hover:bg-amber-600 text-white dark:text-zinc-950 text-xs tracking-widest uppercase font-bold rounded-full transition-all"
        >
          Sign In on Navbar
        </button>
      </div>
    );
  }

  const handleAddressSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addSavedAddress(addressForm);
      setAddressForm({
        name: '',
        street: '',
        city: '',
        state: '',
        postalCode: '',
        phone: '',
        isDefault: false
      });
      setAddressModalOpen(false);
    } catch (err) {
      console.error(err);
    }
  };

  const handleInvoiceDownload = (order: Order) => {
    const content = `
========================================
           LUXURY PERFUMES
          OFFICIAL INVOICE
========================================
Invoice Reference: ${order.id}
Fulfillment Status: ${order.status.toUpperCase()}
Date: ${new Date(order.createdAt).toLocaleDateString()}
Client: ${order.shippingAddress.name}
Phone: ${order.shippingAddress.phone}
Coordinates: ${order.shippingAddress.street}, ${order.shippingAddress.city}, ${order.shippingAddress.state} - ${order.shippingAddress.postalCode}
Payment Option: ${order.paymentMethod}
Payment Status: ${order.paymentStatus}
----------------------------------------
Items list:
${order.items.map((i) => `- ${i.name} (${i.volume}) x${i.quantity} @ $${i.price}`).join('\n')}
----------------------------------------
Subtotal Charged: $${order.totalAmount}
Thank you for selecting with Luxury Perfumes.
========================================
    `;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ScentInvoice_${order.id}.txt`;
    link.click();
  };

  const getStatusBadgeClass = (status: Order['status']) => {
    switch (status) {
      case 'Pending':
        return 'bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-550';
      case 'Processing':
        return 'bg-blue-500/10 border border-blue-500/20 text-blue-500';
      case 'Shipped':
        return 'bg-amber-500/10 border border-amber-500/20 text-amber-500';
      case 'Delivered':
        return 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-500';
      case 'Cancelled':
        return 'bg-red-500/10 border border-red-500/20 text-red-500';
    }
  };

  // Get active wishlist products array
  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-sans text-left" id="user-dashboard-view">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Sidebar navigation rails */}
        <div className="col-span-1 lg:col-span-3 space-y-6">
          <div className="p-6 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-850 rounded-2xl space-y-4">
            <div className="flex items-center space-x-3.5">
              <div className="w-12 h-12 rounded-full border border-amber-500/40 overflow-hidden">
                {firebaseUser.photoURL ? (
                  <img src={firebaseUser.photoURL} alt="Avatar" className="w-full h-full object-cover" referrerpolicy="no-referrer" />
                ) : (
                  <div className="w-full h-full bg-zinc-900 flex items-center justify-center">
                    <User className="w-6 h-6 text-amber-500" />
                  </div>
                )}
              </div>
              <div>
                <h3 className="font-serif font-bold text-sm text-zinc-90 w truncate">{userProfile?.name || firebaseUser.displayName}</h3>
                <p className="text-[10px] text-zinc-400 truncate">{firebaseUser.email}</p>
              </div>
            </div>

            {/* Rails */}
            <div className="space-y-1 pt-4 border-t border-zinc-150 dark:border-zinc-900">
              {[
                { id: 'dashboard', label: 'Account Overview', icon: User },
                { id: 'history', label: 'Order History', icon: ShoppingBag, count: orders.length },
                { id: 'wishlist', label: 'Scent Wishlist', icon: Heart, count: wishlist.length },
                { id: 'addresses', label: 'Delivery Saved Addresses', icon: MapPin, count: userProfile?.savedAddresses?.length || 0 }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveProfileTab(tab.id as any)}
                    className={`w-full px-4 py-2.5 rounded-xl text-left text-xs font-semibold flex items-center justify-between tracking-wide transition-colors ${activeProfileTab === tab.id ? 'bg-amber-500/10 text-amber-500' : 'text-zinc-650 dark:text-zinc-350 hover:bg-zinc-100 dark:hover:bg-zinc-900/60'}`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <Icon className="w-4 h-4 text-amber-500" />
                      <span>{tab.label}</span>
                    </div>
                    {tab.count !== undefined && tab.count > 0 && (
                      <span className="font-mono text-[9px] bg-zinc-200/50 dark:bg-zinc-900 px-2 py-0.5 rounded-full">
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="border-t border-zinc-150 dark:border-zinc-900 pt-4">
              <button 
                onClick={logout}
                className="w-full px-4 py-2 text-xs font-bold text-red-500 hover:bg-red-500/5 rounded-xl text-left"
              >
                Sign Out Account
              </button>
            </div>
          </div>
        </div>

        {/* Right Active tab stage */}
        <div className="col-span-1 lg:col-span-9">
          
          {/* TAB 1: Account Overview */}
          {activeProfileTab === 'dashboard' && (
            <div className="space-y-8 animate-fade">
              <div className="space-y-1">
                <h2 className="font-serif text-2xl font-bold text-zinc-900 dark:text-zinc-100">Welcome, {userProfile?.name || 'Fragrance Collector'}</h2>
                <p className="text-xs text-zinc-400">Configure personal coordinates, track shipments, and catalog your favorites.</p>
              </div>

              {/* Stat Bento Blocks */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-850 text-left">
                  <p className="text-[10px] text-zinc-400 font-mono uppercase font-bold tracking-wider">Historical Orders</p>
                  <p className="text-3xl font-serif font-extrabold text-amber-500 mt-1">{orders.length}</p>
                </div>
                <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-850 text-left">
                  <p className="text-[10px] text-zinc-400 font-mono uppercase font-bold tracking-wider">Wishlisted perfumes</p>
                  <p className="text-3xl font-serif font-extrabold text-amber-500 mt-1">{wishlist.length}</p>
                </div>
                <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-850 text-left">
                  <p className="text-[10px] text-zinc-400 font-mono uppercase font-bold tracking-wider">Collector Level</p>
                  <p className="text-sm font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400 mt-2 flex items-center space-x-1">
                    <span>Gold Collector</span>
                  </p>
                </div>
              </div>

              {/* Personal Details Profile Form */}
              <div className="p-6 bg-white dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-850 rounded-2xl space-y-4">
                <h3 className="font-serif font-bold text-base text-zinc-900 dark:text-zinc-200 border-b border-zinc-150 dark:border-zinc-900 pb-2">
                  Update Account Profile Name
                </h3>
                <div className="flex items-center space-x-3 max-w-md">
                  <input
                    type="text"
                    value={profileNameInput}
                    onChange={(e) => setProfileNameInput(e.target.value)}
                    className="flex-1 text-xs p-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-850 dark:text-zinc-200 focus:outline-none focus:border-amber-500 rounded-xl"
                  />
                  <button 
                    onClick={() => {
                      setEditSuccess('Username locked locally for direct demo rendering.');
                    }}
                    className="px-4 py-2.5 bg-zinc-950 dark:bg-amber-500 hover:bg-amber-600 text-white dark:text-zinc-950 text-xs uppercase font-bold rounded-xl"
                  >
                    Save
                  </button>
                </div>
                {editSuccess && <p className="text-[10px] text-emerald-500">{editSuccess}</p>}
                <p className="text-[10px] text-zinc-400">Your Google Account email: <strong>{firebaseUser.email}</strong> matches our server registries.</p>
              </div>
            </div>
          )}

          {/* TAB 2: Order History & Tracking */}
          {activeProfileTab === 'history' && (
            <div className="space-y-6 animate-fade">
              <div className="space-y-1">
                <h2 className="font-serif text-2xl font-bold text-zinc-900 dark:text-zinc-100">Your Purchase History</h2>
                <p className="text-xs text-zinc-400">View payment records and follow real-time shipment tracks.</p>
              </div>

              {orders.length === 0 ? (
                <div className="p-12 text-center bg-zinc-50 dark:bg-zinc-950 border border-dashed border-zinc-200 dark:border-zinc-850 rounded-2xl space-y-4">
                  <p className="text-sm text-zinc-400">You haven't locked any purchases yet.</p>
                  <button 
                    onClick={() => setScreen('collection')}
                    className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-zinc-950 text-xs font-semibold rounded-full uppercase tracking-wider"
                  >
                    Catalog Explorer
                  </button>
                </div>
              ) : (
                <div className="space-y-8">
                  {orders.map((order) => {
                    // Let's calculate stepper index
                    const stepIdx = 
                      (order.status === 'Pending' && 1) || 
                      (order.status === 'Processing' && 2) || 
                      (order.status === 'Shipped' && 3) || 
                      (order.status === 'Delivered' && 4) || 0;

                    return (
                      <div 
                        key={order.id} 
                        className="bg-white dark:bg-zinc-950 p-6 rounded-2xl border border-zinc-200/50 dark:border-zinc-850 shadow-sm space-y-5"
                      >
                        
                        {/* Order Header */}
                        <div className="flex flex-wrap items-center justify-between border-b border-zinc-150 dark:border-zinc-900 pb-3 gap-3">
                          <div>
                            <span className="text-[10px] text-zinc-400 font-mono uppercase block">Scent Order Reference</span>
                            <span className="text-sm font-extrabold font-mono text-zinc-850 dark:text-amber-100">
                              {order.id}
                            </span>
                          </div>
                          <div>
                            <span className="text-[10px] text-zinc-400 font-mono uppercase block">Date Locked</span>
                            <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 font-mono">
                              {new Date(order.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                          <div>
                            <span className="text-[10px] text-zinc-400 font-mono uppercase block">Grand Total</span>
                            <span className="text-sm font-extrabold text-amber-500 font-mono">
                              ${order.totalAmount}
                            </span>
                          </div>
                          <span className={`px-2.5 py-1 text-[9px] uppercase font-bold rounded font-mono ${getStatusBadgeClass(order.status)}`}>
                            {order.status}
                          </span>
                        </div>

                        {/* List of items inside order */}
                        <div className="divide-y divide-zinc-100 dark:divide-zinc-900 pb-2">
                          {order.items.map((item, idx) => (
                            <div key={idx} className="flex justify-between items-center text-xs py-2.5">
                              <div className="flex items-center space-x-3">
                                <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
                                <span className="font-semibold text-zinc-800 dark:text-zinc-200">{item.name}</span>
                                <span className="text-[10px] text-zinc-400 bg-zinc-100 dark:bg-zinc-900 px-1.5 py-0.5 rounded font-mono uppercase">{item.volume}</span>
                                <span className="text-[10px] text-zinc-500 font-mono">x{item.quantity}</span>
                              </div>
                              <span className="font-semibold font-mono">${item.price * item.quantity}</span>
                            </div>
                          ))}
                        </div>

                        {/* Order Stepper tracking progress bar */}
                        {order.status !== 'Cancelled' && (
                          <div className="bg-zinc-50 dark:bg-zinc-900/40 p-4.5 rounded-xl border border-zinc-100 dark:border-zinc-900 space-y-4">
                            <p className="text-[10px] uppercase font-mono tracking-widest text-zinc-400 font-bold">Delivery Stepper Log</p>
                            
                            <div className="flex items-center justify-between relative">
                              <div className="absolute h-1 bg-zinc-200 dark:bg-zinc-800 left-4 right-4 top-4 z-0" />
                              <div 
                                className="absolute h-1 bg-amber-500 left-4 top-4 z-0 transition-all duration-1000" 
                                style={{ width: `${((stepIdx - 1) / 3) * 100}%` }}
                              />

                              {/* Step 1 */}
                              <div className="flex flex-col items-center z-10 relative">
                                <div className={`w-8.5 h-8.5 rounded-full flex items-center justify-center border-2 transition-colors ${stepIdx >= 1 ? 'bg-amber-500 border-amber-500 text-zinc-950' : 'bg-white dark:bg-zinc-950 border-zinc-300 text-zinc-400'}`}>
                                  <Clock className="w-4 h-4" />
                                </div>
                                <span className="text-[9px] font-mono mt-1.5 font-semibold text-zinc-500 dark:text-zinc-400">PENDING</span>
                              </div>

                              {/* Step 2 */}
                              <div className="flex flex-col items-center z-10 relative">
                                <div className={`w-8.5 h-8.5 rounded-full flex items-center justify-center border-2 transition-colors ${stepIdx >= 2 ? 'bg-amber-500 border-amber-500 text-zinc-950' : 'bg-white dark:bg-zinc-950 border-zinc-300 text-zinc-400'}`}>
                                  <Package className="w-4 h-4" />
                                </div>
                                <span className="text-[9px] font-mono mt-1.5 font-semibold text-zinc-500 dark:text-zinc-400">PROCESSING</span>
                              </div>

                              {/* Step 3 */}
                              <div className="flex flex-col items-center z-10 relative">
                                <div className={`w-8.5 h-8.5 rounded-full flex items-center justify-center border-2 transition-colors ${stepIdx >= 3 ? 'bg-amber-500 border-amber-500 text-zinc-950' : 'bg-white dark:bg-zinc-950 border-zinc-300 text-zinc-400'}`}>
                                  <Truck className="w-4 h-4" />
                                </div>
                                <span className="text-[9px] font-mono mt-1.5 font-semibold text-zinc-500 dark:text-zinc-400">SHIPPED</span>
                              </div>

                              {/* Step 4 */}
                              <div className="flex flex-col items-center z-10 relative">
                                <div className={`w-8.5 h-8.5 rounded-full flex items-center justify-center border-2 transition-colors ${stepIdx >= 4 ? 'bg-amber-500 border-amber-500 text-zinc-950' : 'bg-white dark:bg-zinc-950 border-zinc-300 text-zinc-400'}`}>
                                  <CheckCircle2 className="w-4 h-4" />
                                </div>
                                <span className="text-[9px] font-mono mt-1.5 font-semibold text-zinc-505 dark:text-zinc-400">DELIVERED</span>
                              </div>
                            </div>
                            
                            {order.trackingNumber && (
                              <p className="text-[10px] text-amber-600 dark:text-amber-400 font-mono mt-2 flex items-center justify-between">
                                <span>Courier Code: <strong>{order.trackingNumber}</strong></span>
                                <span className="animate-pulse flex items-center space-x-1">🌟 Delivery Dispatched</span>
                              </p>
                            )}
                          </div>
                        )}

                        {/* Order Operations */}
                        <div className="flex items-center space-x-3.5 pt-3">
                          <button
                            onClick={() => handleInvoiceDownload(order)}
                            className="px-4.5 py-2.5 bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-900 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-350 text-[10px] tracking-wider uppercase font-bold rounded-full transition-all flex items-center space-x-1.5"
                          >
                            <FileDown className="w-3.5 h-3.5 text-amber-500" />
                            <span>Invoice Download</span>
                          </button>

                          <button
                            onClick={() => reorder(order)}
                            className="px-4.5 py-2.5 bg-zinc-950 dark:bg-zinc-800 hover:bg-zinc-900 hover:border-amber-500/20 text-white text-[10px] tracking-wider uppercase font-bold rounded-full transition-all flex items-center space-x-1.5 border border-transparent"
                          >
                            <RefreshCw className="w-3.5 h-3.5 text-amber-500" />
                            <span>Reorder Scent</span>
                          </button>
                        </div>

                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: Wishlist */}
          {activeProfileTab === 'wishlist' && (
            <div className="space-y-6 animate-fade">
              <div className="space-y-1">
                <h2 className="font-serif text-2xl font-bold text-zinc-900 dark:text-zinc-100">Scent Wardrobe Wishlist</h2>
                <p className="text-xs text-zinc-400">Discover or instantly repossess saved custom sensory profiles.</p>
              </div>

              {wishlistedProducts.length === 0 ? (
                <div className="p-12 text-center bg-zinc-50 dark:bg-zinc-950 border border-dashed border-zinc-200 dark:border-zinc-850 rounded-2xl space-y-4">
                  <p className="text-sm text-zinc-400 font-sans">No fragrances currently cataloged.</p>
                  <button 
                    onClick={() => setScreen('collection')}
                    className="px-5 py-2.5 bg-amber-505 bg-amber-500 hover:bg-amber-600 text-zinc-950 text-xs font-semibold rounded-full uppercase tracking-wider"
                  >
                    Browse Decanters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {wishlistedProducts.map((prod) => (
                    <div 
                      key={prod.id} 
                      className="p-4 bg-zinc-50 dark:bg-zinc-955 rounded-2xl border border-zinc-150 dark:border-zinc-900 flex space-x-4 text-left items-center"
                    >
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-white shrink-0">
                        <img src={prod.image} alt={prod.name} className="w-full h-full object-cover" referrerpolicy="no-referrer" />
                      </div>
                      <div className="flex-1 space-y-0.5 truncate">
                        <h4 className="font-serif font-bold text-sm text-zinc-900 dark:text-zinc-100">{prod.name}</h4>
                        <p className="text-[10px] text-zinc-400 font-mono uppercase">{prod.category} Profile</p>
                        <p className="text-xs font-serif text-amber-500 font-bold">${prod.price}</p>
                      </div>
                      <div className="flex flex-col space-y-2">
                        <button 
                          onClick={() => addToCart(prod, 1, prod.volume)}
                          className="p-2 bg-zinc-950 dark:bg-amber-500 text-white dark:text-zinc-950 rounded-full hover:scale-105 transition"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                        </button>
                        <button 
                          onClick={() => toggleWishlist(prod.id)}
                          className="p-2 bg-red-500/10 text-red-500 rounded-full hover:bg-red-500 hover:text-white transition"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: Delivery Addresses */}
          {activeProfileTab === 'addresses' && (
            <div className="space-y-6 animate-fade">
              <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-900 pb-3">
                <div className="space-y-1">
                  <h2 className="font-serif text-2xl font-bold text-zinc-900 dark:text-zinc-100">Delivery Notebook</h2>
                  <p className="text-xs text-zinc-400 font-sans">Saved shipping coordinates for instantaneous secure checkout drafts.</p>
                </div>
                <button
                  onClick={() => setAddressModalOpen(true)}
                  className="px-4.5 py-2.5 bg-zinc-950 dark:bg-amber-500 hover:bg-amber-600 text-white dark:text-zinc-950 rounded-full flex items-center space-x-1.5 text-xs font-semibold shadow-md shadow-amber-500/10"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Coordinates</span>
                </button>
              </div>

              {/* Addresses Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {(!userProfile?.savedAddresses || userProfile.savedAddresses.length === 0) ? (
                  <div className="col-span-2 p-12 text-center bg-zinc-50 dark:bg-zinc-950 border border-dashed border-zinc-200 dark:border-zinc-85c rounded-2xl">
                    <p className="text-xs text-zinc-400 font-sans">No saved addresses inside registry. Press "Add Coordinates" to begin.</p>
                  </div>
                ) : (
                  userProfile.savedAddresses.map((addr) => (
                    <div 
                      key={addr.id} 
                      className={`p-5 rounded-2xl border-2 text-left relative space-y-2.5 ${addr.isDefault ? 'border-amber-500 bg-amber-500/5' : 'border-zinc-200 dark:border-zinc-900/80 bg-white dark:bg-zinc-950'}`}
                    >
                      <div className="flex justify-between items-center pr-8">
                        <span className="font-bold text-xs uppercase font-mono text-amber-500">{addr.isDefault ? 'Authorised Default' : 'Postal Draft'}</span>
                        <button
                          onClick={() => deleteSavedAddress(addr.id)}
                          className="p-1 text-red-500 hover:bg-red-500/10 rounded-full transition absolute top-4 right-4"
                          title="Delete Address"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="space-y-1 text-xs text-zinc-700 dark:text-zinc-300">
                        <p className="font-serif font-extrabold text-sm text-zinc-900 dark:text-white capitalize">{addr.name}</p>
                        <p>{addr.street}</p>
                        <p>{addr.city}, {addr.state} - {addr.postalCode}</p>
                        <p className="font-mono mt-1 text-[10px] text-zinc-400">Tel: {addr.phone}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Pop Up Overlay Modal: Add Address Form */}
      {addressModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-950 p-6 sm:p-8 rounded-2xl border border-zinc-200 dark:border-zinc-850 w-full max-w-lg shadow-2xl relative text-left space-y-6">
            <button 
              onClick={() => setAddressModalOpen(false)}
              className="absolute top-5 right-5 text-zinc-400 hover:text-zinc-650"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif text-xl font-bold text-zinc-900 dark:text-zinc-150 border-b border-zinc-100 dark:border-zinc-900 pb-2">Add Scent Delivery Address</h3>
            
            <form onSubmit={handleAddressSubmit} className="grid grid-cols-2 gap-4 text-xs font-sans">
              <div className="space-y-1 col-span-2">
                <label className="text-[9px] uppercase font-mono tracking-wider text-zinc-400">Addressee Full Name</label>
                <input
                  type="text"
                  value={addressForm.name}
                  onChange={(e) => setAddressForm({ ...addressForm, name: e.target.value })}
                  className="w-full p-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-xl focus:outline-none"
                  required
                />
              </div>

              <div className="space-y-1 col-span-2">
                <label className="text-[9px] uppercase font-mono tracking-wider text-zinc-400">Street / Apartment Details</label>
                <input
                  type="text"
                  value={addressForm.street}
                  onChange={(e) => setAddressForm({ ...addressForm, street: e.target.value })}
                  className="w-full p-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-xl focus:outline-none"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] uppercase font-mono tracking-wider text-zinc-400">City</label>
                <input
                  type="text"
                  value={addressForm.city}
                  onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                  className="w-full p-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-xl focus:outline-none"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] uppercase font-mono tracking-wider text-zinc-400">State / Region</label>
                <input
                  type="text"
                  value={addressForm.state}
                  onChange={(e) => setAddressForm({ ...addressForm, state: e.target.value })}
                  className="w-full p-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-xl focus:outline-none"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] uppercase font-mono tracking-wider text-zinc-400">ZIP / Postal Code</label>
                <input
                  type="text"
                  value={addressForm.postalCode}
                  onChange={(e) => setAddressForm({ ...addressForm, postalCode: e.target.value })}
                  className="w-full p-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-xl focus:outline-none"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] uppercase font-mono tracking-wider text-zinc-400">Representative Phone</label>
                <input
                  type="tel"
                  value={addressForm.phone}
                  onChange={(e) => setAddressForm({ ...addressForm, phone: e.target.value })}
                  className="w-full p-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-xl focus:outline-none"
                  required
                />
              </div>

              <div className="col-span-2 py-1.5 flex items-center space-x-2.5">
                <input
                  type="checkbox"
                  id="make-default"
                  checked={addressForm.isDefault}
                  onChange={(e) => setAddressForm({ ...addressForm, isDefault: e.target.checked })}
                  className="w-4 h-4 accent-amber-500 rounded border-zinc-300 dark:border-zinc-800 focus:ring-0"
                />
                <label htmlFor="make-default" className="text-zinc-500 font-medium">Verify as Authorized Default Coordinates</label>
              </div>

              <button
                type="submit"
                className="w-full col-span-2 h-11 bg-zinc-950 dark:bg-amber-500 hover:bg-amber-600 text-white dark:text-zinc-950 text-xs font-bold uppercase tracking-wider rounded-xl mt-3 shadow"
              >
                Catalog and Save Coordinates
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
