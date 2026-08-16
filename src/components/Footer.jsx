import React from 'react';
import { useStore } from '../context/StoreContext';
import { Heart, BookOpen, ShieldCheck } from 'lucide-react';

export const Footer = () => {
  const { setActiveView, setIsAuthOpen, setIsCartOpen, setIsWishlistOpen } = useStore();

  const handleNavClick = (view) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4 Columns Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          
          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <button
                  onClick={() => handleNavClick('home')}
                  className="hover:text-indigo-400 transition-colors capitalize"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('about')}
                  className="hover:text-indigo-400 transition-colors capitalize"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('books')}
                  className="hover:text-indigo-400 transition-colors capitalize"
                >
                  Books
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('contact')}
                  className="hover:text-indigo-400 transition-colors capitalize"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Extra Links */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Account & Support</h3>
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <button
                  onClick={() => setIsAuthOpen(true)}
                  className="hover:text-indigo-400 transition-colors capitalize"
                >
                  My Account
                </button>
              </li>
              <li>
                <button
                  onClick={() => setIsCartOpen(true)}
                  className="hover:text-indigo-400 transition-colors capitalize"
                >
                  My Cart & Orders
                </button>
              </li>
              <li>
                <button
                  onClick={() => setIsWishlistOpen(true)}
                  className="hover:text-indigo-400 transition-colors capitalize"
                >
                  My Favorites
                </button>
              </li>
            </ul>
          </div>

          {/* Location */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Global Stores</h3>
            <ul className="space-y-2.5 text-sm font-medium">
              <li className="hover:text-indigo-400 transition-colors">United States</li>
              <li className="hover:text-indigo-400 transition-colors">Japan</li>
              <li className="hover:text-indigo-400 transition-colors">France</li>
              <li className="hover:text-indigo-400 transition-colors">Italy</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Contact Info</h3>
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <a href="tel:+855965372326" className="hover:text-indigo-400 transition-colors">
                  +855-965-372-326
                </a>
              </li>
              <li>
                <a href="mailto:phairanuth168@gmail.com" className="hover:text-indigo-400 transition-colors">
                  phairanuth168@gmail.com
                </a>
              </li>
              <li className="text-slate-400">
                Phnom Penh, Kouk Roka, 2004
              </li>
            </ul>
          </div>

        </div>

        {/* Credit Line */}
        <div className="pt-8 text-center text-xs font-semibold text-slate-400">
          Created by <span className="text-indigo-400 font-bold">Phai Ranuth</span> | All rights reserved!
        </div>

      </div>
    </footer>
  );
};
