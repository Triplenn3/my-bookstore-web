import React from 'react';
import { AuthProvider } from './context/AuthContext';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FeaturesBar } from './components/FeaturesBar';
import { HomeFeatured } from './components/HomeFeatured';
import { AboutSection } from './components/AboutSection';
import { BooksSection } from './components/BooksSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CartModal } from './components/CartModal';
import { WishlistModal } from './components/WishlistModal';
import { AuthModal } from './components/AuthModal';
import { AdminPortal } from './components/AdminPortal';
import { NotificationToast } from './components/NotificationToast';

const AppContent = () => {
  const { activeView } = useStore();

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 selection:bg-indigo-600 selection:text-white font-sans">
      {/* Top Sticky Header */}
      <Header />

      {/* Main Content Pages */}
      <main className="flex-1">
        {activeView === 'home' && (
          <div>
            <Hero />
            <FeaturesBar />
            <HomeFeatured />
          </div>
        )}

        {activeView === 'about' && (
          <div>
            <AboutSection />
            <FeaturesBar />
          </div>
        )}

        {activeView === 'books' && (
          <div>
            <BooksSection />
          </div>
        )}

        {activeView === 'contact' && (
          <div>
            <ContactSection />
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Global Modals & Drawers */}
      <CartModal />
      <WishlistModal />
      <AuthModal />
      <AdminPortal />

      {/* Global Toasts */}
      <NotificationToast />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <StoreProvider>
        <AppContent />
      </StoreProvider>
    </AuthProvider>
  );
}
