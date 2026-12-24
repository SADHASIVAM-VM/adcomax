import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '../components/common/ProductCard';
import ProductModal from '../components/common/ProductModal';
import { catalogueProducts } from '../data/products';
import { COMPANY_INFO } from '../data/content';
import type { ProductItem } from '../types';
import {
  ActivityIcon,
  ArrowLeftIcon,
  ArrowUpRightIcon,
  Category1Icon,
  CloseIcon,
  DiamondIcon,
  DocumentIcon,
  Filter1Icon,
  FlashIcon,
  GuardIcon,
  Menu2Icon,
  RepairIcon,
  SettingsIcon,
  ShieldIcon,
  StarIcon,
  WaterIcon,
} from '@astraicons/react/linear';
import { fadeInUp, staggerContainer } from '../lib/animations';

interface ProductsPageProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  onBackHome: (sectionId?: string) => void;
  onRequestDetails: (productTitle: string) => void;
}

const getCategoryIcon = (category: string) => {
  const cat = category.toLowerCase();
  if (cat === 'all') return <Category1Icon className="w-4 h-4" />;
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

export const ProductsPage: React.FC<ProductsPageProps> = ({
  activeCategory,
  onCategoryChange,
  onBackHome,
  onRequestDetails,
}) => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: catalogueProducts.length };
    catalogueProducts.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(catalogueProducts.map((p) => p.category)));
    return ['All', ...unique];
  }, []);

  const filteredProducts = useMemo(() => {
    if (!activeCategory || activeCategory.toLowerCase() === 'all') {
      return catalogueProducts;
    }
    return catalogueProducts.filter(
      (p) => p.category.toLowerCase() === activeCategory.toLowerCase()
    );
  }, [activeCategory]);

  const handleSelectCategory = (category: string) => {
    onCategoryChange(category);
    setMobileFilterOpen(false);
  };

  const handleModalEnquire = (productName: string) => {
    setSelectedProduct(null);
    onRequestDetails(productName);
  };

  const renderCategoryList = () => (
    <nav aria-label="Product category filters" className="space-y-1.5">
      {categories.map((category) => {
        const isSelected = activeCategory.toLowerCase() === category.toLowerCase();
        const count = categoryCounts[category] || 0;

        return (
          <button
            key={category}
            type="button"
            onClick={() => handleSelectCategory(category)}
            className={`w-full flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl text-left text-[13px] font-bold transition-all cursor-pointer border ${
              isSelected
                ? 'bg-[var(--forest)] text-white border-[var(--forest)] shadow-xs'
                : 'bg-[#fafdf9] text-[var(--ink)] border-transparent hover:bg-[#eef7ef] hover:border-[var(--line)]'
            }`}
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <span
                className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                  isSelected
                    ? 'bg-white/15 text-[#c2d856]'
                    : 'bg-[#eaf8e5] text-[var(--forest)]'
                }`}
              >
                {getCategoryIcon(category)}
              </span>
              <span className="truncate">
                {category === 'All' ? 'All Products' : category}
              </span>
            </span>

            <span
              className={`inline-flex items-center justify-center min-w-[24px] h-5 px-1.5 rounded-full text-[11px] font-extrabold shrink-0 ${
                isSelected
                  ? 'bg-[#c2d856] text-[#151e1e]'
                  : 'bg-[#eaf4ec] text-[var(--forest)]'
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-[var(--paper)]">
      {/* Compact Dark Architectural Banner Header */}
      <section className="relative bg-[#151e1e] text-white py-12 md:py-16 overflow-hidden">
        <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-[#c2d856]/10 blur-3xl pointer-events-none" />
        <div className="absolute -left-24 bottom-0 w-64 h-64 rounded-full bg-[var(--green)]/10 blur-3xl pointer-events-none" />

        <div className="site-container relative z-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <motion.div variants={fadeInUp} className="space-y-3 max-w-2xl">
              <button
                type="button"
                onClick={() => onBackHome('home')}
                className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#c2d856] hover:text-white transition-colors cursor-pointer"
              >
                <ArrowLeftIcon className="w-3.5 h-3.5" />
                <span>Back to Home</span>
              </button>

              <h1 className="m-0 text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-[-0.02em] leading-[1.02] text-white">
                Complete Product{' '}
                <span className="text-[#c2d856] italic font-semibold lowercase">
                  catalogue.
                </span>
              </h1>

              <p className="text-sm sm:text-[15px] text-[#c7d3d0] leading-relaxed m-0">
                Browse all {catalogueProducts.length} industrial, automotive, woodworking, and
                protective supply products distributed by {COMPANY_INFO.legalName}.
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="border border-white/20 bg-white/5 backdrop-blur-sm px-5 py-3.5 rounded-xl shrink-0"
            >
              <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9eb0ad]">
                Catalogue Status
              </div>
              <div className="mt-1 text-sm font-extrabold text-white">
                Showing {filteredProducts.length} of {catalogueProducts.length} products
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Main Catalogue Workspace: Sidebar + Grid/List */}
      <section className="py-10 md:py-14">
        <div className="site-container flex flex-col lg:flex-row gap-8 items-start">
          {/* Desktop Left Category Sidebar */}
          <aside className="hidden lg:block w-72 shrink-0 sticky top-24 bg-white rounded-2xl border border-[var(--line)] p-5 shadow-xs">
            <div className="flex items-center justify-between gap-2 pb-3.5 mb-3.5 border-b border-[var(--line)]">
              <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--forest)]">
                Categories
              </span>
              {activeCategory.toLowerCase() !== 'all' && (
                <button
                  type="button"
                  onClick={() => handleSelectCategory('All')}
                  className="text-[11px] font-bold text-[#dd642d] hover:underline cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>
            {renderCategoryList()}
          </aside>

          {/* Right Content Area */}
          <div className="flex-1 w-full min-w-0">
            {/* Top Controls Toolbar */}
            <div className="bg-white rounded-2xl border border-[var(--line)] p-4 mb-6 flex flex-wrap items-center justify-between gap-3 shadow-xs">
              <div className="flex items-center gap-3 flex-wrap">
                {/* Mobile Filter Drawer Trigger */}
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(true)}
                  className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#f4faf5] border border-[var(--line)] text-xs font-extrabold text-[var(--forest)] hover:border-[var(--green)] cursor-pointer"
                >
                  <Filter1Icon className="w-4 h-4 text-[var(--green)]" />
                  <span>Filter Categories</span>
                  <span className="px-1.5 py-0.5 rounded-full bg-[var(--forest)] text-white text-[10px]">
                    {filteredProducts.length}
                  </span>
                </button>

                <div>
                  <div className="text-sm font-extrabold text-[var(--forest)]">
                    {activeCategory === 'All' ? 'All Products' : activeCategory}
                  </div>
                  <div className="text-[11px] text-[var(--muted)]">
                    Showing <strong className="text-[var(--forest)]">{filteredProducts.length}</strong>{' '}
                    {filteredProducts.length === 1 ? 'item' : 'items'}
                    {activeCategory !== 'All' && (
                      <>
                        {' · '}
                        <button
                          type="button"
                          onClick={() => handleSelectCategory('All')}
                          className="text-[var(--green)] font-bold hover:underline cursor-pointer"
                        >
                          Clear filter
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Grid / List View Toggle */}
              <div
                className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#f4faf5] border border-[var(--line)]"
                role="group"
                aria-label="View mode"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-pressed={viewMode === 'grid'}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-[var(--forest)] text-white shadow-xs'
                      : 'text-[var(--muted)] hover:text-[var(--forest)]'
                  }`}
                >
                  <Category1Icon className="w-3.5 h-3.5" />
                  <span>Grid</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-pressed={viewMode === 'list'}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    viewMode === 'list'
                      ? 'bg-[var(--forest)] text-white shadow-xs'
                      : 'text-[var(--muted)] hover:text-[var(--forest)]'
                  }`}
                >
                  <Menu2Icon className="w-3.5 h-3.5" />
                  <span>List</span>
                </button>
              </div>
            </div>

            {/* Product Results */}
            {filteredProducts.length > 0 ? (
              viewMode === 'grid' ? (
                <motion.div
                  layout
                  className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
                >
                  <AnimatePresence mode="popLayout">
                    {filteredProducts.map((prod) => (
                      <ProductCard
                        key={prod.id}
                        product={prod}
                        onRequestDetails={onRequestDetails}
                        onOpenModal={setSelectedProduct}
                      />
                    ))}
                  </AnimatePresence>
                </motion.div>
              ) : (
                <motion.div layout className="space-y-3.5">
                  <AnimatePresence mode="popLayout">
                    {filteredProducts.map((prod) => {
                      const productName = prod.name || prod.title || 'Product';
                      return (
                        <motion.article
                          key={prod.id}
                          layout
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          whileHover={{ y: -2 }}
                          transition={{ duration: 0.18 }}
                          onClick={() => setSelectedProduct(prod)}
                          className="group bg-white rounded-2xl border border-[var(--line)] hover:border-[var(--green)] p-4 sm:p-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-5 shadow-xs hover:shadow-[var(--shadow)] transition-all cursor-pointer"
                        >
                          {/* Product Thumbnail */}
                          <div className="w-full sm:w-28 h-36 sm:h-28 rounded-xl bg-[#f8fbf7] border border-[var(--line)] flex items-center justify-center p-2.5 shrink-0 overflow-hidden">
                            {prod.image ? (
                              <img
                                src={prod.image}
                                alt={productName}
                                className="max-w-full max-h-full object-contain transition-transform duration-300 group-hover:scale-105"
                                loading="lazy"
                              />
                            ) : (
                              getCategoryIcon(prod.category)
                            )}
                          </div>

                          {/* Product Details */}
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2 mb-1.5">
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-[#eaf4ec] text-[var(--green)]">
                                {prod.category}
                              </span>
                              {prod.sourcePage && (
                                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[var(--muted)]">
                                  <DocumentIcon className="w-3 h-3" />
                                  Catalogue p. {prod.sourcePage}
                                </span>
                              )}
                            </div>

                            <h3 className="text-base font-extrabold text-[var(--forest)] group-hover:text-[var(--green)] transition-colors m-0">
                              {productName}
                            </h3>
                            <p className="mt-1 text-xs sm:text-[13px] text-[var(--muted)] leading-relaxed m-0 line-clamp-2">
                              {prod.description}
                            </p>
                          </div>

                          {/* Actions */}
                          <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 pt-3 sm:pt-0 border-t sm:border-t-0 border-[var(--line)] shrink-0">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedProduct(prod);
                              }}
                              className="text-xs font-extrabold text-[var(--forest)] hover:text-[var(--green)] inline-flex items-center gap-1 cursor-pointer"
                            >
                              <span>View details</span>
                              <ArrowUpRightIcon className="w-3.5 h-3.5" />
                            </button>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onRequestDetails(productName);
                              }}
                              className="px-3.5 py-2 rounded-full bg-[#f4faf5] hover:bg-[var(--forest)] text-[var(--forest)] hover:text-white border border-[var(--line)] text-[11px] font-bold transition-colors cursor-pointer"
                            >
                              Enquire
                            </button>
                          </div>
                        </motion.article>
                      );
                    })}
                  </AnimatePresence>
                </motion.div>
              )
            ) : (
              <div className="text-center py-16 px-4 bg-white rounded-2xl border border-[var(--line)]">
                <p className="text-sm text-[var(--muted)] mb-3">
                  No products found in this category.
                </p>
                <button
                  type="button"
                  className="btn btn-primary text-xs"
                  onClick={() => handleSelectCategory('All')}
                >
                  View all products
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Mobile Slide-over Category Filter Drawer */}
      <AnimatePresence>
        {mobileFilterOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFilterOpen(false)}
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              className="fixed inset-y-0 left-0 z-50 w-80 max-w-[85vw] bg-white shadow-2xl p-5 flex flex-col lg:hidden"
              aria-label="Mobile category filter drawer"
            >
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-[var(--line)]">
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--forest)]">
                    Filter Categories
                  </div>
                  <div className="text-[11px] text-[var(--muted)]">
                    {catalogueProducts.length} catalogue items
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  aria-label="Close filters"
                  className="w-8 h-8 rounded-full bg-[#f4faf5] text-[var(--forest)] flex items-center justify-center border border-[var(--line)] cursor-pointer"
                >
                  <CloseIcon className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto modal-content-scroll pr-1">
                {renderCategoryList()}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Product Details Modal */}
      <ProductModal
        product={selectedProduct}
        isOpen={Boolean(selectedProduct)}
        onClose={() => setSelectedProduct(null)}
        onEnquire={handleModalEnquire}
      />
    </div>
  );
};

export default ProductsPage;
