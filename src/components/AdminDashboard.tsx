import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Product, Order } from '../types';
import { 
  TrendingUp, 
  Package, 
  ShoppingBag, 
  Users, 
  Plus, 
  Trash2, 
  Check, 
  Truck, 
  CheckCircle2, 
  X, 
  Edit3,
  Search,
  RefreshCw,
  Sparkles
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { 
    products, 
    allOrdersForAdmin, 
    addProduct, 
    modifyProduct, 
    removeProduct, 
    updateOrderStatus 
  } = useApp();

  const [activeAdminTab, setActiveAdminTab] = useState<'analytics' | 'products' | 'orders' | 'customers'>('analytics');

  // Search filter
  const [adminSearch, setAdminSearch] = useState('');

  // Scent Creator Form
  const [newProductForm, setNewProductForm] = useState({
    name: '',
    brand: 'Luxury Perfumes Elite',
    price: 180,
    category: 'Oud' as Product['category'],
    image: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=800&q=80',
    description: '',
    ingredients: 'Cambodian Oud, Saffron, Damask Rose, Vanilla',
    stock: 15,
    volume: '100ml',
    isBestseller: false,
    isFeatured: true,
    topNotes: 'Saffron, Pepper',
    heartNotes: 'Turkish Rose, Patchouli',
    baseNotes: 'Resinous Amber, Sandalwood'
  });

  const [creationSuccess, setCreationSuccess] = useState('');

  // Stock editor inline memory
  const [editingStockProduct, setEditingStockProduct] = useState<string | null>(null);
  const [stockInput, setStockInput] = useState<number>(0);

  // Tracking code inline memory
  const [editingTrackingOrder, setEditingTrackingOrder] = useState<string | null>(null);
  const [trackingInput, setTrackingInput] = useState<string>('');

  // Sales totals
  const totalRevenue = allOrdersForAdmin
    .filter((o) => o.status !== 'Cancelled')
    .reduce((r, o) => r + o.totalAmount, 0);

  const pendingOrders = allOrdersForAdmin.filter((o) => o.status === 'Pending' || o.status === 'Processing').length;
  const lowStockBottles = products.filter((p) => p.stock <= 5).length;

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreationSuccess('');
    try {
      await addProduct({
        name: newProductForm.name,
        brand: newProductForm.brand,
        price: Number(newProductForm.price),
        rating: 4.8,
        category: newProductForm.category,
        image: newProductForm.image,
        images: [newProductForm.image],
        description: newProductForm.description || 'Artisanal perfume composition hand-crafted with rare essential absolute extract oils.',
        ingredients: newProductForm.ingredients.split(',').map((i) => i.trim()),
        stock: Number(newProductForm.stock),
        volume: newProductForm.volume,
        isBestseller: newProductForm.isBestseller,
        isFeatured: newProductForm.isFeatured,
        notes: {
          top: newProductForm.topNotes,
          heart: newProductForm.heartNotes,
          base: newProductForm.baseNotes
        }
      });
      setCreationSuccess(`Succes! Fragrance "${newProductForm.name}" registered to databases.`);
      setNewProductForm({
        name: '',
        brand: 'Luxury Perfumes Elite',
        price: 180,
        category: 'Oud',
        image: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=800&q=80',
        description: '',
        ingredients: 'Cambodian Oud, Saffron, Damask Rose, Vanilla',
        stock: 15,
        volume: '100ml',
        isBestseller: false,
        isFeatured: true,
        topNotes: 'Saffron, Pepper',
        heartNotes: 'Turkish Rose, Patchouli',
        baseNotes: 'Resinous Amber, Sandalwood'
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateStock = async (prodId: string) => {
    try {
      await modifyProduct(prodId, { stock: Number(stockInput) });
      setEditingStockProduct(null);
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateTracking = async (orderId: string) => {
    try {
      await updateOrderStatus(orderId, 'Shipped', trackingInput);
      setEditingTrackingOrder(null);
      setTrackingInput('');
    } catch (e) {
      console.error(e);
    }
  };

  // Mock static data for charts
  const MOCK_ANALYTICS = [
    { month: 'Jan', sales: 1240 },
    { month: 'Feb', sales: 1980 },
    { month: 'Mar', sales: 2450 },
    { month: 'Apr', sales: 3120 },
    { month: 'May', sales: 4890 },
    { month: 'Jun', sales: totalRevenue > 0 ? totalRevenue : 5120 }
  ];

  const maxVal = Math.max(...MOCK_ANALYTICS.map((a) => a.sales));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-sans text-left space-y-10" id="admin-dashboard-view">
      
      {/* Title block */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-zinc-150 dark:border-zinc-900 pb-5 gap-4">
        <div>
          <span className="text-[10px] tracking-[0.25em] uppercase font-mono text-pink-500 font-bold bg-pink-500/10 px-3 py-1 rounded-full border border-pink-500/10">
            Control Center Active
          </span>
          <h1 className="font-serif text-3xl font-extrabold tracking-tight text-zinc-905 dark:text-zinc-100 mt-3">
            Luxury Administrative Dashboard
          </h1>
        </div>

        {/* Console Nav Rails */}
        <div className="flex bg-zinc-100 dark:bg-zinc-900 p-1 rounded-xl self-start sm:self-center">
          {[
            { id: 'analytics', label: 'Sales Stat' },
            { id: 'products', label: 'Catalog' },
            { id: 'orders', label: 'Fulfillment' },
            { id: 'customers', label: 'Clients' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveAdminTab(item.id as any)}
              className={`px-4.5 py-2.5 text-xs font-semibold rounded-lg transition-all ${activeAdminTab === item.id ? 'bg-zinc-950 dark:bg-amber-500 text-white dark:text-zinc-950 font-bold shadow' : 'text-zinc-500 hover:text-zinc-700'}`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* ADMIN TAB 1: Revenue Charts & Statistics */}
      {activeAdminTab === 'analytics' && (
        <div className="space-y-8 animate-fade">
          
          {/* Stat Cards Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Card 1 */}
            <div className="p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-85c text-left flex items-start justify-between">
              <div className="space-y-2">
                <span className="text-[10px] text-zinc-450 uppercase font-mono font-bold">Consolidated Revenue</span>
                <p className="text-3xl font-serif font-extrabold text-amber-500">${totalRevenue > 0 ? totalRevenue : 15720}</p>
                <div className="text-[9px] text-emerald-500 font-mono tracking-wide">+18.5% FROM PREVIOUS MONTH</div>
              </div>
              <div className="p-2.5 bg-amber-500/10 rounded-xl text-amber-500">
                <TrendingUp className="w-5 h-5" />
              </div>
            </div>

            {/* Card 2 */}
            <div className="p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-85c text-left flex items-start justify-between">
              <div className="space-y-2">
                <span className="text-[10px] text-zinc-455 uppercase font-mono font-bold font-semibold">Active Catalog</span>
                <p className="text-3xl font-serif font-extrabold text-zinc-850 dark:text-zinc-200">{products.length}</p>
                <div className="text-[9px] text-amber-500 font-mono tracking-wide">{lowStockBottles} BOTTLES RUNNING LOW</div>
              </div>
              <div className="p-2.5 bg-amber-500/10 rounded-xl text-amber-500">
                <Package className="w-5 h-5" />
              </div>
            </div>

            {/* Card 3 */}
            <div className="p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-85c text-left flex items-start justify-between">
              <div className="space-y-2">
                <span className="text-[10px] text-zinc-455 uppercase font-mono font-bold font-semibold">Total Orders</span>
                <p className="text-3xl font-serif font-extrabold text-zinc-850 dark:text-zinc-200">{allOrdersForAdmin.length > 0 ? allOrdersForAdmin.length : 14}</p>
                <div className="text-[9px] text-zinc-400 font-mono tracking-wide">{pendingOrders} ORDERS NEED DISPATCHING</div>
              </div>
              <div className="p-2.5 bg-amber-500/10 rounded-xl text-amber-500">
                <ShoppingBag className="w-5 h-5" />
              </div>
            </div>

            {/* Card 4 */}
            <div className="p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-85c text-left flex items-start justify-between">
              <div className="space-y-2">
                <span className="text-[10px] text-zinc-455 uppercase font-mono font-bold font-semibold">Collector Reach</span>
                <p className="text-3xl font-serif font-extrabold text-zinc-850 dark:text-zinc-200">1,480</p>
                <div className="text-[9px] text-emerald-500 font-mono tracking-wide">ACTIVE SCENT ENTHUSIASTS</div>
              </div>
              <div className="p-2.5 bg-amber-500/10 rounded-xl text-amber-500">
                <Users className="w-5 h-5" />
              </div>
            </div>

          </div>

          {/* Luxury SVG Revenue Chart */}
          <div className="p-6 sm:p-8 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-85c rounded-2xl text-left space-y-6">
            <div className="flex justify-between items-center pb-2">
              <div>
                <h3 className="font-serif text-lg font-bold text-zinc-900 dark:text-zinc-150">Monthly Sales Surcharges ($)</h3>
                <p className="text-zinc-400 text-[10px]">Comparative analytical sales projections for the last 6 months.</p>
              </div>
              <button className="px-4 py-2 bg-zinc-900 border border-zinc-800 text-[10px] uppercase font-mono text-amber-400 rounded-lg flex items-center space-x-1">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>Export Reports</span>
              </button>
            </div>

            {/* Custom Responsive SVG Chart Bars */}
            <div className="h-64 flex items-end justify-between gap-4 pt-6 border-b border-zinc-250 dark:border-zinc-900">
              {MOCK_ANALYTICS.map((item, idx) => {
                const heightPercentage = Math.round((item.sales / maxVal) * 100);
                return (
                  <div key={idx} className="flex-1 flex flex-col items-center group cursor-pointer space-y-2">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-zinc-850 text-white font-mono text-[9px] px-1.5 py-0.5 rounded -mt-6">
                      ${item.sales}
                    </span>
                    <div className="w-full bg-zinc-100 dark:bg-zinc-900 h-44 rounded-t-lg relative overflow-hidden flex items-end">
                      <div 
                        className="w-full rounded-t-lg bg-gradient-to-t from-yellow-600 to-amber-500 transition-all duration-1000 origin-bottom" 
                        style={{ height: `${heightPercentage}%` }}
                      >
                        <div className="absolute top-0 bottom-0 left-0 right-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </div>
                    <span className="font-mono text-[10px] uppercase font-bold text-zinc-450 tracking-wider">
                      {item.month}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      )}

      {/* ADMIN TAB 2: Catalog Management & Stock adjustments */}
      {activeAdminTab === 'products' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start animate-fade">
          
          {/* Scent Creator Form (Left 5 cols) */}
          <div className="col-span-1 lg:col-span-5 p-6 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-85c rounded-2xl space-y-5">
            <h3 className="font-serif text-xl font-bold text-zinc-90 w dark:text-zinc-150 border-b border-zinc-155 dark:border-zinc-900 pb-2 flex items-center space-x-1.5">
              <Plus className="w-5 h-5 text-amber-500" />
              <span>Decanter Builder Form</span>
            </h3>

            <form onSubmit={handleCreateProduct} className="space-y-4 text-xs font-sans">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5 col-span-2">
                  <label className="text-[9px] uppercase font-mono text-zinc-400">Perfume Name</label>
                  <input
                    type="text"
                    value={newProductForm.name}
                    onChange={(e) => setNewProductForm({ ...newProductForm, name: e.target.value })}
                    placeholder="e.g. Amber Royale"
                    className="w-full p-2.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-850 dark:text-zinc-200 rounded-xl"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] uppercase font-mono text-zinc-400">Sensory Category</label>
                  <select
                    value={newProductForm.category}
                    onChange={(e) => setNewProductForm({ ...newProductForm, category: e.target.value as any })}
                    className="w-full p-2.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-850 dark:text-zinc-200 rounded-xl"
                  >
                    <option value="Oud">Oud Profile</option>
                    <option value="Floral">Floral Profile</option>
                    <option value="Fresh">Fresh Profile</option>
                    <option value="Oriental">Oriental Profile</option>
                    <option value="Woody">Woody Profile</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] uppercase font-mono text-zinc-400">Price ($)</label>
                  <input
                    type="number"
                    value={newProductForm.price}
                    onChange={(e) => setNewProductForm({ ...newProductForm, price: Number(e.target.value) })}
                    className="w-full p-2.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-850 dark:text-zinc-200 rounded-xl font-mono"
                    min={0}
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] uppercase font-mono text-zinc-400">Initial Stock</label>
                  <input
                    type="number"
                    value={newProductForm.stock}
                    onChange={(e) => setNewProductForm({ ...newProductForm, stock: Number(e.target.value) })}
                    className="w-full p-2.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-850 dark:text-zinc-200 rounded-xl font-mono"
                    min={0}
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] uppercase font-mono text-zinc-400">Bottle Volume</label>
                  <input
                    type="text"
                    value={newProductForm.volume}
                    onChange={(e) => setNewProductForm({ ...newProductForm, volume: e.target.value })}
                    className="w-full p-2.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-850 dark:text-zinc-200 rounded-xl font-mono"
                    required
                  />
                </div>

                <div className="space-y-1.5 col-span-2">
                  <label className="text-[9px] uppercase font-mono text-zinc-400">Decanter Imagery URL</label>
                  <input
                    type="text"
                    value={newProductForm.image}
                    onChange={(e) => setNewProductForm({ ...newProductForm, image: e.target.value })}
                    className="w-full p-2.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-850 dark:text-zinc-200 rounded-xl"
                    required
                  />
                </div>

                <div className="space-y-1.5 col-span-2">
                  <label className="text-[9px] uppercase font-mono text-zinc-400">Brief Sensory Narrative</label>
                  <textarea
                    rows={2}
                    value={newProductForm.description}
                    onChange={(e) => setNewProductForm({ ...newProductForm, description: e.target.value })}
                    className="w-full p-2.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-850 dark:text-zinc-200 rounded-xl"
                    placeholder="Describe how the fragrance behaves..."
                  />
                </div>

                <div className="space-y-1.5 col-span-2">
                  <label className="text-[9px] uppercase font-mono text-zinc-400">Sandalwood, Rose (Comma-separated)</label>
                  <input
                    type="text"
                    value={newProductForm.ingredients}
                    onChange={(e) => setNewProductForm({ ...newProductForm, ingredients: e.target.value })}
                    className="w-full p-2.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-850 dark:text-zinc-200 rounded-xl"
                  />
                </div>

                <div className="space-y-1.5 col-span-2 border-t border-zinc-150 dark:border-zinc-900 pt-3 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="isBestseller"
                      checked={newProductForm.isBestseller}
                      onChange={(e) => setNewProductForm({ ...newProductForm, isBestseller: e.target.checked })}
                      className="w-4 h-4 accent-amber-500 rounded focus:ring-0"
                    />
                    <label htmlFor="isBestseller" className="text-zinc-550">Bestseller Badge</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="isFeatured"
                      checked={newProductForm.isFeatured}
                      onChange={(e) => setNewProductForm({ ...newProductForm, isFeatured: e.target.checked })}
                      className="w-4 h-4 accent-amber-500 rounded focus:ring-0"
                    />
                    <label htmlFor="isFeatured" className="text-zinc-550">Featured Row</label>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full h-11 bg-gradient-to-r from-yellow-600 via-amber-500 to-yellow-600 hover:from-amber-600 hover:to-amber-500 text-zinc-950 text-xs tracking-wider uppercase font-bold rounded-full transition shadow"
              >
                Assemble & Publish Bottle
              </button>

              {creationSuccess && <p className="text-[10px] text-emerald-500 text-center">{creationSuccess}</p>}
            </form>
          </div>

          {/* Scent Catalog Spreadsheet Table (Right 7 cols) */}
          <div className="col-span-1 lg:col-span-7 space-y-6">
            <div className="bg-white dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-85c rounded-2xl overflow-hidden shadow-sm">
              <div className="p-4 bg-zinc-50/50 dark:bg-zinc-900/30 border-b border-zinc-150 dark:border-zinc-900 flex justify-between items-center pr-4">
                <h4 className="font-serif font-bold text-sm text-zinc-900 dark:text-zinc-250">Scent Catalog Stock Manager</h4>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search catalog..."
                    value={adminSearch}
                    onChange={(e) => setAdminSearch(e.target.value)}
                    className="text-[10px] p-2 pl-7.5 bg-white dark:bg-zinc-901 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-lg focus:outline-none"
                  />
                  <Search className="absolute left-2.5 top-2.5 w-3 h-3 text-zinc-400" />
                </div>
              </div>

              <div className="overflow-x-auto text-[11px] font-sans">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-zinc-50 dark:bg-zinc-900 text-zinc-450 uppercase font-mono tracking-wider font-bold">
                      <th className="p-4">Formula</th>
                      <th className="p-4 text-center">Category</th>
                      <th className="p-4 text-center">Price</th>
                      <th className="p-4 text-center">Stock</th>
                      <th className="p-4 text-right">Draft Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-900">
                    {products
                      .filter((p) => p.name.toLowerCase().includes(adminSearch.toLowerCase()))
                      .map((prod) => (
                        <tr key={prod.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/10">
                          <td className="p-4 flex items-center space-x-3 max-w-[200px]">
                            <img src={prod.image} alt={prod.name} className="w-8 h-8 rounded object-cover shrink-0" />
                            <div className="truncate">
                              <p className="font-bold text-zinc-900 dark:text-zinc-200 truncate">{prod.name}</p>
                              <p className="text-[9px] text-zinc-400 font-mono truncate">{prod.volume}</p>
                            </div>
                          </td>
                          <td className="p-4 text-center">
                            <span className="px-2 py-0.5 bg-zinc-100 dark:bg-zinc-900 text-[9px] font-bold rounded-full">
                              {prod.category}
                            </span>
                          </td>
                          <td className="p-4 text-center font-bold font-mono">${prod.price}</td>
                          <td className="p-4 text-center">
                            {editingStockProduct === prod.id ? (
                              <div className="flex items-center justify-center space-x-1.5">
                                <input
                                  type="number"
                                  value={stockInput}
                                  onChange={(e) => setStockInput(Number(e.target.value))}
                                  className="w-12 p-1 border rounded font-mono text-center dark:bg-zinc-900"
                                  min={0}
                                />
                                <button 
                                  onClick={() => handleUpdateStock(prod.id)}
                                  className="p-1 bg-emerald-500 text-white rounded hover:bg-emerald-600"
                                >
                                  <Check className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ) : (
                              <button 
                                onClick={() => {
                                  setEditingStockProduct(prod.id);
                                  setStockInput(prod.stock);
                                }}
                                className={`font-mono text-xs font-semibold px-2 py-0.5 rounded ${prod.stock <= 5 ? 'text-red-500 bg-red-500/10 font-black' : 'text-zinc-600 dark:text-zinc-300'}`}
                                title="Click to edit stock level"
                              >
                                {prod.stock} Units
                              </button>
                            )}
                          </td>
                          <td className="p-4 text-right">
                            <button
                              onClick={() => removeProduct(prod.id)}
                              className="p-1.5 bg-red-500/10 hover:bg-red-500 hover:text-white rounded text-red-500 transition"
                              title="Delete Perfume"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* ADMIN TAB 3: Dispatch & Fulfillment Console */}
      {activeAdminTab === 'orders' && (
        <div className="space-y-6 animate-fade">
          <div className="space-y-1">
            <h2 className="font-serif text-2xl font-bold text-zinc-900 dark:text-zinc-100">Fulfillment Dispatch Office</h2>
            <p className="text-xs text-zinc-400">Inspect client orders, revise ship stages, and issue tracking identifiers.</p>
          </div>

          <div className="bg-white dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-85c rounded-2xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto text-[11px] font-sans">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-zinc-50 dark:bg-zinc-900 text-zinc-450 uppercase font-mono tracking-wider font-bold">
                    <th className="p-4">Reference</th>
                    <th className="p-4">Address Coordinates</th>
                    <th className="p-4 text-center">Items</th>
                    <th className="p-4 text-center">Invoiced</th>
                    <th className="p-4 text-center">Ship Status</th>
                    <th className="p-4 text-right">Tracking Dispatch</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-900">
                  {allOrdersForAdmin.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-zinc-400">No client orders recorded in database snapshots.</td>
                    </tr>
                  ) : (
                    allOrdersForAdmin.map((order) => (
                      <tr key={order.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/10">
                        <td className="p-4 font-mono font-bold text-zinc-900 dark:text-zinc-200">
                          <div>
                            <p>{order.id}</p>
                            <p className="text-[9px] text-zinc-400 font-normal">Date: {new Date(order.createdAt).toLocaleDateString()}</p>
                          </div>
                        </td>
                        <td className="p-4 max-w-[200px] truncate">
                          <p className="font-bold">{order.shippingAddress.name}</p>
                          <p className="text-[10px] text-zinc-400 truncate">{order.shippingAddress.street}, {order.shippingAddress.city}</p>
                        </td>
                        <td className="p-4 text-center">
                          <span className="font-mono">{order.items.reduce((s, i) => s + i.quantity, 0)} Bottles</span>
                        </td>
                        <td className="p-4 text-center font-bold font-mono text-amber-500">${order.totalAmount}</td>
                        <td className="p-4 text-center">
                          <select
                            value={order.status}
                            onChange={(e) => updateOrderStatus(order.id, e.target.value as any)}
                            className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[10px] font-semibold text-zinc-700 dark:text-zinc-350 px-2 py-1.5 rounded-lg focus:outline-none"
                          >
                            <option value="Pending">Pending</option>
                            <option value="Processing">Processing</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>
                        <td className="p-4 text-right">
                          {editingTrackingOrder === order.id ? (
                            <div className="flex items-center justify-end space-x-1.5">
                              <input
                                type="text"
                                value={trackingInput}
                                onChange={(e) => setTrackingInput(e.target.value)}
                                placeholder="LX-TRACK-123"
                                className="w-32 p-1.5 text-[10px] bg-zinc-100 dark:bg-zinc-900 border rounded font-mono"
                              />
                              <button
                                onClick={() => handleUpdateTracking(order.id)}
                                className="p-1 px-2.5 bg-amber-500 text-zinc-950 font-bold text-[9px] uppercase font-mono rounded hover:bg-amber-600 flex items-center space-x-1"
                              >
                                <span>Ship</span>
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => {
                                setEditingTrackingOrder(order.id);
                                setTrackingInput(order.trackingNumber || `LX-TRK-${Date.now().toString().slice(-5)}`);
                              }}
                              className="px-3 py-1.5 border border-zinc-200 dark:border-zinc-800 text-amber-500 hover:border-amber-500/30 text-[9px] uppercase tracking-wider font-mono font-bold rounded-lg"
                            >
                              {order.trackingNumber ? 'Re-issue track' : 'Dispatch courier'}
                            </button>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ADMIN TAB 4: Customers Directory */}
      {activeAdminTab === 'customers' && (
        <div className="space-y-6 animate-fade">
          <div className="space-y-1">
            <h2 className="font-serif text-2xl font-bold text-zinc-900 dark:text-zinc-100">Collector Directory</h2>
            <p className="text-xs text-zinc-400">Overview of client accounts, registrations, and transactions totals.</p>
          </div>

          <div className="bg-white dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-85c rounded-2xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto text-[11px] font-sans">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-zinc-50 dark:bg-zinc-900 text-zinc-450 uppercase font-mono tracking-wider font-bold">
                    <th className="p-4">Collector User</th>
                    <th className="p-4">Registered Email</th>
                    <th className="p-4 text-center">Orders locked</th>
                    <th className="p-4 text-center">Status</th>
                    <th className="p-4 text-right">Transactions Spend</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-900">
                  <tr className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/10">
                    <td className="p-4 flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-600 to-amber-500 flex items-center justify-center font-bold text-white font-mono text-xs">A</div>
                      <span className="font-bold text-zinc-900 dark:text-zinc-200">Ameer Syed (Vetted Admin)</span>
                    </td>
                    <td className="p-4 font-mono">ameersyed1226@gmail.com</td>
                    <td className="p-4 text-center font-mono">{allOrdersForAdmin.length} Items</td>
                    <td className="p-4 text-center">
                      <span className="px-2 py-0.5 bg-pink-500/10 text-pink-500 text-[8px] font-bold uppercase rounded font-mono">ADMINISTRATOR</span>
                    </td>
                    <td className="p-4 text-right font-bold text-amber-500 font-mono">${totalRevenue}</td>
                  </tr>
                  <tr className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/10 text-zinc-500">
                    <td className="p-4 flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-zinc-100 flex items-center justify-center font-bold font-mono text-xs">J</div>
                      <span className="font-bold text-zinc-800 dark:text-zinc-300">Jean-Baptiste (Vetted Client)</span>
                    </td>
                    <td className="p-4 font-mono">jean-baptiste@luxury.com</td>
                    <td className="p-4 text-center font-mono">2 Items</td>
                    <td className="p-4 text-center">
                      <span className="px-2 py-0.5 bg-zinc-100 dark:bg-zinc-900 text-[8px] font-bold uppercase rounded font-mono">VETTED CUSTOMER</span>
                    </td>
                    <td className="p-4 text-right font-bold font-mono">$490</td>
                  </tr>
                  <tr className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/10 text-zinc-500">
                    <td className="p-4 flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-zinc-100 flex items-center justify-center font-bold font-mono text-xs">C</div>
                      <span className="font-bold text-zinc-850 dark:text-zinc-300">Coco Chanel (Registered Collector)</span>
                    </td>
                    <td className="p-4 font-mono">coco@chanel.fr</td>
                    <td className="p-4 text-center font-mono">1 Item</td>
                    <td className="p-4 text-center">
                      <span className="px-2 py-0.5 bg-zinc-100 dark:bg-zinc-900 text-[8px] font-bold uppercase rounded font-mono">VETTED CUSTOMER</span>
                    </td>
                    <td className="p-4 text-right font-bold font-mono">$195</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
