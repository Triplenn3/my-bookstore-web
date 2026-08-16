import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { BookDetailModal } from './BookDetailModal';
import { ArrowRight, ShoppingBag, Star, BookOpen, Heart, Sparkles } from 'lucide-react';

export const HomeFeatured = () => {
  const { books, addToCart, toggleWishlist, isInWishlist, setActiveView } = useStore();
  const [detailBook, setDetailBook] = useState(null);

  // Take top 4 books as featured
  const featuredBooks = books.slice(0, 4);

  return (
    <div className="space-y-16 py-12 bg-slate-50">
      {/* Featured Books Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-indigo-50 text-indigo-700 font-bold text-xs px-3 py-1 rounded-full mb-2 uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>Trending Reads</span>
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">
              Featured <span className="text-indigo-600">Bestsellers</span>
            </h2>
          </div>
          <button
            onClick={() => {
              setActiveView('books');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-bold text-sm hover:underline cursor-pointer"
          >
            <span>Explore All Books ({books.length})</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredBooks.map(book => {
            const inWishlist = isInWishlist(book.id);
            return (
              <div
                key={book.id}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col group"
              >
                {/* Book Image */}
                <div className="relative aspect-[3/4] bg-slate-100 overflow-hidden cursor-pointer" onClick={() => setDetailBook(book)}>
                  {book.discountPercentage && book.discountPercentage > 0 && (
                    <span className="absolute top-2.5 left-2.5 bg-indigo-600 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-md shadow-xs z-10">
                      -{book.discountPercentage}% OFF
                    </span>
                  )}
                  <img
                    src={book.image}
                    alt={book.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(book.id);
                    }}
                    className={`absolute top-2.5 right-2.5 p-2 rounded-full shadow-xs transition-colors z-10 cursor-pointer ${
                      inWishlist ? 'bg-rose-50 text-rose-600' : 'bg-white/90 text-slate-600 hover:text-rose-600'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${inWishlist ? 'fill-rose-600' : ''}`} />
                  </button>
                </div>

                {/* Content */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md uppercase">
                      {book.category}
                    </span>
                    <h3
                      onClick={() => setDetailBook(book)}
                      className="font-bold text-slate-900 text-sm mt-1.5 line-clamp-1 hover:text-indigo-600 transition-colors cursor-pointer"
                    >
                      {book.title}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-1">By {book.author}</p>
                    
                    <div className="flex items-center gap-1 mt-1.5 text-amber-500 text-xs font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span>{book.rating || 4.8}</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="text-base font-black text-indigo-600">${book.price.toFixed(2)}</span>
                      {book.originalPrice && (
                        <span className="text-xs text-slate-400 line-through ml-1.5">${book.originalPrice.toFixed(2)}</span>
                      )}
                    </div>
                    <button
                      onClick={() => addToCart(book)}
                      className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-2xs transition-colors cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Story Teaser Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-2xl p-8 sm:p-12 text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-md">
          <div className="space-y-4 max-w-xl text-left">
            <div className="inline-flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-wider">
              <BookOpen className="w-4 h-4" />
              <span>About Our Bookstore</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black leading-tight">
              Curating Stories That Inspire & Fuel The Mind
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              We are an independent online bookstore dedicated to cultivating a lifelong love for reading. Explore handpicked titles, rare classics, and literary marvels shipped directly to your doorstep.
            </p>
            <button
              onClick={() => {
                setActiveView('about');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm px-6 py-3 rounded-lg shadow-xs transition-colors cursor-pointer"
            >
              <span>Learn More About Us</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 text-center shrink-0">
            <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700">
              <span className="block text-2xl font-black text-indigo-400">10,000+</span>
              <span className="text-xs text-slate-400 font-medium">Titles Available</span>
            </div>
            <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700">
              <span className="block text-2xl font-black text-indigo-400">99.8%</span>
              <span className="text-xs text-slate-400 font-medium">Satisfied Readers</span>
            </div>
            <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700">
              <span className="block text-2xl font-black text-indigo-400">24/7</span>
              <span className="text-xs text-slate-400 font-medium">Customer Support</span>
            </div>
            <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700">
              <span className="block text-2xl font-black text-indigo-400">Fast</span>
              <span className="text-xs text-slate-400 font-medium">Global Delivery</span>
            </div>
          </div>
        </div>
      </section>

      {/* Book Detail Modal */}
      {detailBook && (
        <BookDetailModal
          book={detailBook}
          onClose={() => setDetailBook(null)}
        />
      )}
    </div>
  );
};
