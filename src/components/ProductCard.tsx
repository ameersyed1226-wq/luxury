import React from 'react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';
import { Heart, Star, ShoppingBag } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { wishlist, toggleWishlist, addToCart, setActiveProduct, setScreen } = useApp();

  const isStarred = wishlist.includes(product.id);

  const handleCardClick = () => {
    setActiveProduct(product);
    setScreen('details');
  };

  return (
    <div 
      className="group relative bg-white dark:bg-zinc-950/60 border border-zinc-200/50 dark:border-zinc-800/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl dark:hover:shadow-amber-500/5 hover:-translate-y-1 hover:border-amber-500/20 dark:hover:border-amber-500/20 transform transition-all duration-300"
      id={`prod-card-${product.id}`}
    >
      {/* Badge / Category and Wishlist Row */}
      <div className="absolute top-4 left-4 right-4 z-10 flex justify-between items-center pointer-events-none">
        <span className="pointer-events-auto px-2.5 py-1 text-[9px] uppercase tracking-widest font-mono font-semibold bg-zinc-900/80 dark:bg-zinc-800/80 text-amber-400 rounded-full backdrop-blur-md">
          {product.category}
        </span>
        
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className={`pointer-events-auto p-2 rounded-full border shadow-sm transition-all duration-300 ${isStarred ? 'bg-red-500 border-red-550 text-white hover:bg-red-600 scale-110' : 'bg-white/80 dark:bg-zinc-900/80 border-zinc-100 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-red-500 hover:bg-white'}`}
          title={isStarred ? "Remove from Wishlist" : "Add to Wishlist"}
        >
          <Heart className={`w-4 h-4 ${isStarred ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Product Image Stage */}
      <div 
        onClick={handleCardClick}
        className="relative h-72 sm:h-80 bg-zinc-50 dark:bg-zinc-900/30 overflow-hidden cursor-pointer"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transform group-hover:scale-107 transition-all duration-700 select-none pointer-events-none"
          referrerPolicy="no-referrer"
        />
        {/* Out of Stock banner */}
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-zinc-950/70 backdrop-blur-xs flex items-center justify-center">
            <span className="px-4 py-2 border border-red-500 text-red-400 text-xs tracking-widest uppercase font-mono rounded">
              Out Of Stock
            </span>
          </div>
        )}
        {/* Bestseller Tag */}
        {product.isBestseller && product.stock > 0 && (
          <div className="absolute bottom-4 left-4">
            <span className="px-2.5 py-1 text-[8px] tracking-[0.2em] font-mono uppercase bg-amber-500 text-zinc-950 font-bold rounded">
              Bestseller
            </span>
          </div>
        )}
      </div>

      {/* Info details Section */}
      <div className="p-5 flex flex-col justify-between">
        <div onClick={handleCardClick} className="cursor-pointer space-y-1.5 text-left">
          <p className="text-[10px] uppercase tracking-widest text-zinc-400 font-mono">
            {product.brand}
          </p>
          <h3 className="font-serif text-base font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-amber-500 transition-colors truncate">
            {product.name}
          </h3>
          
          <div className="flex items-center space-x-1.5 flex-wrap">
            <div className="flex items-center text-amber-500">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span className="text-xs font-semibold ml-1 text-zinc-800 dark:text-zinc-200">
                {product.rating}
              </span>
            </div>
            <span className="text-[10px] text-zinc-400">
              ({product.reviewsCount} reviews)
            </span>
            <span className="text-[10px] text-zinc-300 dark:text-zinc-600">|</span>
            <span className="text-[10px] text-zinc-500 uppercase font-mono">
              {product.volume}
            </span>
          </div>
        </div>

        <div className="mt-5 pt-3.5 border-t border-zinc-100 dark:border-zinc-900 flex items-center justify-between">
          <div className="text-left">
            <span className="text-xs text-zinc-400 font-mono select-none block leading-none">Price</span>
            <span className="text-lg font-serif font-bold text-amber-600 dark:text-amber-400">
              ${product.price}
            </span>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              if (product.stock > 0) {
                addToCart(product, 1, product.volume);
              }
            }}
            disabled={product.stock === 0}
            className={`px-4 py-2 text-[10px] tracking-widest uppercase font-semibold rounded-full flex items-center space-x-1.5 transition-all duration-300 ${product.stock === 0 ? 'bg-zinc-100 dark:bg-zinc-904 text-zinc-400 cursor-not-allowed' : 'bg-zinc-950 dark:bg-amber-500 hover:bg-amber-600 text-white dark:text-zinc-950 hover:shadow-md'}`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
};
