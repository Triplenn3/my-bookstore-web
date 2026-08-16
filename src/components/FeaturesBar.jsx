import React from 'react';
import { useStore } from '../context/StoreContext';
import { Truck, RefreshCw, Gift, ShieldCheck } from 'lucide-react';

export const FeaturesBar = () => {
  const { setActiveView } = useStore();

  const handleFeatureClick = (targetSection) => {
    setActiveView(targetSection);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const features = [
    {
      icon: <Truck className="w-6 h-6 text-indigo-600" />,
      title: 'Free Delivery',
      subtitle: 'On all orders above $25',
      target: 'books'
    },
    {
      icon: <RefreshCw className="w-6 h-6 text-indigo-600" />,
      title: '7 Days Returns',
      subtitle: '100% money back guarantee',
      target: 'about'
    },
    {
      icon: <Gift className="w-6 h-6 text-indigo-600" />,
      title: 'Offer & Gifts',
      subtitle: 'Surprise rewards on orders',
      target: 'books'
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-indigo-600" />,
      title: 'Secure Payment',
      subtitle: 'Protected by encrypted SSL',
      target: 'contact'
    }
  ];

  return (
    <section className="bg-slate-100/60 border-y border-slate-200 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => (
            <div
              key={idx}
              onClick={() => handleFeatureClick(feat.target)}
              className="flex items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-xs hover:border-indigo-300 hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="p-3 bg-indigo-50 group-hover:bg-indigo-600 group-hover:text-white rounded-lg shrink-0 transition-colors">
                {React.cloneElement(feat.icon, {
                  className: 'w-6 h-6 text-indigo-600 group-hover:text-white transition-colors'
                })}
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 leading-snug group-hover:text-indigo-600 transition-colors">
                  {feat.title}
                </h3>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  {feat.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
