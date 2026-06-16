import React, { useState } from 'react';
import { useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProductCard } from './components/ProductCard';
import { CollectionPage } from './components/CollectionPage';
import { ProductDetails } from './components/ProductDetails';
import { AboutUs } from './components/AboutUs';
import { ShoppingCartPage } from './components/ShoppingCartPage';
import { CheckoutPage } from './components/CheckoutPage';
import { UserDashboard } from './components/UserDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { 
  Star, 
  MapPin, 
  Mail, 
  Instagram, 
  Facebook, 
  Twitter, 
  Sparkles, 
  Send 
} from 'lucide-react';

export default function App() {
  const { currentScreen: screen, setScreen, products, darkMode } = useApp();
  const theme = darkMode ? 'dark' : 'light';

  // Highlighted collections filters
  const featuredPerfumes = products.filter((p) => p.isFeatured).slice(0, 4);
  const bestSellers = products.filter((p) => p.isBestseller).slice(0, 4);

  // Testimonial rotator state
  const testimonials = [
    {
      quote: "The Oud Absolu Decanter is a true sensory masterpiece. Sillage is majestic, invoking ancient cedar winds. Truly high-end custom extraction of botanical oils.",
      author: "Juliana V.",
      title: "Paris Scent Enthusiast",
      stars: 5
    },
    {
      quote: "Absolute gold standard of service. Hand-packed in stunning custom black decanters with fast secure deliveries. Velvet Wood behaves phenomenally.",
      author: "Marcus Aurelius K.",
      title: "Luxury Collector",
      stars: 5
    },
    {
      quote: "I bought Persian Rose travel sizes, and the dry-down is magnificent. Vegan denatured alcohol is kind to sensitive skins.",
      author: "Sophia R.",
      title: "Fragrance Formulator",
      stars: 5
    }
  ];

  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Home Page newsletter
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterMessage, setNewsletterMessage] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim() === '') return;
    setNewsletterMessage('Perfect! You have joined the Luxury Perfumes olfactory mailing register.');
    setNewsletterEmail('');
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-350 ${theme === 'dark' ? 'bg-black text-zinc-100 dark' : 'bg-white text-zinc-800'}`}>
      
      {/* Sticky Top Header Navigation */}
      <Navbar />

      {/* Primary viewport stage portal */}
      <main className="flex-1 pb-16">
        
        {screen === 'home' && (
          <div className="space-y-24 animate-fade">
            
            {/* 1. Premium Carousel Hero Parallax */}
            <HeroSection />

            {/* 2. Curated Discoveries (Featured) */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between border-b border-zinc-100 dark:border-zinc-900 pb-4 gap-2">
                <div>
                  <span className="text-[10px] tracking-[0.2em] font-mono text-amber-500 uppercase font-bold">Curated Discoveries</span>
                  <h2 className="font-serif text-2xl sm:text-3.5xl font-extrabold text-zinc-900 dark:text-gray-100 mt-1">
                    Featured Fragrance Curation
                  </h2>
                </div>
                <button 
                  onClick={() => setScreen('collection')} 
                  className="text-xs font-semibold text-amber-505 text-amber-500 uppercase tracking-widest hover:underline"
                >
                  Explore Complete Collection
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {featuredPerfumes.map((prod) => (
                  <ProductCard key={prod.id} product={prod} />
                ))}
              </div>
            </section>

            {/* 3. Aesthetic Parallax Mid-Banner (Luxury crafting quote) */}
            <section className="relative h-80 bg-zinc-950 flex items-center justify-center text-center overflow-hidden">
              <div className="absolute inset-0 bg-black/60 z-10" />
              <img 
                src="https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1500&q=80" 
                alt="Scent mist"
                className="absolute inset-0 w-full h-full object-cover filter brightness-[0.4] select-none pointer-events-none scale-102"
              />
              <div className="relative z-20 max-w-xl mx-auto px-4 text-white space-y-4">
                <p className="text-[10px] uppercase font-mono tracking-[0.3em] text-amber-400 font-bold">Absolute Premium Extraction</p>
                <h3 className="font-serif text-xl sm:text-3xl font-extrabold leading-snug">"Scent is the most intense form of memory"</h3>
                <p className="text-xs text-zinc-400 font-sans tracking-wide">— Manoir de Pierre, Perfumer Nose</p>
              </div>
            </section>

            {/* 4. Best Seller row */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between border-b border-zinc-100 dark:border-zinc-900 pb-4 gap-3">
                <div>
                  <span className="text-[10px] tracking-[0.2em] font-mono text-amber-500 uppercase font-bold">Vetted Favorites</span>
                  <h2 className="font-serif text-2xl sm:text-3.5xl font-extrabold text-zinc-900 dark:text-gray-100 mt-1">
                    Luxury Best Sellers list
                  </h2>
                </div>
                <button 
                  onClick={() => setScreen('collection')} 
                  className="text-xs font-semibold text-amber-500 uppercase tracking-widest hover:underline"
                >
                  See All Luxury Perfumes
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {bestSellers.map((prod) => (
                  <ProductCard key={prod.id} product={prod} />
                ))}
              </div>
            </section>

            {/* 5. Luxury Testimonial Quote Carousel */}
            <section className="bg-zinc-950 dark:bg-black/95 py-16 border-t border-b border-zinc-900 dark:border-zinc-900/80">
              <div className="max-w-3xl mx-auto px-4 text-center space-y-6">
                <span className="text-[10px] tracking-widest font-mono text-amber-500 uppercase font-bold bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/10">
                  Client Diaries
                </span>
                
                <p className="font-serif text-lg sm:text-xl italic text-zinc-300 dark:text-zinc-200 leading-relaxed font-normal max-w-xl mx-auto">
                  "{testimonials[activeTestimonial].quote}"
                </p>

                <div className="space-y-1">
                  <div className="flex justify-center items-center text-amber-500 mb-1">
                    {[...Array(testimonials[activeTestimonial].stars)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-white">
                    {testimonials[activeTestimonial].author}
                  </h4>
                  <p className="text-[9px] text-zinc-400 font-mono tracking-wider">
                    {testimonials[activeTestimonial].title}
                  </p>
                </div>

                {/* Dot selectors */}
                <div className="flex justify-center space-x-2 pt-2">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveTestimonial(i)}
                      className={`w-2 h-2 rounded-full transition-all ${activeTestimonial === i ? 'bg-amber-500 w-5' : 'bg-zinc-700 dark:bg-zinc-800'}`}
                    />
                  ))}
                </div>
              </div>
            </section>

            {/* 6. Newsletter Subscription Card */}
            <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="p-8 sm:p-12 rounded-3xl bg-zinc-950 border border-zinc-900 text-left relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 text-amber-500/5 select-none pointer-events-none">
                  <Sparkles className="w-48 h-48 animate-spin" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center relative z-10">
                  <div className="space-y-3">
                    <span className="text-[9px] tracking-widest font-mono text-amber-400 uppercase font-bold">Olfactory Register</span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-white">Join our scent circle</h3>
                    <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
                      Register to leverage seasonal olfactory releases, custom formulation events, and early collector inventory discounts.
                    </p>
                  </div>

                  <form onSubmit={handleNewsletterSubmit} className="space-y-4">
                    <div className="flex items-center space-x-2.5">
                      <input
                        type="email"
                        placeholder="your.email@luxury.com"
                        value={newsletterEmail}
                        onChange={(e) => setNewsletterEmail(e.target.value)}
                        className="flex-1 text-xs p-3.5 bg-zinc-900 border border-zinc-800 text-white focus:outline-none focus:border-amber-500 rounded-xl"
                        required
                      />
                      <button
                        type="submit"
                        className="px-5 h-12 bg-gradient-to-r from-yellow-600 via-amber-500 to-yellow-600 hover:from-amber-600 hover:to-amber-500 text-zinc-950 text-xs tracking-wider uppercase font-bold rounded-xl flex items-center space-x-1.5"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Register</span>
                      </button>
                    </div>
                    {newsletterMessage && (
                      <p className="text-[10px] text-amber-400 font-medium">{newsletterMessage}</p>
                    )}
                  </form>
                </div>
              </div>
            </section>

          </div>
        )}

        {screen === 'collection' && <CollectionPage />}
        {screen === 'details' && <ProductDetails />}
        {screen === 'about' && <AboutUs />}
        {screen === 'cart' && <ShoppingCartPage />}
        {screen === 'checkout' && <CheckoutPage />}
        {screen === 'profile' && <UserDashboard />}
        {screen === 'admin' && <AdminDashboard />}

      </main>

      {/* Persistant Global Brand Footer */}
      <footer className="bg-zinc-950 text-zinc-400 border-t border-zinc-900 pt-16 pb-12 text-left font-sans text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Box 1: Brand Info */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-bold text-white tracking-wide">LUXURY PERFUMES</h3>
            <p className="leading-relaxed text-zinc-400 text-[11px]">
              Sourcing absolute premium oud, wood, floral, and oriental sensory compositions. Hand-cased in elegant bespoke physical decanters built for international delivery.
            </p>
            <div className="flex items-center space-x-3.5 pt-2">
              <a href="#" className="p-2 bg-zinc-900 hover:bg-zinc-800 text-amber-500 rounded-full transition">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-zinc-900 hover:bg-zinc-800 text-amber-500 rounded-full transition">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-zinc-900 hover:bg-zinc-800 text-amber-500 rounded-full transition">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Box 2: Explorer links */}
          <div className="space-y-4">
            <h4 className="font-bold text-xs uppercase tracking-wider text-white">Fragrance Hub</h4>
            <ul className="space-y-2 font-medium">
              <li>
                <button onClick={() => setScreen('collection')} className="hover:text-amber-500">
                  The Scent Collection
                </button>
              </li>
              <li>
                <button onClick={() => setScreen('about')} className="hover:text-amber-500">
                  The Brand Story
                </button>
              </li>
              <li>
                <button onClick={() => setScreen('profile')} className="hover:text-amber-500">
                  Delivery Tracking
                </button>
              </li>
              <li>
                <button onClick={() => setScreen('cart')} className="hover:text-amber-500">
                  Shopping Bag
                </button>
              </li>
            </ul>
          </div>

          {/* Box 3: Sensory Families */}
          <div className="space-y-4">
            <h4 className="font-bold text-xs uppercase tracking-wider text-white">Olfactory Families</h4>
            <ul className="space-y-2">
              <li><span className="hover:text-amber-500 cursor-pointer">Royal Cambodian Oud</span></li>
              <li><span className="hover:text-amber-500 cursor-pointer">Damask Floral Accords</span></li>
              <li><span className="hover:text-amber-500 cursor-pointer">Sensual Musky Woods</span></li>
              <li><span className="hover:text-amber-500 cursor-pointer">Mediterranean Vetiver Fresh</span></li>
            </ul>
          </div>

          {/* Box 4: Boutique Location coordinates */}
          <div className="space-y-4">
            <h4 className="font-bold text-xs uppercase tracking-wider text-white">Boutique Chambers</h4>
            <div className="space-y-3.5 text-zinc-400">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4.5 h-4.5 text-amber-500 shrink-0" />
                <span className="text-[11px] leading-relaxed">
                  518 Park Avenue, Suite 12B<br />
                  Manhattan, New York - NY 10022
                </span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Mail className="w-4.5 h-4.5 text-amber-500 shrink-0" />
                <span className="font-mono text-[11px]">concierge@luxuryperfumes.com</span>
              </div>
            </div>
          </div>

        </div>

        {/* Outer credit line */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-7 border-t border-zinc-900 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[10px] text-zinc-500 font-mono">
          <p>© {new Date().getFullYear()} Luxury Perfumes Corp. Crafted for fine-scent enthusiasts.</p>
          <div className="flex items-center space-x-4">
            <a href="#" className="hover:text-white">Security Terms</a>
            <a href="#" className="hover:text-white">Olfactory Privacy Policies</a>
            <a href="#" className="hover:text-white">WCAG Accessibility Guides</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
