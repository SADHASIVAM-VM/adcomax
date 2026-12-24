import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { WhatsappIcon } from '@astraicons/react/brand';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Index from './pages/Index';
import ProductsPage from './pages/ProductsPage';

interface RouteState {
  page: 'home' | 'products';
  category: string;
}

const parseHashRoute = (hash: string): RouteState => {
  if (hash.startsWith('#/products')) {
    const queryIdx = hash.indexOf('?');
    if (queryIdx !== -1) {
      const params = new URLSearchParams(hash.slice(queryIdx + 1));
      const cat = params.get('category');
      if (cat) {
        return { page: 'products', category: cat };
      }
    }
    return { page: 'products', category: 'All' };
  }
  return { page: 'home', category: 'All' };
};

const App: React.FC = () => {
  const [route, setRoute] = useState<RouteState>(() =>
    parseHashRoute(window.location.hash)
  );
  const [selectedInterest, setSelectedInterest] = useState<string>('');
  const pendingSectionRef = useRef<string | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Scroll smoothly when returning to home with a pending section anchor
  useEffect(() => {
    if (route.page === 'home' && pendingSectionRef.current) {
      const targetId = pendingSectionRef.current;
      pendingSectionRef.current = null;
      requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    }
  }, [route.page]);

  const navigateToProducts = useCallback((category: string = 'All') => {
    const nextHash =
      category && category.toLowerCase() !== 'all'
        ? `#/products?category=${encodeURIComponent(category)}`
        : '#/products';

    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute({ page: 'products', category });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const updateProductsCategory = useCallback((category: string) => {
    const nextHash =
      category && category.toLowerCase() !== 'all'
        ? `#/products?category=${encodeURIComponent(category)}`
        : '#/products';

    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute({ page: 'products', category });
    }
  }, []);

  const navigateToHome = useCallback(
    (sectionId?: string) => {
      const cleanId = sectionId || 'home';
      if (route.page === 'products') {
        pendingSectionRef.current = cleanId;
        window.location.hash = `#${cleanId}`;
      } else {
        const el = document.getElementById(cleanId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    },
    [route.page]
  );

  const handleRequestDetails = useCallback(
    (productTitle: string) => {
      setSelectedInterest(productTitle);
      navigateToHome('contact');
    },
    [navigateToHome]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[var(--paper)] text-[var(--ink)]">
      <Navbar
        currentPage={route.page}
        activeCategory={route.category}
        onNavigateHome={navigateToHome}
        onNavigateProducts={navigateToProducts}
      />

      {route.page === 'products' ? (
        <main className="flex-grow pt-[68px] md:pt-[78px]">
          <ProductsPage
            activeCategory={route.category}
            onCategoryChange={updateProductsCategory}
            onBackHome={navigateToHome}
            onRequestDetails={handleRequestDetails}
          />
        </main>
      ) : (
        <Index
          selectedInterest={selectedInterest}
          onRequestDetails={handleRequestDetails}
          onNavigateProducts={navigateToProducts}
        />
      )}

      {/* Floating Instant Procurement WhatsApp Trigger */}
      <motion.div
        className="fixed right-5 bottom-5 z-50 group"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.8, type: 'spring', stiffness: 260, damping: 20 }}
      >
        <a
          href="https://wa.me/918248586299?text=Hi I'm interested in your Products."
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Direct WhatsApp Procurement Chat"
          className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-xl hover:shadow-2xl transition-transform hover:scale-108"
        >
          <WhatsappIcon className="w-8 h-8" />
          <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-30 animate-ping -z-10" />
          <span className="absolute right-16 px-3 py-1.5 rounded-xl bg-gray-900 text-white text-[11px] font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
            Chat on WhatsApp
          </span>
        </a>
      </motion.div>

      <Footer
        onNavigateHome={navigateToHome}
        onNavigateProducts={navigateToProducts}
      />
    </div>
  );
};

export default App;