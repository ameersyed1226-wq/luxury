import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { SlidersHorizontal, Search, RotateCcw, Sparkles } from 'lucide-react';

export const CollectionPage: React.FC = () => {
  const { products, searchQuery, setSearchQuery } = useApp();

  // Local filter states
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('popularity');

  // List of unique categories for buttons
  const categories = useMemo(() => {
    return ['All', 'Oud', 'Floral', 'Fresh', 'Oriental', 'Woody'];
  }, []);

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        // Search matches
        const matchesSearch = 
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.description.toLowerCase().includes(searchQuery.toLowerCase());
        
        // Category matches
        const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;

        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'newest') return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0); // Simulated newest
        return b.rating - a.rating; // Popularity default
      });
  }, [products, searchQuery, selectedCategory, sortBy]);

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSortBy('popularity');
    setSearchQuery('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans" id="collection-view">
      
      {/* 1. Shop by Collection Premium Banner */}
      <div className="mb-10 rounded-3xl overflow-hidden relative bg-zinc-950 border border-zinc-900 shadow-xl py-12 px-6 sm:px-10 text-center sm:text-left flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(245,158,11,0.08),transparent_60%)] pointer-events-none" />
        <div className="space-y-3 z-10 max-w-xl text-left">
          <span className="inline-flex items-center space-x-1.5 text-[10px] tracking-widest font-mono text-amber-400 uppercase font-black bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>Curated Boutiques</span>
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-normal text-white tracking-tight">
            Shop by Collection
          </h2>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Delve into our curated sensory archives. Filter by bespoke olfactory profiles, where each premium formulation carries its own historic voice of luxury.
          </p>
        </div>
        
        {/* Collection Quick Click Capsules */}
        <div className="flex flex-wrap justify-center md:justify-end gap-2 z-10 max-w-md">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 text-[10px] tracking-wider uppercase font-mono rounded-xl border transition-all ${
                selectedCategory === cat
                  ? 'bg-amber-500 text-zinc-950 border-amber-500 font-bold shadow-lg shadow-amber-500/10 scale-105'
                  : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700'
              }`}
            >
              {cat === 'All' ? 'All profiles' : `${cat}`}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Main Collection Flow Container */}
      <div className="space-y-6">
        
        {/* Sorting, Reset and Quick Search controls bar */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between bg-zinc-50 dark:bg-zinc-900/10 p-4 rounded-xl border border-zinc-150 dark:border-zinc-900/80 gap-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1">
            <div className="relative w-full sm:max-w-xs">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search premium scents..."
                className="w-full text-xs p-2.5 pl-8.5 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-850 text-zinc-800 dark:text-zinc-250 focus:outline-none focus:border-amber-500 rounded-xl"
              />
              <Search className="absolute left-2.5 top-3 w-3.5 h-3.5 text-zinc-400" />
            </div>
            
            <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium text-left">
              Revealing <strong className="text-zinc-900 dark:text-white font-bold font-mono">{filteredProducts.length}</strong> luxurious formulations in{' '}
              <span className="text-amber-500 font-bold font-mono">{selectedCategory}</span> profile.
            </p>
          </div>

          <div className="flex items-center space-x-4 shrink-0 justify-between sm:justify-start">
            {(selectedCategory !== 'All' || searchQuery !== '' || sortBy !== 'popularity') && (
              <button 
                onClick={handleResetFilters}
                className="text-[10px] uppercase font-mono tracking-wider text-amber-500 font-bold hover:underline flex items-center space-x-1"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset Filters</span>
              </button>
            )}

            <div className="flex items-center space-x-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5 text-zinc-400" />
              <span className="text-[10px] font-mono uppercase text-zinc-400 font-semibold md:inline hidden">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-xs font-semibold text-zinc-700 dark:text-zinc-200 border-none focus:outline-none focus:ring-0 cursor-pointer"
              >
                <option value="popularity" className="bg-white dark:bg-zinc-950 text-zinc-800 dark:text-zinc-100">Highest Rating</option>
                <option value="price-asc" className="bg-white dark:bg-zinc-950 text-zinc-800 dark:text-zinc-100">Price: Low to High</option>
                <option value="price-desc" className="bg-white dark:bg-zinc-950 text-zinc-800 dark:text-zinc-100">Price: High to Low</option>
                <option value="newest" className="bg-white dark:bg-zinc-950 text-zinc-800 dark:text-zinc-100">Curator's Choices</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid Spanning Full-Width */}
        {filteredProducts.length === 0 ? (
          <div className="p-16 text-center space-y-4 rounded-3xl border border-dashed border-zinc-250 dark:border-zinc-800 bg-zinc-50/20">
            <div className="inline-block p-3 rounded-full bg-zinc-100 dark:bg-zinc-900 text-zinc-400">
              <SlidersHorizontal className="w-8 h-8" />
            </div>
            <p className="text-zinc-400 text-xs font-medium max-w-xs mx-auto">No luxurious essences found. Try adjusting options or reset filter parameters.</p>
            <button
              onClick={handleResetFilters}
              className="px-4 py-2 text-[10px] font-mono tracking-wider bg-zinc-950 dark:bg-amber-500 text-white dark:text-zinc-950 font-black rounded-lg uppercase"
            >
              Reset Search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}

      </div>

    </div>
  );
};
