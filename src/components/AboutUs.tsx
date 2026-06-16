import React from 'react';
import { Award, ShieldCheck, Heart, Sparkles, Star, Globe } from 'lucide-react';

export const AboutUs: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 font-sans text-left space-y-20" id="about-us-narrative">
      
      {/* Luxury Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden h-96 bg-zinc-950 flex items-center justify-center text-center">
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/65 to-zinc-950/15 z-10" />
        <img
          src="https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=1500&q=80"
          alt="Luxury ingredients crafting"
          className="w-full h-full object-cover filter brightness-[0.3] select-none pointer-events-none"
        />
        <div className="relative z-20 max-w-xl mx-auto space-y-4 px-4 text-white">
          <div className="inline-flex p-2 bg-amber-500/10 border border-amber-500/20 rounded-full text-amber-500">
            <Sparkles className="w-5 h-5 animate-spin" />
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold tracking-tight">Our Scented Legacy</h1>
          <p className="font-serif italic text-amber-500 text-sm sm:text-lg font-light">Crafting absolute sensory perfection since 1994.</p>
        </div>
      </div>

      {/* Brand Narrative Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-zinc-150">Company Story</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-350 leading-relaxed font-normal">
            Welcome to the sensory world of <strong className="text-amber-500 font-semibold font-serif">Luxury Perfumes</strong>. Our journey began in Paris, France as a boutique, small-scale botanical extraction lab dedicated to reviving ancient Arabian perfume formulations.
          </p>
          <p className="text-sm text-zinc-600 dark:text-zinc-350 leading-relaxed font-normal">
            By sourcing unmatched Damask Rose fields in Isparta, raw oud agarwoods in Cambodia, and royal white jasmines in Mysore, we hand-craft deep, concentrated fragrance extraits. Our scents do not merely mask the air; they paint long-lasting, invisible, memory-anchored portraits.
          </p>
        </div>
        <div className="relative rounded-2xl overflow-hidden h-80 bg-zinc-100 border border-zinc-200/50 dark:border-zinc-800/80">
          <img
            src="https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80"
            alt="Perfume bottle layout"
            className="w-full h-full object-cover select-none pointer-events-none"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Mission & Vision Statements */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Mission Card */}
        <div className="p-8 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/40 dark:border-zinc-850 space-y-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500">
            <Globe className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-xl font-bold text-zinc-900 dark:text-zinc-150">Our Mission</h3>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-350 leading-relaxed">
            Delivering the world’s most opulent olfactory experiences while holding true to our strict 100% natural, sugarcane-alcohol base purity formulas, keeping sustainability at the forefront of scent extraction.
          </p>
        </div>

        {/* Vision Card */}
        <div className="p-8 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/40 dark:border-zinc-850 space-y-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-xl font-bold text-zinc-900 dark:text-zinc-150">Our Vision</h3>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-350 leading-relaxed">
            To set the international benchmark for premium fine-fragrance e-commerce. We fuse high-security technological client state engines with luxurious artisan sillage.
          </p>
        </div>

      </div>

      {/* Brand achievements milestones */}
      <div className="space-y-8 bg-zinc-50 dark:bg-zinc-900/10 py-10 px-8 rounded-3xl border border-zinc-200/30 dark:border-zinc-900">
        <h3 className="font-serif text-2xl font-bold text-zinc-900 dark:text-zinc-150 text-center">Insignia of Quality</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          <div className="space-y-2">
            <div className="text-3xl font-serif font-extrabold text-amber-500">30+</div>
            <div className="font-bold text-xs uppercase tracking-wider text-zinc-800 dark:text-zinc-200">Years Experience</div>
            <p className="text-[10px] text-zinc-400">Generations of master botanical extraction specialists.</p>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-serif font-extrabold text-amber-500">100%</div>
            <div className="font-bold text-xs uppercase tracking-wider text-zinc-800 dark:text-zinc-200">Ethic Sourcing</div>
            <p className="text-[10px] text-zinc-400">Direct trade and support for rural flower picking villages.</p>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-serif font-extrabold text-amber-500">14k+</div>
            <div className="font-bold text-xs uppercase tracking-wider text-zinc-800 dark:text-zinc-200">Luxury Collectors</div>
            <p className="text-[10px] text-zinc-400">Vetted scent enthusiasts across 60 global nations.</p>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-serif font-extrabold text-amber-500">12+</div>
            <div className="font-bold text-xs uppercase tracking-wider text-zinc-800 dark:text-zinc-200">Fragrance Awards</div>
            <p className="text-[10px] text-zinc-400">Lauded by international perfume academies.</p>
          </div>
        </div>
      </div>

      {/* Royal Scent Creators (Vetted Artisans) */}
      <div className="space-y-12">
        <div className="space-y-2">
          <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-zinc-150 text-center">Our Scent Alchemists</h3>
          <p className="text-xs text-zinc-400 text-center uppercase tracking-widest font-mono">Meet the master noses responsible for mixing gold</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          
          {/* Member 1 */}
          <div className="space-y-4 text-center">
            <div className="aspect-square w-full rounded-2xl overflow-hidden bg-zinc-100 border border-zinc-200/50 dark:border-zinc-800">
              <img
                src="https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?auto=format&fit=crop&w=650&q=80"
                alt="Master Nose Pierre"
                className="w-full h-full object-cover filter saturate-[0.1] hover:saturate-100 transition-all duration-500 object-center"
              />
            </div>
            <div>
              <p className="font-serif text-base font-bold text-zinc-900 dark:text-zinc-200">Manoir de Pierre</p>
              <p className="text-[10px] text-amber-500 uppercase font-mono tracking-widest mt-0.5">Chief Master Nose & Alchemist</p>
            </div>
          </div>

          {/* Member 2 */}
          <div className="space-y-4 text-center">
            <div className="aspect-square w-full rounded-2xl overflow-hidden bg-zinc-100 border border-zinc-200/50 dark:border-zinc-800">
              <img
                src="https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=650&q=80"
                alt="Formulator Sophia"
                className="w-full h-full object-cover filter saturate-[0.1] hover:saturate-100 transition-all duration-500 object-center"
              />
            </div>
            <div>
              <p className="font-serif text-base font-bold text-zinc-900 dark:text-zinc-200">Sophia Sterling</p>
              <p className="text-[10px] text-amber-500 uppercase font-mono tracking-widest mt-0.5">Director of Olfactory Sourcing</p>
            </div>
          </div>

          {/* Member 3 */}
          <div className="space-y-4 text-center">
            <div className="aspect-square w-full rounded-2xl overflow-hidden bg-zinc-100 border border-zinc-200/50 dark:border-zinc-800">
              <img
                src="https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&w=650&q=80"
                alt="Designer Christian"
                className="w-full h-full object-cover filter saturate-[0.1] hover:saturate-100 transition-all duration-500 object-center"
              />
            </div>
            <div>
              <p className="font-serif text-base font-bold text-zinc-900 dark:text-zinc-200">Christian DuPont</p>
              <p className="text-[10px] text-amber-500 uppercase font-mono tracking-widest mt-0.5">Art Director & Decanter Designer</p>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};
