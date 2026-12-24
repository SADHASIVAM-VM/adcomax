import React, { useId } from 'react';
import { motion } from 'framer-motion';
import { COMPANY_INFO } from '../../data/content';
import { catalogueProducts } from '../../data/products';
import { staggerContainer, staggerItem } from '../../lib/animations';

interface LaurelBadgeItem {
  highlight: string;
  line1: string;
  line2: string;
}

const LaurelBranch: React.FC<{ mirrored?: boolean }> = ({ mirrored = false }) => {
  const gradId = useId();
  const fillRef = `url(#${gradId})`;

  return (
    <svg
      viewBox="0 0 44 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`w-8 sm:w-9 h-[76px] sm:h-[86px] drop-shadow-[0_2px_5px_rgba(181,135,38,0.18)] group-hover:brightness-110 transition-all duration-300 shrink-0 ${mirrored ? '-scale-x-100' : ''
        }`}
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="22"
          y1="94"
          x2="22"
          y2="2"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#9A6D1B" stopOpacity="0.28" />
          <stop offset="32%" stopColor="#BF8E2C" stopOpacity="0.72" />
          <stop offset="68%" stopColor="#D9AC3E" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#F0CC65" stopOpacity="1" />
        </linearGradient>
      </defs>

      {/* Curved stem */}
      <path
        d="M31 90 C14 66, 12 36, 26 8"
        stroke={fillRef}
        strokeWidth="1.45"
        strokeLinecap="round"
      />
      {/* Terminal top leaf */}
      <path d="M26 8 C24 3, 28 1, 31 5 C29 8, 27 9, 26 8 Z" fill={fillRef} />

      {/* Outer left leaves (bottom to top) */}
      <path d="M22 79 C14 78, 10 72, 13 67 C18 70, 21 74, 22 79 Z" fill={fillRef} />
      <path d="M17 66 C9 64, 5 57, 9 52 C14 56, 17 60, 17 66 Z" fill={fillRef} />
      <path d="M14 52 C6 49, 4 42, 8 37 C13 41, 15 46, 14 52 Z" fill={fillRef} />
      <path d="M15 38 C7 34, 6 27, 10 23 C14 27, 16 32, 15 38 Z" fill={fillRef} />
      <path d="M18 25 C12 20, 11 14, 16 11 C19 15, 20 20, 18 25 Z" fill={fillRef} />
      <path d="M23 14 C19 9, 19 5, 23 3 C25 7, 25 11, 23 14 Z" fill={fillRef} />

      {/* Inner right leaves (bottom to top) */}
      <path d="M25 81 C31 76, 32 69, 27 66 C24 71, 23 76, 25 81 Z" fill={fillRef} />
      <path d="M19 68 C26 63, 28 56, 23 53 C19 58, 18 63, 19 68 Z" fill={fillRef} />
      <path d="M16 54 C24 50, 26 43, 22 39 C17 44, 16 49, 16 54 Z" fill={fillRef} />
      <path d="M16 40 C24 36, 27 30, 23 26 C18 30, 16 35, 16 40 Z" fill={fillRef} />
      <path d="M19 27 C27 24, 30 18, 27 14 C22 18, 19 22, 19 27 Z" fill={fillRef} />
      <path d="M24 16 C30 14, 34 9, 31 6 C27 9, 25 12, 24 16 Z" fill={fillRef} />
    </svg>
  );
};

export const Stats: React.FC = () => {
  const categoryCount = new Set(catalogueProducts.map((p) => p.category)).size;

  const highlightBadges: LaurelBadgeItem[] = [
    {
      highlight: `Established ${COMPANY_INFO.establishedYear}`,
      line1: `${COMPANY_INFO.name} Enterprises`,
      line2: 'Private Limited',
    },
    {
      highlight: `${catalogueProducts.length} Catalogue Items`,
      line1: `Across ${categoryCount} specialized`,
      line2: 'industrial categories',
    },
    {
      highlight: 'Dedicated Support',
      line1: 'Stock planning &',
      line2: 'technical guidance',
    },
  ];

  return (
    <section
      className=" py-10 sm:py-12 mt-18"
      aria-label="Company highlights"
    >
      <motion.div
        className="site-container grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-center"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-40px' }}
      >
        {highlightBadges.map((item) => (
          <motion.div
            key={item.highlight}
            variants={staggerItem}
            whileHover={{ y: -3, transition: { duration: 0.2 } }}
            className="group flex items-center justify-center gap-3 sm:gap-4 text-center px-2"
          >
            <LaurelBranch />

            <div className="min-w-[140px] max-w-[190px]">
              <strong className="block text-[15px] sm:text-[17px] font-extrabold text-[#151e1e] tracking-[-0.01em] leading-snug">
                {item.highlight}
              </strong>
              <span className="block mt-1 text-[13px] sm:text-[14px] font-medium text-[#5e716a] leading-[1.35]">
                {item.line1}
                <br />
                {item.line2}
              </span>
            </div>

            <LaurelBranch mirrored />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Stats;