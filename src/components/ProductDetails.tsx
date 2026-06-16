import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Star, ShieldCheck, Truck, RefreshCw, ShoppingBag, CreditCard, ChevronLeft, Heart, Send, Sparkles } from 'lucide-react';
import { ProductCard } from './ProductCard';

export const ProductDetails: React.FC = () => {
  const { 
    activeProduct, 
    setScreen, 
    addToCart, 
    wishlist, 
    toggleWishlist,
    products, 
    reviews, 
    loadReviews, 
    addReview, 
    firebaseUser 
  } = useApp();

  if (!activeProduct) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center font-sans space-y-4">
        <h2 className="text-2xl font-serif font-bold text-zinc-800 dark:text-zinc-150">No product selected</h2>
        <button onClick={() => setScreen('collection')} className="text-amber-500 font-medium hover:underline text-sm uppercase tracking-wider">
          Go to Collection
        </button>
      </div>
    );
  }

  const [activeImage, setActiveImage] = useState(activeProduct.image);
  const [selectedVolume, setSelectedVolume] = useState(activeProduct.volume);
  const [quantity, setQuantity] = useState(1);
  const [activeInfoTab, setActiveInfoTab] = useState<'details' | 'ingredients' | 'notes'>('details');

  // Review states
  const [userRating, setUserRating] = useState(5);
  const [userComment, setUserComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewMessage, setReviewMessage] = useState('');

  // Scent volume multiplication
  const priceMultipliers: Record<string, number> = {
    '50ml': 0.75,
    '100ml': 1.0,
    '150ml': 1.35
  };

  const volumeOptionMultiplier = priceMultipliers[selectedVolume] || 1.0;
  const unitPrice = Math.round(activeProduct.price * volumeOptionMultiplier);
  const totalPrice = unitPrice * quantity;

  // Sync active images block
  useEffect(() => {
    setActiveImage(activeProduct.image);
    setSelectedVolume(activeProduct.volume);
    setQuantity(1);
    loadReviews(activeProduct.id);
  }, [activeProduct]);

  // Handle Review submission
  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firebaseUser) return;
    if (userComment.trim().length === 0) return;

    setSubmittingReview(true);
    setReviewMessage('');
    try {
      await addReview(activeProduct.id, userRating, userComment);
      setUserComment('');
      setUserRating(5);
      setReviewMessage('Thank you! Your custom review was synchronized successfully.');
      // Refresh list
      loadReviews(activeProduct.id);
    } catch (err) {
      console.error(err);
      setReviewMessage('Error submitting review. Please try again.');
    } finally {
      setSubmittingReview(false);
    }
  };

  const isStarred = wishlist.includes(activeProduct.id);

  // Filter related perfumes by the same olfactory profile
  const relatedProducts = products
    .filter((p) => p.category === activeProduct.category && p.id !== activeProduct.id)
    .slice(0, 3);

  const handleBuyNow = () => {
    // Add custom volume to mock product data
    const purchasedProduct = {
      ...activeProduct,
      volume: selectedVolume,
      price: unitPrice
    };
    addToCart(purchasedProduct, quantity, selectedVolume);
    setScreen('checkout');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans" id="perfume-detail-view">
      
      {/* Navigation Breadcrumb back btn */}
      <button 
        onClick={() => setScreen('collection')}
        className="mb-8 inline-flex items-center space-x-2 text-sm text-zinc-500 hover:text-amber-500 font-medium transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>Back to Collection</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* Left Column: Image Galleries & Previews */}
        <div className="col-span-1 lg:col-span-6 space-y-4">
          <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-200/50 dark:border-zinc-800/80">
            <img 
              src={activeImage} 
              alt={activeProduct.name} 
              className="w-full h-full object-cover transition-all duration-300"
              referrerPolicy="no-referrer"
            />
            {activeProduct.stock <= 5 && activeProduct.stock > 0 && (
              <span className="absolute top-4 left-4 px-2.5 py-1 text-[8px] uppercase tracking-wider font-mono font-bold bg-amber-500 text-zinc-950 rounded animate-pulse">
                Low stock: Only {activeProduct.stock} left
              </span>
            )}
          </div>

          {/* Image Thumbnails Slider */}
          <div className="flex items-center space-x-4">
            {activeProduct.images?.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(img)}
                className={`w-20 sm:w-24 aspect-square rounded-xl overflow-hidden bg-zinc-50 dark:bg-zinc-90a border-2 transition-all ${activeImage === img ? 'border-amber-500 scale-95 shadow-md' : 'border-transparent hover:border-zinc-300'}`}
              >
                <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" referrerpolicy="no-referrer" />
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Information, Pricing, Interactions */}
        <div className="col-span-1 lg:col-span-6 space-y-7">
          <div className="space-y-2 text-left">
            <a href="#" className="text-xs uppercase tracking-widest text-amber-500 font-semibold font-mono">
              {activeProduct.category} Fragrance Profile
            </a>
            <h1 className="font-serif text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
              {activeProduct.name}
            </h1>
            <p className="text-zinc-400 font-mono text-xs">{activeProduct.brand}</p>
          </div>

          {/* Rating stars banner */}
          <div className="flex items-center space-x-3 text-left">
            <div className="flex items-center text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`w-4 h-4 ${i < Math.floor(activeProduct.rating) ? 'fill-amber-500 text-amber-500' : 'text-zinc-300 dark:text-zinc-700'}`} 
                />
              ))}
              <span className="text-sm font-semibold ml-1.5 text-zinc-800 dark:text-zinc-200">
                {activeProduct.rating || 4.8}
              </span>
            </div>
            <span className="text-zinc-300 dark:text-zinc-800 font-mono text-xs">|</span>
            <span className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
              Vetted customer reviews ({activeProduct.reviewsCount || 10})
            </span>
          </div>

          {/* Big Price Tag */}
          <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-100 dark:border-zinc-900 flex items-center justify-between text-left">
            <div>
              <span className="text-xs text-zinc-400 font-mono uppercase block">Scent Volume Selected</span>
              <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 font-mono uppercase">
                {selectedVolume} Liquid Extrait
              </span>
            </div>
            <div className="text-right">
              <span className="text-xs text-zinc-400 font-mono uppercase block">Grand Total</span>
              <span className="text-2xl sm:text-3xl font-serif font-bold text-amber-600 dark:text-amber-400">
                ${totalPrice}
              </span>
            </div>
          </div>

          {/* Volumetric options (50ml, 100ml, 150ml) */}
          <div className="space-y-2 text-left">
            <label className="text-xs uppercase tracking-wider font-mono text-zinc-400 font-semibold">
              Select Scent Volume:
            </label>
            <div className="flex items-center gap-3">
              {['50ml', '100ml', '150ml'].map((vol) => (
                <button
                  key={vol}
                  onClick={() => setSelectedVolume(vol)}
                  className={`px-4.5 py-2.5 rounded-xl text-xs uppercase font-mono font-medium tracking-wider border-2 transition-all ${selectedVolume === vol ? 'border-amber-500 bg-amber-500/5 text-amber-500 font-bold scale-102 shadow-md shadow-amber-500/5' : 'bg-transparent border-zinc-200 dark:border-zinc-855 text-zinc-650 dark:text-zinc-400 hover:border-zinc-400'}`}
                >
                  {vol} {(vol === '100ml' && '(Standard)') || (vol === '50ml' && '(Travel)') || '(Grande)'}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity selector and main CTA actions */}
          <div className="space-y-4 pt-2">
            <div className="flex flex-wrap items-center gap-4">
              
              {/* Quantity box */}
              <div className="flex items-center border-2 border-zinc-200 dark:border-zinc-800 rounded-full h-13 px-2 bg-transparent">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-full flex items-center justify-center font-mono hover:text-amber-500 text-lg"
                  disabled={activeProduct.stock === 0}
                >
                  -
                </button>
                <span className="w-12 text-center font-mono font-semibold text-sm">
                  {quantity}
                </span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-full flex items-center justify-center font-mono hover:text-amber-500 text-lg"
                  disabled={activeProduct.stock === 0}
                >
                  +
                </button>
              </div>

              {/* Wishlist overlay toggle */}
              <button
                onClick={() => toggleWishlist(activeProduct.id)}
                className={`p-3.5 rounded-full border-2 flex items-center justify-center h-13 w-13 transition-all ${isStarred ? 'bg-red-500 border-red-500 text-white hover:bg-red-600 scale-105' : 'bg-transparent border-zinc-200 dark:border-zinc-850 hover:border-zinc-400 text-zinc-500 hover:text-zinc-700'}`}
                title={isStarred ? "Remove from Wishlist" : "Add to Wishlist"}
              >
                <Heart className={`w-5 h-5 ${isStarred ? 'fill-current' : ''}`} />
              </button>

              {/* Add to cart CTA */}
              <button
                onClick={() => {
                  const customizedProd = {
                    ...activeProduct,
                    volume: selectedVolume,
                    price: unitPrice
                  };
                  addToCart(customizedProd, quantity, selectedVolume);
                }}
                disabled={activeProduct.stock === 0}
                className={`flex-1 h-13 px-6 rounded-full font-bold uppercase tracking-wider text-xs flex items-center justify-center space-x-2 shadow-lg transition-all duration-300 ${activeProduct.stock === 0 ? 'bg-zinc-150 dark:bg-zinc-850 text-zinc-400 cursor-not-allowed shadow-none' : 'bg-gradient-to-r from-yellow-600 via-amber-500 to-yellow-600 hover:from-amber-600 hover:to-amber-500 text-zinc-950 shadow-amber-500/10'}`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{activeProduct.stock === 0 ? 'Out of Stock' : 'Add to Bag'}</span>
              </button>
            </div>

            {/* Buy Now button */}
            {activeProduct.stock > 0 && (
              <button
                onClick={handleBuyNow}
                className="w-full h-13 bg-zinc-950 dark:bg-zinc-900 hover:bg-zinc-900 border border-zinc-800 text-amber-400 font-bold uppercase tracking-widest text-xs rounded-full transition-all flex items-center justify-center space-x-2 hover:shadow-xl duration-350"
              >
                <CreditCard className="w-4 h-4" />
                <span>Buy It Instantly Now</span>
              </button>
            )}
          </div>

          {/* Tabbed Info Split: Story, Ingredients, Aroma Notes */}
          <div className="border-t border-zinc-100 dark:border-zinc-900 pt-7 space-y-4">
            <div className="flex border-b border-zinc-100 dark:border-zinc-900 pb-2">
              {[
                { id: 'details', label: 'Sensory Story' },
                { id: 'notes', label: 'Fragrance Pyramid' },
                { id: 'ingredients', label: 'Ingredients & Purity' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveInfoTab(tab.id as any)}
                  className={`pb-2.5 px-3 text-xs tracking-wider uppercase font-semibold border-b-2 -mb-3.5 transition-colors ${activeInfoTab === tab.id ? 'border-amber-500 text-amber-500' : 'border-transparent text-zinc-400 hover:text-zinc-600'}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="pt-3 min-h-[100px] text-left text-sm text-zinc-650 dark:text-zinc-300 leading-relaxed font-sans font-normal">
              {activeInfoTab === 'details' && (
                <p>{activeProduct.description}</p>
              )}

              {activeInfoTab === 'notes' && (
                <div className="space-y-3">
                  <div className="grid grid-cols-3 py-1.5 border-b border-zinc-100/50 dark:border-zinc-900/50">
                    <span className="font-semibold text-xs text-amber-600 uppercase font-mono">Top Notes</span>
                    <span className="col-span-2 text-xs">{activeProduct.notes?.top || 'Citrues, Spices, Bergamots'}</span>
                  </div>
                  <div className="grid grid-cols-3 py-1.5 border-b border-zinc-100/50 dark:border-zinc-900/50">
                    <span className="font-semibold text-xs text-amber-600 uppercase font-mono">Heart Notes</span>
                    <span className="col-span-2 text-xs">{activeProduct.notes?.heart || 'Rose, Damask, Jasmine, Leather'}</span>
                  </div>
                  <div className="grid grid-cols-3 py-1.5">
                    <span className="font-semibold text-xs text-amber-600 uppercase font-mono">Base Notes</span>
                    <span className="col-span-2 text-xs">{activeProduct.notes?.base || 'Oud wood, Ambergris, Benzoin, Vanilla'}</span>
                  </div>
                </div>
              )}

              {activeInfoTab === 'ingredients' && (
                <div className="space-y-2">
                  <p className="text-xs text-zinc-400">Our perfumes contain 100% organic, vegan sugarcane denatured alcohol. Guaranteed free of toxic phthalates, parabens, and synthetics.</p>
                  <div className="flex flex-wrap gap-1.5 py-1">
                    {activeProduct.ingredients?.map((ing, i) => (
                      <span key={i} className="px-2.5 py-1 bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 text-[10px] uppercase font-mono rounded">
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Trust Guarantees */}
          <div className="grid grid-cols-3 gap-4 py-5 border-t border-b border-zinc-150 dark:border-zinc-900/80 text-center font-sans">
            <div className="flex flex-col items-center space-y-1">
              <ShieldCheck className="w-5 h-5 text-amber-500" />
              <span className="text-[10px] font-bold text-zinc-800 dark:text-zinc-200">100% Original</span>
              <span className="text-[9px] text-zinc-400 uppercase font-mono">Authenticity</span>
            </div>
            <div className="flex flex-col items-center space-y-1">
              <Truck className="w-5 h-5 text-amber-500" />
              <span className="text-[10px] font-bold text-zinc-800 dark:text-zinc-200">Free Delivery</span>
              <span className="text-[9px] text-zinc-400 uppercase font-mono">Over $150</span>
            </div>
            <div className="flex flex-col items-center space-y-1">
              <RefreshCw className="w-5 h-5 text-amber-500" />
              <span className="text-[10px] font-bold text-zinc-800 dark:text-zinc-200">Easy Returns</span>
              <span className="text-[9px] text-zinc-400 uppercase font-mono">30 Days Return</span>
            </div>
          </div>

        </div>
      </div>

      {/* Customer Reviews Section */}
      <div className="mt-20 border-t border-zinc-250 dark:border-zinc-900/80 pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left items-start">
          
          {/* Reviews List Column */}
          <div className="col-span-1 lg:col-span-7 space-y-8">
            <div className="space-y-1">
              <h3 className="font-serif text-2xl font-bold text-zinc-900 dark:text-zinc-150">Customer Scent Journals</h3>
              <p className="text-zinc-400 text-xs">Read verified reviews regarding projection, sillage, and sensory dry-downs.</p>
            </div>

            <div className="space-y-6">
              {reviews.length === 0 ? (
                <div className="p-8 rounded-2xl bg-zinc-50 dark:bg-zinc-900/30 text-center text-sm text-zinc-450 border border-dashed border-zinc-200 dark:border-zinc-800">
                  <p>No sensory reviews registered yet for this bottle. Be the first to publish yours!</p>
                </div>
              ) : (
                reviews.map((rev) => (
                  <div key={rev.id} className="p-5 bg-zinc-50/50 dark:bg-zinc-900/20 border border-zinc-100 dark:border-zinc-900 rounded-2xl space-y-3 font-sans">
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="text-sm font-bold text-zinc-800 dark:text-zinc-250">{rev.userName}</span>
                        <div className="flex items-center text-amber-500 mt-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`w-3 h-3 ${i < rev.rating ? 'fill-current' : 'text-zinc-200 dark:text-zinc-800'}`} />
                          ))}
                        </div>
                      </div>
                      <span className="text-[10px] text-zinc-400 font-mono">
                        {new Date(rev.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-350 italic leading-relaxed">
                      "{rev.comment}"
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* New Review Form Column */}
          <div className="col-span-1 lg:col-span-5 bg-zinc-50 dark:bg-zinc-950 p-6 sm:p-8 rounded-2xl border border-zinc-200/50 dark:border-zinc-850">
            <h4 className="font-serif text-xl font-bold text-zinc-800 dark:text-zinc-200">Submit Scent Feedback</h4>
            <p className="text-xs text-zinc-400 mt-1 mb-6">Describe longevity, projection sillage, and what atmosphere it invokes.</p>

            {firebaseUser ? (
              <form onSubmit={handleSubmitReview} className="space-y-5">
                
                {/* Rating selection stars */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider font-mono font-bold text-zinc-400">Fragrance Rating:</label>
                  <div className="flex items-center space-x-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setUserRating(star)}
                        className={`p-1 text-amber-500 transition-colors ${userRating >= star ? 'scale-110' : 'text-zinc-300 dark:text-zinc-700'}`}
                      >
                        <Star className={`w-6 h-6 ${userRating >= star ? 'fill-amber-500' : ''}`} />
                      </button>
                    ))}
                    <span className="text-xs text-zinc-500 ml-2">({userRating} out of 5 stars)</span>
                  </div>
                </div>

                {/* Comment textarea */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider font-mono font-bold text-zinc-400">Fragrance Review Comment:</label>
                  <textarea
                    rows={4}
                    value={userComment}
                    onChange={(e) => setUserComment(e.target.value)}
                    maxLength={1000}
                    placeholder="Describe how this fragrance coordinates on your skin throughout the day..."
                    className="w-full text-xs p-3.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-850 text-zinc-800 dark:text-zinc-200 focus:outline-none focus:border-amber-500 rounded-xl"
                    required
                  ></textarea>
                </div>

                {/* CTA Submit Button */}
                <button
                  type="submit"
                  disabled={submittingReview}
                  className="w-full h-11 bg-zinc-950 dark:bg-amber-500 hover:bg-amber-600 text-white dark:text-zinc-950 font-bold uppercase tracking-wider text-[11px] rounded-full transition-all flex items-center justify-center space-x-2 shadow-md shadow-amber-500/5 hover:shadow-amber-500/15"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{submittingReview ? 'Submitting Scent Journal...' : 'Publish Scent Journal'}</span>
                </button>

                {reviewMessage && (
                  <p className="text-[11px] font-medium text-amber-600 dark:text-amber-450 text-center animate-fade">{reviewMessage}</p>
                )}
              </form>
            ) : (
              <div className="p-6 text-center space-y-4 font-sans bg-white dark:bg-zinc-900/60 rounded-xl border border-zinc-200/20">
                <p className="text-xs text-zinc-400">Authenticated Google users may post perfume feedback journals directly to customer databases.</p>
                <div className="inline-block p-2 rounded-full border border-amber-500/10">
                  <Sparkles className="w-5 h-5 text-amber-500 animate-spin" />
                </div>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Olfactory profile collections list */}
      {relatedProducts.length > 0 && (
        <div className="mt-24 text-left">
          <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-900 pb-4 mb-8">
            <div>
              <h3 className="font-serif text-2xl font-bold text-zinc-900 dark:text-zinc-150">Related Sensory Profiles</h3>
              <p className="text-xs text-zinc-400 font-sans mt-0.5">Explore additional fragrances crafted with similar aromatic materials.</p>
            </div>
            <button 
              onClick={() => setScreen('collection')} 
              className="text-xs font-semibold text-amber-500 uppercase tracking-widest hover:underline"
            >
              See All Scents
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
