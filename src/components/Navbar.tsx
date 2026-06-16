import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Search, ShoppingBag, Heart, User, Sun, Moon, LogIn, Award, Menu, X, Settings2 } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { 
    currentScreen, 
    setScreen, 
    cart, 
    wishlist, 
    firebaseUser, 
    userProfile, 
    loginWithGoogle, 
    logout, 
    toggleAdminMode,
    darkMode, 
    toggleDarkMode,
    searchQuery,
    setSearchQuery
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setScreen('collection');
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-zinc-950/85 backdrop-blur-md border-b border-zinc-200/50 dark:border-zinc-800/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand */}
          <div className="flex items-center">
            <button 
              onClick={() => setScreen('home')} 
              className="flex items-center space-x-2.5 group focus:outline-none"
              id="brand-logo"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-600 via-amber-500 to-yellow-600 flex items-center justify-center shadow-lg transform group-hover:rotate-185 transition-all duration-700">
                <span className="text-white font-serif font-semibold text-lg tracking-widest mt-0.5">L</span>
              </div>
              <div className="flex flex-col text-left">
                <span className="font-serif text-lg sm:text-xl font-bold tracking-widest text-zinc-950 dark:text-amber-100 group-hover:text-amber-500 dark:group-hover:text-amber-400 transition-colors duration-300">
                  LUXURY
                </span>
                <span className="text-[9px] uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400 font-mono -mt-1 font-semibold">
                  Perfumes Elite
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => setScreen('home')}
              className={`text-sm tracking-wider uppercase font-medium transition-colors duration-200 ${currentScreen === 'home' ? 'text-amber-500 dark:text-amber-400' : 'text-zinc-600 dark:text-zinc-300 hover:text-amber-500'}`}
            >
              Home
            </button>
            <button 
              onClick={() => {
                setSearchQuery('');
                setScreen('collection');
              }}
              className={`text-sm tracking-wider uppercase font-medium transition-colors duration-200 ${currentScreen === 'collection' ? 'text-amber-500 dark:text-amber-400' : 'text-zinc-600 dark:text-zinc-300 hover:text-amber-500'}`}
            >
              Collection
            </button>
            <button 
              onClick={() => setScreen('about')}
              className={`text-sm tracking-wider uppercase font-medium transition-colors duration-200 ${currentScreen === 'about' ? 'text-amber-500 dark:text-amber-400' : 'text-zinc-600 dark:text-zinc-300 hover:text-amber-500'}`}
            >
              About
            </button>
          </div>

          {/* Desktop Search & Controls */}
          <div className="hidden md:flex items-center space-x-5">
            {/* Search Bar */}
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                placeholder="Search scents..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-48 lg:w-60 px-4 py-2 pl-9 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 placeholder-zinc-400 rounded-full text-xs transition-all duration-300 focus:outline-none focus:border-amber-500 dark:focus:border-amber-500 focus:w-56 lg:focus:w-72"
              />
              <Search className="absolute left-3.5 top-2.5 w-3.5 h-3.5 text-zinc-400" />
            </form>

            {/* Dark Mode */}
            <button 
              onClick={toggleDarkMode}
              className="p-2 mr-0.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-600 dark:text-amber-100 transition-colors duration-200"
              title="Toggle theme"
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-zinc-600" />}
            </button>

            {/* Wishlist */}
            <button 
              onClick={() => {
                setScreen('profile');
              }}
              className="p-2 relative rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-600 dark:text-zinc-300 transition-colors duration-200"
              title="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white font-mono text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-bold shadow-md animate-pulse">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Shopping Bag */}
            <button 
              onClick={() => setScreen('cart')}
              className="p-2 relative rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-600 dark:text-zinc-300 transition-colors duration-200"
              title="Shopping bag"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-yellow-600 dark:bg-amber-500 text-white font-mono text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-bold shadow-md animate-scale">
                  {cartCount}
                </span>
              )}
            </button>

            {/* User Dropdown / Auth */}
            <div className="relative">
              {firebaseUser ? (
                <div>
                  <button 
                    onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                    className="flex items-center space-x-2 p-1 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-900 focus:outline-none transition-colors border border-transparent hover:border-amber-500/20"
                  >
                    <div className="w-8 h-8 rounded-full overflow-hidden border border-amber-500/50">
                      {firebaseUser.photoURL ? (
                        <img src={firebaseUser.photoURL} alt={firebaseUser.displayName || 'User'} className="w-full h-full object-cover" referrerpolicy="no-referrer" />
                      ) : (
                        <div className="w-full h-full bg-zinc-900 dark:bg-zinc-800 flex items-center justify-center">
                          <User className="w-4 h-4 text-amber-500" />
                        </div>
                      )}
                    </div>
                  </button>

                  {profileDropdownOpen && (
                    <div className="absolute right-0 mt-2.5 w-64 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-xl py-3 text-left transition-all z-50">
                      <div className="px-4 py-2 border-b border-zinc-100 dark:border-zinc-900">
                        <p className="text-xs text-zinc-400 font-mono">Signed in as</p>
                        <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-100 truncate">{firebaseUser.displayName}</p>
                        <p className="text-xs text-zinc-500 truncate mt-0.5">{firebaseUser.email}</p>
                      </div>

                      <div className="p-1 mt-1 font-sans">
                        <button 
                          onClick={() => {
                            setProfileDropdownOpen(false);
                            setScreen('profile');
                          }}
                          className="w-full px-4 py-2.5 text-xs text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900/60 rounded-xl flex items-center space-x-2.5 text-left"
                        >
                          <User className="w-4 h-4 text-amber-500" />
                          <span>My Account Dashboard</span>
                        </button>

                        {userProfile?.isAdmin && (
                          <button 
                            onClick={() => {
                              setProfileDropdownOpen(false);
                              setScreen('admin');
                            }}
                            className="w-full px-4 py-2.5 text-xs text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900/60 rounded-xl flex items-center space-x-2.5 text-left font-medium"
                          >
                            <Settings2 className="w-4 h-4 text-pink-500" />
                            <span className="text-pink-600 dark:text-pink-400 font-semibold text-xs">Admin Panel</span>
                          </button>
                        )}

                        <div className="border-t border-zinc-100 dark:border-zinc-900 my-1"></div>

                        {/* Sandbox Admin Promote Toggle */}
                        <button 
                          onClick={async () => {
                            setProfileDropdownOpen(false);
                            await toggleAdminMode();
                          }}
                          className={`w-full px-4 py-2 text-[10px] uppercase font-mono rounded-xl flex items-center justify-between text-left ${userProfile?.isAdmin ? 'text-pink-500 bg-pink-500/10' : 'text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900'}`}
                        >
                          <span>Toggle Sandbox Admin</span>
                          <span className={`w-2 h-2 rounded-full ${userProfile?.isAdmin ? 'bg-pink-500 animate-ping' : 'bg-zinc-400'}`}></span>
                        </button>

                        <button 
                          onClick={() => {
                            setProfileDropdownOpen(false);
                            logout();
                          }}
                          className="w-full px-4 py-2 text-xs text-red-500 hover:bg-red-500/5 hover:text-red-600 dark:hover:bg-red-500/10 rounded-xl flex items-center space-x-2.5 text-left mt-1"
                        >
                          <LogIn className="w-4 h-4 rotate-180" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <button 
                  onClick={loginWithGoogle}
                  className="px-4.5 py-2 hover:border hover:border-amber-500 bg-zinc-950 dark:bg-amber-500 hover:bg-amber-600 dark:hover:bg-amber-600 text-white dark:text-zinc-950 text-xs tracking-wider uppercase font-semibold rounded-full flex items-center space-x-2 transition-all duration-300 shadow-md shadow-amber-500/10 hover:shadow-amber-500/25"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Google Sign In</span>
                </button>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-3">
            <button 
              onClick={toggleDarkMode}
              className="p-1.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-600 dark:text-amber-100"
            >
              {darkMode ? <Sun className="w-4.5 h-4.5 text-amber-400" /> : <Moon className="w-4.5 h-4.5 text-zinc-600" />}
            </button>

            <button 
              onClick={() => setScreen('cart')}
              className="p-1.5 relative text-zinc-600 dark:text-zinc-300"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-white font-mono text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-zinc-700 dark:text-zinc-250 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-md"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-zinc-200 dark:border-zinc-850 bg-white dark:bg-zinc-950 px-4 py-4 space-y-3 font-sans transition-all duration-300">
          <form onSubmit={handleSearchSubmit} className="relative w-full">
            <input
              type="text"
              placeholder="Search scents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 pl-9 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 placeholder-zinc-400 rounded-full text-xs"
            />
            <Search className="absolute left-3.5 top-2.5 w-3.5 h-3.5 text-zinc-400" />
          </form>

          <div className="space-y-1 block">
            <button 
              onClick={() => { setScreen('home'); setMobileMenuOpen(false); }}
              className={`w-full text-left px-3 py-2 text-xs tracking-widest uppercase font-medium rounded-lg ${currentScreen === 'home' ? 'bg-amber-500/10 text-amber-500 dark:text-amber-400' : 'text-zinc-600 dark:text-zinc-300'}`}
            >
              Home
            </button>
            <button 
              onClick={() => { setSearchQuery(''); setScreen('collection'); setMobileMenuOpen(false); }}
              className={`w-full text-left px-3 py-2 text-xs tracking-widest uppercase font-medium rounded-lg ${currentScreen === 'collection' ? 'bg-amber-500/10 text-amber-500 dark:text-amber-400' : 'text-zinc-600 dark:text-zinc-300'}`}
            >
              Collection
            </button>
            <button 
              onClick={() => { setScreen('about'); setMobileMenuOpen(false); }}
              className={`w-full text-left px-3 py-2 text-xs tracking-widest uppercase font-medium rounded-lg ${currentScreen === 'about' ? 'bg-amber-500/10 text-amber-500 dark:text-amber-400' : 'text-zinc-600 dark:text-zinc-300'}`}
            >
              About
            </button>
            
            {firebaseUser ? (
              <>
                <button 
                  onClick={() => { setScreen('profile'); setMobileMenuOpen(false); }}
                  className={`w-full text-left px-3 py-2 text-xs tracking-widest uppercase font-medium rounded-lg mt-2 flex items-center space-x-2 ${currentScreen === 'profile' ? 'bg-amber-500/10 text-amber-500' : 'text-zinc-600 dark:text-zinc-300'}`}
                >
                  <User className="w-4 h-4 text-amber-500" />
                  <span>My Profile</span>
                </button>

                {userProfile?.isAdmin && (
                  <button 
                    onClick={() => { setScreen('admin'); setMobileMenuOpen(false); }}
                    className={`w-full text-left px-3 py-2 text-xs tracking-widest uppercase font-semibold rounded-lg text-pink-500 flex items-center space-x-2 ${currentScreen === 'admin' ? 'bg-pink-500/10' : ''}`}
                  >
                    <Settings2 className="w-4 h-4" />
                    <span>Admin Panel</span>
                  </button>
                )}

                <button 
                  onClick={async () => {
                    await toggleAdminMode();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 text-[10px] text-zinc-400 font-mono border-t border-zinc-100 dark:border-zinc-900 mt-2 block"
                >
                  Toggle Sandbox Admin ({userProfile?.isAdmin ? 'Admin' : 'Customer'})
                </button>

                <button 
                  onClick={() => { logout(); setMobileMenuOpen(false); }}
                  className="w-full text-left px-3 py-2 text-xs tracking-widest uppercase font-semibold text-red-500 hover:bg-red-500/10 rounded-lg flex items-center space-x-2 mt-1"
                >
                  <LogIn className="w-4 h-4 rotate-180" />
                  <span>Sign Out</span>
                </button>
              </>
            ) : (
              <button 
                onClick={() => { loginWithGoogle(); setMobileMenuOpen(false); }}
                className="w-full mt-4 text-center px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-zinc-950 text-xs tracking-wider uppercase font-semibold rounded-full flex items-center justify-center space-x-2 transition-all duration-300"
              >
                <LogIn className="w-4 h-4" />
                <span>Google Sign In</span>
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
