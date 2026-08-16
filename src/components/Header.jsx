import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { useAuth } from '../context/AuthContext';
import { Heart, ShoppingBag, User, ShieldCheck, Menu, X, Search, Sparkles } from 'lucide-react';

export const Header = () => {
  const {
    cartCount,
    wishlist,
    activeView,
    setActiveView,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsAuthOpen,
    setIsAdminOpen,
    searchQuery,
    setSearchQuery
  } = useStore();

  const { currentUser, hasAdminAccess, isAdmin } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSearchInput, setShowSearchInput] = useState(false);

  const handleNavClick = (view) => {
    setActiveView(view);
    setMobileMenuOpen(false);
    if (view === 'admin') {
      setIsAdminOpen(true);
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 left-0 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 z-50 shadow-sm transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2 text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight hover:opacity-90 transition-opacity"
          >
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white text-lg shadow-sm">B</div>
            <span>BookStore</span>
            <span className="text-indigo-600">.</span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold">
            <button
              onClick={() => handleNavClick('home')}
              className={`transition-colors hover:text-indigo-600 capitalize ${
                activeView === 'home' ? 'text-indigo-600 border-b-2 border-indigo-600 pb-1' : 'text-slate-600'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className={`transition-colors hover:text-indigo-600 capitalize ${
                activeView === 'about' ? 'text-indigo-600 border-b-2 border-indigo-600 pb-1' : 'text-slate-600'
              }`}
            >
              About
            </button>
            <button
              onClick={() => handleNavClick('books')}
              className={`transition-colors hover:text-indigo-600 capitalize ${
                activeView === 'books' ? 'text-indigo-600 border-b-2 border-indigo-600 pb-1' : 'text-slate-600'
              }`}
            >
              Books
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className={`transition-colors hover:text-indigo-600 capitalize ${
                activeView === 'contact' ? 'text-indigo-600 border-b-2 border-indigo-600 pb-1' : 'text-slate-600'
              }`}
            >
              Contact
            </button>

            {/* Admin Portal Nav Badge */}
            {hasAdminAccess && (
              <button
                onClick={() => {
                  setIsAdminOpen(true);
                  setActiveView('admin');
                }}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold tracking-wide transition-all ${
                  activeView === 'admin'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-900 text-white hover:bg-slate-800'
                }`}
              >
                <ShieldCheck className="w-4 h-4 text-indigo-300" />
                <span>Admin Portal</span>
                {isAdmin && <span className="bg-indigo-500 text-white text-[10px] px-1.5 py-0.2 rounded font-mono uppercase">Admin</span>}
              </button>
            )}
          </nav>

          {/* Header Action Icons */}
          <div className="flex items-center gap-3 sm:gap-4">
            
            {/* Quick Search Toggle */}
            <div className="relative">
              {showSearchInput ? (
                <div className="flex items-center bg-slate-50 rounded-full px-3 py-1.5 text-sm border border-slate-200 focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-500">
                  <Search className="w-4 h-4 text-slate-400 mr-2" />
                  <input
                    type="text"
                    placeholder="Search titles, authors..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      if (activeView !== 'books') setActiveView('books');
                    }}
                    autoFocus
                    className="bg-transparent text-slate-800 focus:outline-none w-36 sm:w-48 text-xs sm:text-sm"
                  />
                  <button
                    onClick={() => {
                      setShowSearchInput(false);
                      setSearchQuery('');
                    }}
                    className="text-slate-400 hover:text-slate-600 ml-1"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowSearchInput(true)}
                  className="p-2 text-slate-600 hover:text-indigo-600 hover:bg-slate-100 rounded-full transition-colors"
                  title="Search Books"
                >
                  <Search className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Wishlist Button */}
            <button
              onClick={() => setIsWishlistOpen(true)}
              className="relative p-2 text-slate-600 hover:text-indigo-600 hover:bg-slate-100 rounded-full transition-colors"
              title="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Shopping Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-slate-600 hover:text-indigo-600 hover:bg-slate-100 rounded-full transition-colors"
              title="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm">
                  {cartCount}
                </span>
              )}
            </button>

            {/* User Profile / Auth Button */}
            <div className="relative pl-1">
              {currentUser ? (
                <button
                  onClick={() => setIsAuthOpen(true)}
                  className="flex items-center gap-2 p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors"
                  title={`Logged in as ${currentUser.name} (${currentUser.role})`}
                >
                  {currentUser.avatar ? (
                    <img
                      src={currentUser.avatar}
                      alt={currentUser.name}
                      className="w-7 h-7 rounded-full object-cover border border-slate-300"
                    />
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-bold">
                      {currentUser.name.charAt(0)}
                    </div>
                  )}
                  <span className="hidden lg:inline-block text-xs font-bold text-slate-800 max-w-[100px] truncate pr-1">
                    {currentUser.name.split(' ')[0]}
                  </span>
                </button>
              ) : (
                <button
                  onClick={() => setIsAuthOpen(true)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 transition-colors shadow-sm"
                >
                  <User className="w-4 h-4" />
                  <span>Login</span>
                </button>
              )}
            </div>

            {/* Mobile Menu Toggler */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-700 hover:text-indigo-600 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-3 animate-fadeIn">
          <button
            onClick={() => handleNavClick('home')}
            className={`block w-full text-left py-2 px-3 rounded-lg text-base font-semibold ${
              activeView === 'home' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-700'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => handleNavClick('about')}
            className={`block w-full text-left py-2 px-3 rounded-lg text-base font-semibold ${
              activeView === 'about' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-700'
            }`}
          >
            About
          </button>
          <button
            onClick={() => handleNavClick('books')}
            className={`block w-full text-left py-2 px-3 rounded-lg text-base font-semibold ${
              activeView === 'books' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-700'
            }`}
          >
            Books Catalog
          </button>
          <button
            onClick={() => handleNavClick('contact')}
            className={`block w-full text-left py-2 px-3 rounded-lg text-base font-semibold ${
              activeView === 'contact' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-700'
            }`}
          >
            Contact Us
          </button>

          {hasAdminAccess && (
            <button
              onClick={() => {
                setIsAdminOpen(true);
                setActiveView('admin');
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 w-full py-2.5 px-3 rounded-lg text-base font-bold bg-indigo-600 text-white shadow-sm"
            >
              <ShieldCheck className="w-5 h-5" />
              <span>Admin Portal Management</span>
            </button>
          )}
        </div>
      )}
    </header>
  );
};
