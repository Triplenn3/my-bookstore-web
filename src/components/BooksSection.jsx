import React, { useState, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { BookDetailModal } from './BookDetailModal';
import { Heart, ShoppingBag, Eye, Star, Search, Sparkles, Tag } from 'lucide-react';

export const BooksSection = () => {
  const {
    books,
    addToCart,
    toggleWishlist,
    isInWishlist,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery
  } = useStore();

  const [detailBook, setDetailBook] = useState(null);
  const [onlyDiscounted, setOnlyDiscounted] = useState(false);

  // Extract unique categories
  const categories = useMemo(() => {
    const set = new Set();
    books.forEach(b => {
      if (b.category) set.add(b.category);
    });
    return ['All', ...Array.from(set)];
  }, [books]);

  // Filtered books
  const filteredBooks = useMemo(() => {
    return books.filter(b => {
      const matchesCategory = selectedCategory === 'All' || b.category === selectedCategory;
      const matchesSearch =
        b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDiscount = !onlyDiscounted || (b.discountPercentage && b.discountPercentage > 0);
      return matchesCategory && matchesSearch && matchesDiscount;
    });
  }, [books, selectedCategory, searchQuery, onlyDiscounted]);

  return (
    <section id="books" className="py-20 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 bg-indigo-50 text-indigo-700 font-bold text-xs px-3 py-1 rounded-full mb-3 uppercase tracking-wider shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span>Handpicked Literary Collections</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Latest <span className="text-indigo-600">Books</span>
          </h2>
          <div className="w-16 h-1 bg-indigo-600 mx-auto mt-3 rounded-full"></div>
        </div>

        {/* Filter Bar & Categories */}
        <div className="space-y-6 mb-10">
          
          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none justify-start lg:justify-center">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-white text-slate-600 hover:bg-slate-100 hover:text-indigo-600 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sub Filter Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
            
            {/* Search Input */}
            <div className="relative flex-1 min-w-[240px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by title, author, or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 text-slate-800 text-sm pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
              />
            </div>

            {/* Discounted Only Checkbox */}
            <label className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlyDiscounted}
                onChange={(e) => setOnlyDiscounted(e.target.checked)}
                className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300"
              />
              <Tag className="w-4 h-4 text-indigo-600" />
              <span>Show Discounted Books Only</span>
            </label>

            {/* Total Results Count */}
            <div className="text-xs font-semibold text-slate-500">
              Showing <strong className="text-slate-900">{filteredBooks.length}</strong> books
            </div>

          </div>

        </div>

        {/* Books Grid */}
        {filteredBooks.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 max-w-lg mx-auto space-y-4 shadow-xs">
            <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-800">No books found</h3>
            <p className="text-sm text-slate-500">
              Try adjusting your search terms or category filter to find what you're looking for.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
                setOnlyDiscounted(false);
              }}
              className="inline-block bg-indigo-600 text-white text-xs font-bold px-6 py-2.5 rounded-lg shadow-xs hover:bg-indigo-700 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBooks.map(book => {
              const inWishlist = isInWishlist(book.id);
              return (
                <div
                  key={book.id}
                  className="group bg-white rounded-xl border border-slate-200 shadow-xs hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col relative"
                >
                  
                  {/* Discount Badge */}
                  {book.discountPercentage && book.discountPercentage > 0 && (
                    <div className="absolute top-3 left-3 bg-indigo-600 text-white text-xs font-extrabold px-3 py-1 rounded-md z-10 shadow-xs">
                      -{book.discountPercentage}%
                    </div>
                  )}

                  {/* Top Book Cover Image Container */}
                  <div className="relative pt-6 px-6 pb-2 text-center bg-slate-50/60 overflow-hidden group">
                    <img
                      src={book.image}
                      alt={book.title}
                      className="h-64 w-full object-contain mx-auto transform group-hover:scale-105 transition-transform duration-300 drop-shadow-xs"
                    />

                    {/* Hover Action Buttons Bar */}
                    <div className="absolute bottom-0 left-0 right-0 bg-slate-900/90 backdrop-blur-xs flex items-center justify-around py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      
                      {/* Wishlist Button */}
                      <button
                        onClick={() => toggleWishlist(book.id)}
                        className={`p-2 rounded-full transition-colors ${
                          inWishlist ? 'text-rose-500 bg-white' : 'text-white hover:text-rose-400'
                        }`}
                        title="Add to Wishlist"
                      >
                        <Heart className={`w-5 h-5 ${inWishlist ? 'fill-rose-500' : ''}`} />
                      </button>

                      {/* Add to Cart Button */}
                      <button
                        onClick={() => addToCart(book)}
                        className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2 rounded-lg transition-colors shadow-xs"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        <span>Add To Cart</span>
                      </button>

                      {/* Quick View Button */}
                      <button
                        onClick={() => setDetailBook(book)}
                        className="p-2 text-white hover:text-indigo-300 transition-colors"
                        title="Quick View"
                      >
                        <Eye className="w-5 h-5" />
                      </button>

                    </div>
                  </div>

                  {/* Book Info Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex items-center justify-between text-xs text-slate-400 font-semibold mb-1">
                        <span className="uppercase text-[10px] font-bold tracking-wider text-slate-500">{book.category}</span>
                        <div className="flex items-center gap-1 text-amber-500 font-bold">
                          <Star className="w-3.5 h-3.5 fill-amber-400" />
                          <span>{book.rating}</span>
                        </div>
                      </div>

                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1">
                        {book.title}
                      </h3>
                      
                      <p className="text-xs font-semibold text-slate-500 mt-1">
                        By {book.author}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-black text-slate-900">
                          ${book.price.toFixed(2)}
                        </span>
                        {book.originalPrice && book.originalPrice > book.price && (
                          <span className="text-xs text-slate-400 line-through font-medium">
                            ${book.originalPrice.toFixed(2)}
                          </span>
                        )}
                      </div>

                      <button
                        onClick={() => setDetailBook(book)}
                        className="text-xs font-bold text-indigo-600 hover:text-indigo-800 hover:underline cursor-pointer"
                      >
                        Details &rarr;
                      </button>
                    </div>

                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* Book Detail Modal */}
      {detailBook && (
        <BookDetailModal
          book={detailBook}
          onClose={() => setDetailBook(null)}
        />
      )}
    </section>
  );
};
