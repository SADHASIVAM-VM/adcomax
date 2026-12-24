import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { COMPANY_INFO, NAV_LINKS } from '../../data/content';
import { catalogueProducts } from '../../data/products';
import {
  MenuIcon,
  CloseIcon,
  CallOutgoingIcon,
  ArrowDownIcon,
  ArrowUpRightIcon,
  ActivityIcon,
  StarIcon,
  ShieldIcon,
  WaterIcon,
  GuardIcon,
  RepairIcon,
  FlashIcon,
  DiamondIcon,
  SettingsIcon,
} from '@astraicons/react/linear';

interface NavbarProps {
  currentPage?: 'home' | 'products';
  activeCategory?: string;
  onSelectCategory?: (category: string) => void;
  onNavigateHome?: (sectionId?: string) => void;
  onNavigateProducts?: (category?: string) => void;
}

const getCategoryIcon = (category: string) => {
  const cat = category.toLowerCase();
  if (cat.includes('abrasive')) return <ActivityIcon className="w-4 h-4" />;
  if (cat.includes('polishing') && !cat.includes('sanding')) return <StarIcon className="w-4 h-4" />;
  if (cat.includes('sanding')) return <RepairIcon className="w-4 h-4" />;
  if (cat.includes('masking') || cat.includes('protection')) return <ShieldIcon className="w-4 h-4" />;
  if (cat.includes('surface prep')) return <WaterIcon className="w-4 h-4" />;
  if (cat.includes('protective')) return <GuardIcon className="w-4 h-4" />;
  if (cat.includes('automotive')) return <DiamondIcon className="w-4 h-4" />;
  if (cat.includes('power')) return <FlashIcon className="w-4 h-4" />;
  return <SettingsIcon className="w-4 h-4" />;
};

export const Navbar: React.FC<NavbarProps> = ({
  currentPage = 'home',
  activeCategory = 'All',
  onSelectCategory,
  onNavigateHome,
  onNavigateProducts,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productDropdownOpen, setProductDropdownOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [isOverHero, setIsOverHero] = useState(() => currentPage === 'home');

  useEffect(() => {
    if (currentPage !== 'home') {
      setIsOverHero(false);
      return;
    }

    const updateNavState = () => {
      const heroEl = document.getElementById('home');
      if (!heroEl) {
        setIsOverHero(window.scrollY < 500);
        return;
      }
      const heroEnd = heroEl.offsetTop + heroEl.offsetHeight - 80;
      setIsOverHero(window.scrollY < heroEnd);
    };

    updateNavState();
    window.addEventListener('scroll', updateNavState, { passive: true });
    window.addEventListener('resize', updateNavState);
    return () => {
      window.removeEventListener('scroll', updateNavState);
      window.removeEventListener('resize', updateNavState);
    };
  }, [currentPage]);

  const categoryItems = useMemo(() => {
    const map = new Map<string, { count: number; samples: string[] }>();
    catalogueProducts.forEach((product) => {
      const existing = map.get(product.category) || { count: 0, samples: [] };
      existing.count += 1;
      const productName = product.name || product.title || '';
      if (productName && existing.samples.length < 2) {
        existing.samples.push(productName);
      }
      map.set(product.category, existing);
    });

    return Array.from(map.entries()).map(([name, info]) => ({
      name,
      count: info.count,
      preview: info.samples.join(', '),
    }));
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
    setProductDropdownOpen(false);
  };

  const handleSectionLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    handleLinkClick();
    if (href === '#products' && onNavigateProducts) {
      e.preventDefault();
      onNavigateProducts('All');
      return;
    }
    if (onNavigateHome) {
      e.preventDefault();
      onNavigateHome(href.replace(/^#/, ''));
    }
  };

  const handleCategorySelect = (category: string) => {
    setProductDropdownOpen(false);
    setMobileMenuOpen(false);
    setMobileProductsOpen(false);

    if (onNavigateProducts) {
      onNavigateProducts(category);
      return;
    }

    if (onSelectCategory) {
      onSelectCategory(category);
    }
    const productListElem = document.getElementById('product-list');
    if (productListElem) {
      productListElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`nav-wrap ${isOverHero ? 'nav-transparent' : ''}`}>
      <nav className="site-container nav-container" aria-label="Main Navigation">
        <motion.a
          className="brand"
          href="#home"
          onClick={(e) => handleSectionLinkClick(e, '#home')}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="brand-mark">A</span>
          <span>
            {COMPANY_INFO.name}
            <small>ENTERPRISES PRIVATE LIMITED</small>
          </span>
        </motion.a>

        <div className="nav-links hidden md:flex" id="navLinks">
          {NAV_LINKS.map((link) => {
            if (link.href === '#products') {
              return (
                <div
                  key={link.href}
                  className="relative flex items-center"
                  onMouseEnter={() => setProductDropdownOpen(true)}
                  onMouseLeave={() => setProductDropdownOpen(false)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                      setProductDropdownOpen(false);
                    }
                  }}
                >
                  <motion.a
                    href="#/products"
                    onClick={(e) => handleSectionLinkClick(e, '#products')}
                    onFocus={() => setProductDropdownOpen(true)}
                    whileHover={{ y: -2, color: isOverHero ? '#a8ef32' : 'var(--green)' }}
                    transition={{ duration: 0.15 }}
                    className={`inline-flex items-center gap-1.5 py-2 ${
                      currentPage === 'products' ? 'text-[var(--green)] font-bold' : ''
                    }`}
                    aria-expanded={productDropdownOpen}
                    aria-haspopup="true"
                  >
                    <span>{link.label}</span>
                    <ArrowDownIcon
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        productDropdownOpen ? 'rotate-180 text-[var(--green)]' : ''
                      }`}
                    />
                  </motion.a>

                  {/* Hover Dropdown Category Card List */}
                  <AnimatePresence>
                    {productDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 z-50 w-[540px] max-w-[92vw]"
                      >
                        <div className="bg-white rounded-2xl border border-[var(--line)] shadow-[0_22px_55px_rgba(5,52,56,0.16)] p-4 text-left">
                          {/* Dropdown Header */}
                          <div className="flex items-center justify-between gap-3 pb-3 mb-3 border-b border-[var(--line)]">
                            <div>
                              <div className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[var(--forest)]">
                                Product Categories
                              </div>
                            
                            </div>

                            <button
                              type="button"
                              onClick={() => handleCategorySelect('All')}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold transition-colors cursor-pointer border ${
                                activeCategory.toLowerCase() === 'all'
                                  ? 'bg-[var(--forest)] text-white border-[var(--forest)]'
                                  : 'bg-[#f4faf5] text-[var(--forest)] border-[var(--line)] hover:border-[var(--green)]'
                              }`}
                            >
                              <span>All Products</span>
                              <span
                                className={`inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-extrabold ${
                                  activeCategory.toLowerCase() === 'all'
                                    ? 'bg-[var(--lime)] text-[var(--teal)]'
                                    : 'bg-[#e3f2e7] text-[var(--forest)]'
                                }`}
                              >
                                {catalogueProducts.length}
                              </span>
                            </button>
                          </div>

                          {/* Category Cards Grid */}
                          <div className="grid grid-cols-2 gap-2">
                            {categoryItems.map((cat) => {
                              const isSelected =
                                activeCategory.toLowerCase() === cat.name.toLowerCase();

                              return (
                                <motion.button
                                  key={cat.name}
                                  type="button"
                                  onClick={() => handleCategorySelect(cat.name)}
                                  whileHover={{ y: -2 }}
                                  whileTap={{ scale: 0.98 }}
                                  transition={{ duration: 0.12 }}
                                  className={`group flex items-center justify-between gap-2.5 p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                                    isSelected
                                      ? 'bg-[#eaf6ee] border-[var(--green)] shadow-xs'
                                      : 'bg-[#fafdf9] border-[var(--line)] hover:bg-white hover:border-[var(--green)] hover:shadow-sm'
                                  }`}
                                >
                                  <div className="flex items-center gap-2.5 min-w-0">
                                    <span
                                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                                        isSelected
                                          ? 'bg-[var(--forest)] text-white'
                                          : 'bg-[#eaf8e5] text-[var(--forest)] group-hover:bg-[var(--forest)] group-hover:text-white'
                                      }`}
                                    >
                                      {getCategoryIcon(cat.name)}
                                    </span>
                                    <div className="min-w-0">
                                      <div className="text-[12px] font-bold text-[var(--forest)] truncate">
                                        {cat.name}
                                      </div>
                                      <div className="text-[10px] font-medium text-[var(--muted)] truncate">
                                        {cat.preview}
                                      </div>
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-1.5 shrink-0">
                                    <span
                                      className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[10px] font-extrabold ${
                                        isSelected
                                          ? 'bg-[var(--lime)] text-[var(--teal)]'
                                          : 'bg-[#eaf4ec] text-[var(--forest)]'
                                      }`}
                                    >
                                      {cat.count}
                                    </span>
                                    <ArrowUpRightIcon className="w-3.5 h-3.5 text-[#8aa69a] group-hover:text-[var(--green)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                  </div>
                                </motion.button>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={(e) => handleSectionLinkClick(e, link.href)}
                whileHover={{ y: -2, color: isOverHero ? '#a8ef32' : 'var(--green)' }}
                transition={{ duration: 0.15 }}
              >
                {link.label}
              </motion.a>
            );
          })}
        </div>

        <div className="flex gap-2 items-center">
          <motion.a
            className={`btn transition-colors ${
              isOverHero
                ? 'bg-white hover:bg-[#a8ef32] text-white hover:text-[#0b110f] border border-white/25 backdrop-blur-sm'
                : 'btn-primary'
            }`}
            href="tel:+918010661213"
            onClick={handleLinkClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Call ADCOMAX"
          >
            <CallOutgoingIcon className="w-5 h-5" />
          </motion.a>

          <div className="nav-actions">
            <motion.button
              className="menu-btn"
              id="menuBtn"
              aria-label="Toggle navigation"
              aria-expanded={mobileMenuOpen}
              onClick={toggleMobileMenu}
              type="button"
              whileTap={{ scale: 0.9 }}
            >
              {mobileMenuOpen ? (
                <CloseIcon className="w-5 h-5" />
              ) : (
                <MenuIcon className="w-5 h-5" />
              )}
            </motion.button>
          </div>
        </div>
      </nav>

      {/* Mobile Animated Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden bg-[var(--paper)] border-b border-[var(--line)] shadow-lg px-6 py-4 flex flex-col gap-3 overflow-hidden"
          >
            {NAV_LINKS.map((link, idx) => {
              if (link.href === '#products') {
                return (
                  <div
                    key={link.href}
                    className="border-b border-gray-100 last:border-0 pb-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <a
                        href="#/products"
                        onClick={(e) => handleSectionLinkClick(e, '#products')}
                        className={`text-sm font-semibold hover:text-[var(--green)] py-1.5 flex-1 ${
                          currentPage === 'products' ? 'text-[var(--green)]' : 'text-[#45645a]'
                        }`}
                      >
                        {link.label}
                      </a>
                      <button
                        type="button"
                        onClick={() => setMobileProductsOpen((prev) => !prev)}
                        aria-label="Toggle product categories"
                        aria-expanded={mobileProductsOpen}
                        className="p-1.5 rounded-lg text-[#45645a] hover:bg-[#eaf4ec] cursor-pointer"
                      >
                        <ArrowDownIcon
                          className={`w-4 h-4 transition-transform duration-200 ${
                            mobileProductsOpen ? 'rotate-180 text-[var(--green)]' : ''
                          }`}
                        />
                      </button>
                    </div>

                    <AnimatePresence>
                      {mobileProductsOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="grid grid-cols-1 gap-1.5 pt-2 pb-1 overflow-hidden"
                        >
                          <button
                            type="button"
                            onClick={() => handleCategorySelect('All')}
                            className={`flex items-center justify-between px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer ${
                              activeCategory.toLowerCase() === 'all'
                                ? 'bg-[var(--forest)] text-white border-[var(--forest)]'
                                : 'bg-white text-[var(--forest)] border-[var(--line)]'
                            }`}
                          >
                            <span>All Products</span>
                            <span className="text-[10px] font-extrabold">
                              {catalogueProducts.length}
                            </span>
                          </button>

                          {categoryItems.map((cat) => {
                            const isSelected =
                              activeCategory.toLowerCase() === cat.name.toLowerCase();
                            return (
                              <button
                                key={cat.name}
                                type="button"
                                onClick={() => handleCategorySelect(cat.name)}
                                className={`flex items-center justify-between px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer ${
                                  isSelected
                                    ? 'bg-[#eaf6ee] text-[var(--forest)] border-[var(--green)]'
                                    : 'bg-white text-[var(--ink)] border-[var(--line)]'
                                }`}
                              >
                                <span className="truncate">{cat.name}</span>
                                <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded-full bg-[#eaf4ec] text-[var(--forest)]">
                                  {cat.count}
                                </span>
                              </button>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleSectionLinkClick(e, link.href)}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                  className="text-sm font-semibold text-[#45645a] hover:text-[var(--green)] py-1.5 border-b border-gray-100 last:border-0"
                >
                  {link.label}
                </motion.a>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;