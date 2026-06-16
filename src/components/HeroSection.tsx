import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ArrowRight, Sparkles, Star, Milestone } from 'lucide-react';

interface HeroSlide {
  title: string;
  tagline: string;
  description: string;
  image: string;
  badge: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    title: 'Oud Impérial',
    tagline: 'The Supreme Golden Sovereign of Scent',
    description: 'Envelop yourself in majestic Cambodian agarwood, smoldering cardamoms, and velvet tobacco leaves. An unapologetically bold statement of opulence designed for rulers.',
    image: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=1600&q=80',
    badge: 'Limited Edition'
  },
  {
    title: 'Rose de Minuit',
    tagline: 'Midnight Damask Velvet Symphony',
    description: 'A sensual floral masterpiece. Hand-harvested dark Turkish roses paired with sweet blackcurrant nectar and warm Indonesian patchouli under moonlit shadows.',
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1600&q=80',
    badge: 'Best Seller'
  },
  {
    title: 'Citrus Splendour',
    tagline: 'The Luminous Aura of Italian Coasts',
    description: 'Sun-drenched Calabrian bergamot combined with crisp sea salts, clary sage, and marine driftwoods. Experience the ultimate vibrant breeze of Mediterranean shores.',
    image: 'https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?auto=format&fit=crop&w=1600&q=80',
    badge: 'Summer Essence'
  }
];

export const HeroSection: React.FC = () => {
  const { setScreen, setSearchQuery } = useApp();
  const [currentIdx, setCurrentIdx] = useState(0);

  // Auto-switch slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[currentIdx];

  return (
    <div className="relative h-[85vh] sm:h-[90vh] bg-zinc-950 text-white overflow-hidden" id="hero-showcase">
      {/* Background Image Slider with Zoom/Fade */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/70 to-zinc-950/20 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent z-10" />
        <img
          src={slide.image}
          alt={slide.title}
          className="w-full h-full object-cover transform scale-102 transition-all duration-1000 ease-in-out select-none pointer-events-none filter brightness-[0.4]"
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-20 max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="max-w-2xl text-left space-y-6">
          
          {/* Animated Badge */}
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-amber-500/30 backdrop-blur-md animate-pulse">
            <Sparkles className="w-4.5 h-4.5 text-amber-500" />
            <span className="text-[10px] uppercase tracking-[0.25em] font-medium font-mono text-amber-400">
              {slide.badge}
            </span>
          </div>

          {/* Scent Title */}
          <h1 className="font-serif text-4xl sm:text-6xl font-extrabold tracking-tight leading-none text-white dark:text-zinc-100">
            {slide.title}
          </h1>

          {/* Tagline */}
          <p className="font-sans text-amber-500 text-lg sm:text-2xl font-light italic leading-relaxed tracking-wide">
            {slide.tagline}
          </p>

          {/* Description */}
          <p className="text-zinc-300 font-sans text-sm sm:text-base leading-relaxed tracking-wide font-normal max-w-xl">
            {slide.description}
          </p>

          {/* Action Call buttons */}
          <div className="pt-4 flex flex-wrap items-center gap-4">
            <button
              onClick={() => {
                setSearchQuery('');
                setScreen('collection');
              }}
              className="px-8 py-4 bg-gradient-to-r from-yellow-600 via-amber-500 to-yellow-600 hover:from-amber-600 hover:to-amber-500 text-zinc-950 text-xs tracking-[0.2em] uppercase font-bold rounded-full transition-all duration-300 shadow-xl shadow-amber-500/20 flex items-center space-x-2 group"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
            </button>

            <button
              onClick={() => setScreen('about')}
              className="px-8 py-4 bg-zinc-900/60 border border-zinc-700/80 hover:bg-zinc-800/80 backdrop-blur-md hover:border-amber-500/60 text-white text-xs tracking-[0.2em] uppercase font-bold rounded-full transition-all duration-300"
            >
              Our History
            </button>
          </div>

        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute right-8 bottom-12 z-30 flex items-center space-x-2.5">
        {HERO_SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIdx(idx)}
            className={`h-1.5 rounded-full transition-all duration-500 ${currentIdx === idx ? 'w-8 bg-amber-500' : 'w-2 bg-zinc-650 hover:bg-zinc-500'}`}
          />
        ))}
      </div>

      {/* Micro Floating Pillars Stats */}
      <div className="absolute left-8 bottom-12 z-30 hidden lg:flex items-center space-x-8 font-mono text-[10px] text-zinc-400">
        <div className="flex items-center space-x-2.5">
          <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
          <span>4.9 AVERAGE RATING</span>
        </div>
        <div className="w-px h-4 bg-zinc-800" />
        <div>
          <span>100% INGREDIENT TRANSPARENCY</span>
        </div>
      </div>
    </div>
  );
};
