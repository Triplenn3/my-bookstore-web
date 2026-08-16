import React from 'react';
import { useStore } from '../context/StoreContext';
import { ArrowRight, BookOpen, Star, Sparkles, TrendingUp } from 'lucide-react';

export const Hero = () => {
  const { setActiveView } = useStore();

  const navigateToPage = (view) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-slate-100/70 via-slate-50 to-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Content Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Top Tagline Pill */}
            <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 text-indigo-700 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold tracking-wide shadow-2xs">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <span>Over 10,000+ Bestsellers & Curated Classics</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.15]">
              Find Your Next <br className="hidden sm:block" />
              <span className="text-indigo-600 underline decoration-indigo-200 underline-offset-8">
                Favorite Book
              </span>
            </h1>

            {/* Sub-heading */}
            <h2 className="text-xl sm:text-2xl font-bold text-slate-700 leading-snug">
              Explore our vast collection of books and discover your next great read
            </h2>

            {/* Paragraph Body */}
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl">
              Discover a world of stories at our online bookstore. From timeless classics to contemporary bestsellers, we have something for every reader. Explore our vast collection and find your next great read today!
            </p>

            {/* CTA Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={() => navigateToPage('books')}
                className="inline-flex items-center gap-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base px-8 py-3.5 rounded-xl shadow-md transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={() => navigateToPage('about')}
                className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-800 font-bold text-base px-6 py-3.5 rounded-xl border border-slate-200 shadow-xs transition-all cursor-pointer"
              >
                <BookOpen className="w-5 h-5 text-indigo-600" />
                <span>Our Story</span>
              </button>
            </div>

            {/* Rating & User Trust Pill */}
            <div className="pt-6 border-t border-slate-200/80 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-1.5">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="text-sm font-extrabold text-slate-900">4.9 / 5</span>
              </div>
              <div className="text-sm text-slate-500 font-medium">
                Trusted by <strong className="text-slate-900">12,000+</strong> avid readers worldwide
              </div>
            </div>

          </div>

          {/* Right Visual Image Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Background Accent Frame */}
              <div className="absolute -inset-4 bg-slate-900/10 rounded-3xl transform rotate-2 blur-xs"></div>

              {/* Main Image Container */}
              <div className="relative bg-white p-3 rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=1000"
                  alt="Cozy library bookstore reading corner"
                  className="w-full h-[420px] object-cover rounded-xl transform hover:scale-102 transition-transform duration-500"
                />

                {/* Floating Highlight Card */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-4 rounded-xl border border-slate-200 shadow-lg flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600">Weekly Special</span>
                    <h4 className="text-sm font-bold text-slate-900">Up to 20% OFF Select Hardcovers</h4>
                  </div>
                  <div className="bg-indigo-50 p-2 rounded-lg text-indigo-600">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
