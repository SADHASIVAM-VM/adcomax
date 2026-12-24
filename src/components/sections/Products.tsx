import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../common/SectionHeader';
import ProductCard from '../common/ProductCard';
import ProductModal from '../common/ProductModal';
import { catalogueProducts } from '../../data/products';
import type { ProductItem } from '../../types';
import { ArrowUpRightIcon } from '@astraicons/react/linear';

const FEATURED_IDS = [
  'abrasive-products',
  'foam-polishing-pads',
  'masking-film',
  'tungsten-carbide-rotary-burrs',
];

interface ProductsProps {
  onRequestDetails?: (productTitle: string) => void;
  onViewAllProducts?: (category?: string) => void;
}

export const Products: React.FC<ProductsProps> = ({
  onRequestDetails,
  onViewAllProducts,
}) => {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const featuredProducts = useMemo(() => {
    const selected = FEATURED_IDS.map((id) =>
      catalogueProducts.find((p) => p.id === id)
    ).filter((p): p is ProductItem => Boolean(p));

    return selected.length === 4 ? selected : catalogueProducts.slice(0, 4);
  }, []);

  const distinctCategoryCount = useMemo(
    () => new Set(catalogueProducts.map((p) => p.category)).size,
    []
  );

  const handleOpenModal = (product: ProductItem) => {
    setSelectedProduct(product);
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
  };

  const handleModalEnquire = (productName: string) => {
    setSelectedProduct(null);
    if (onRequestDetails) {
      onRequestDetails(productName);
    }
  };

  const handleViewAllClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onViewAllProducts) {
      e.preventDefault();
      onViewAllProducts('All');
    }
  };

  return (
    <section className="site-section products-section" id="product-list">
      <div className="site-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-2">
          <div className="flex-1">
            <SectionHeader
              kicker="Product highlights"
              title="Explore selected products."
              intro="A compact preview of our industrial consumables and tools. Open the full catalogue to filter all products by category."
            />
          </div>
        </div>

        {/* 4-Card Featured Preview Row */}
        <motion.div className="product-grid">
          {featuredProducts.map((prod) => (
            <ProductCard
              key={prod.id}
              product={prod}
              onRequestDetails={onRequestDetails}
              onOpenModal={handleOpenModal}
            />
          ))}
        </motion.div>

        {/* View Full Catalogue CTA Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.4 }}
          className="mt-8 rounded-2xl bg-[#f4faf5] border border-[var(--line)] p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div>
            <div className="text-sm font-extrabold text-[var(--forest)]">
              Want to browse the entire catalogue?
            </div>
            <div className="text-xs text-[var(--muted)] mt-0.5">
              Explore all {catalogueProducts.length} products across {distinctCategoryCount}{' '}
              categories with sidebar filtering and grid/list views.
            </div>
          </div>

          <motion.a
            href="#/products"
            onClick={handleViewAllClick}
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="btn btn-primary whitespace-nowrap shrink-0"
          >
            <span>View all {catalogueProducts.length} products</span>
            <ArrowUpRightIcon className="w-4 h-4" />
          </motion.a>
        </motion.div>

        {/* Product Details Pop-up Modal */}
        <ProductModal
          product={selectedProduct}
          isOpen={Boolean(selectedProduct)}
          onClose={handleCloseModal}
          onEnquire={handleModalEnquire}
        />
      </div>
    </section>
  );
};

export default Products;