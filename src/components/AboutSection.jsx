import React from 'react';
import { useStore } from '../context/StoreContext';
import { Award, BookOpen, Users, CheckCircle } from 'lucide-react';

export const AboutSection = () => {
  const { setActiveView } = useStore();

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            About <span className="text-indigo-600">Us</span>
          </h2>
          <div className="w-16 h-1 bg-indigo-600 mx-auto mt-3 rounded-full"></div>
        </div>

        {/* Row Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Image Container */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200 group">
              <img
                src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=1000"
                alt="Bookstore library shelves"
                className="w-full h-[400px] sm:h-[480px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-md uppercase tracking-wider shadow-2xs">
                  Est. 2024
                </span>
                <h4 className="text-xl font-bold mt-2 text-white">Curating Stories That Inspire Mind and Soul</h4>
              </div>
            </div>
          </div>

          {/* Content Container */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-snug">
              Why Choose Our Bookstore?
            </h3>

            <p className="text-slate-600 text-base leading-relaxed">
              Finding your next favorite book should be an effortless and inspiring experience. We offer a massive, diverse inventory of titles ranging from the latest bestsellers and academic textbooks to rare editions, all organized seamlessly so you can find exactly what you need in seconds.
            </p>

            <p className="text-slate-600 text-base leading-relaxed">
              With competitive pricing, fast and reliable shipping, and a secure shopping experience, we bring the joy of reading straight to your doorstep. Explore our collection today and discover why thousands of readers trust us for their literary adventures.
            </p>

            {/* Feature Highlights Grid */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="flex items-center gap-3 p-3 bg-indigo-50/50 rounded-xl border border-indigo-100">
                <CheckCircle className="w-5 h-5 text-indigo-600 shrink-0" />
                <span className="text-sm font-bold text-slate-800">100% Authentic Books</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-indigo-50/50 rounded-xl border border-indigo-100">
                <CheckCircle className="w-5 h-5 text-indigo-600 shrink-0" />
                <span className="text-sm font-bold text-slate-800">Worldwide Shipping</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-indigo-50/50 rounded-xl border border-indigo-100">
                <CheckCircle className="w-5 h-5 text-indigo-600 shrink-0" />
                <span className="text-sm font-bold text-slate-800">24/7 Dedicated Support</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-indigo-50/50 rounded-xl border border-indigo-100">
                <CheckCircle className="w-5 h-5 text-indigo-600 shrink-0" />
                <span className="text-sm font-bold text-slate-800">Secure Checkout</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => {
                  setActiveView('books');
                  const el = document.getElementById('books');
                  if (el) {
                    const yOffset = -80;
                    const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
                    window.scrollTo({ top: y, behavior: 'smooth' });
                  }
                }}
                className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base px-8 py-3.5 rounded-xl shadow-xs transition-colors cursor-pointer"
              >
                Explore Books Catalog
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
