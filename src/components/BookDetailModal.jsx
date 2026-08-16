import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { X, Heart, ShoppingBag, Star, BookOpen, Hash, Calendar, Check, Shield } from 'lucide-react';

export const BookDetailModal = ({ book, onClose }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const [quantity, setQuantity] = useState(1);
  const inWishlist = isInWishlist(book.id);

  const handleAddToCart = () => {
    addToCart(book, quantity);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-slate-100">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 rounded-lg transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Left Cover Image */}
          <div className="md:col-span-5 relative">
            <div className="relative rounded-xl overflow-hidden bg-slate-50 border border-slate-200 shadow-xs aspect-[3/4]">
              {book.discountPercentage && book.discountPercentage > 0 && (
                <span className="absolute top-3 left-3 bg-indigo-600 text-white text-xs font-black px-2.5 py-1 rounded-md shadow-xs z-10">
                  -{book.discountPercentage}% OFF
                </span>
              )}
              <img
                src={book.image}
                alt={book.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Book Details */}
          <div className="md:col-span-7 space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100">
                {book.category}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2 leading-tight">
                {book.title}
              </h2>
              <p className="text-sm font-semibold text-slate-500 mt-1">
                By <span className="text-slate-800 font-bold">{book.author}</span>
              </p>
            </div>

            {/* Rating & Stock */}
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1 text-amber-500 font-bold">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span>{book.rating}</span>
                <span className="text-slate-400 font-normal">({book.reviewCount} reviews)</span>
              </div>
              <div className="text-slate-300">•</div>
              <div className="text-emerald-600 font-bold flex items-center gap-1">
                <Check className="w-4 h-4" />
                <span>In Stock ({book.stock} available)</span>
              </div>
            </div>

            {/* Price tag */}
            <div className="flex items-baseline gap-3 pt-1">
              <span className="text-3xl font-black text-indigo-600">
                ${book.price.toFixed(2)}
              </span>
              {book.originalPrice && book.originalPrice > book.price && (
                <span className="text-base text-slate-400 line-through font-medium">
                  ${book.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            {/* Synopsis Description */}
            <div className="space-y-1">
              <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Synopsis</h4>
              <p className="text-sm text-slate-600 leading-relaxed max-h-36 overflow-y-auto pr-2">
                {book.description}
              </p>
            </div>

            {/* Book Attributes */}
            <div className="grid grid-cols-3 gap-2 bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs">
              <div>
                <span className="text-slate-400 block">Pages</span>
                <span className="font-bold text-slate-800">{book.pages || 280}</span>
              </div>
              <div>
                <span className="text-slate-400 block">Year</span>
                <span className="font-bold text-slate-800">{book.publishedYear || 2020}</span>
              </div>
              <div>
                <span className="text-slate-400 block">ISBN</span>
                <span className="font-bold text-slate-800 truncate block">{book.isbn || '978-012345'}</span>
              </div>
            </div>

            {/* Quantity & Cart Action */}
            <div className="flex items-center gap-4 pt-2">
              <div className="flex items-center border border-slate-200 rounded-lg bg-slate-50 p-1">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 rounded-md bg-white text-slate-700 font-bold shadow-2xs hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                >
                  -
                </button>
                <span className="w-10 text-center font-bold text-slate-800 text-sm">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 rounded-md bg-white text-slate-700 font-bold shadow-2xs hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg shadow-xs transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>Add To Cart</span>
              </button>

              <button
                onClick={() => toggleWishlist(book.id)}
                className={`p-3 rounded-lg border transition-colors cursor-pointer ${
                  inWishlist
                    ? 'bg-rose-50 border-rose-300 text-rose-600'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-rose-600'
                }`}
                title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <Heart className={`w-5 h-5 ${inWishlist ? 'fill-rose-600' : ''}`} />
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
