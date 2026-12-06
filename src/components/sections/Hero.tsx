import React from 'react';
import { motion } from 'framer-motion';
import { COMPANY_INFO, CATEGORIES } from '../../data/content';
import { catalogueProducts } from '../../data/products';
import { ArrowUpRightIcon } from '@astraicons/react/linear';
import heroBg from '../../assets/hero-bg.png';
import { fadeInUp, staggerContainer } from '../../lib/animations';
import { StarIcon } from '@astraicons/react/bold';

const HERO_TICKER_ITEMS = [
  `ESTABLISHED ${COMPANY_INFO.establishedYear}`,
  `${catalogueProducts.length} CATALOGUE PRODUCTS`,
  `${CATEGORIES.length} CATEGORIES`,
  'STOCK PLANNING & TECHNICAL SUPPORT',
  'AUTOMOTIVE · WOODWORKING · RETAIL',
];

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-[#151e1e] text-white" id="home">
      {/* Full-bleed Industrial Facility Background with Left-to-Right Charcoal Gradient */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <img
          src={heroBg}
          alt="ADCOMAX Industrial Distribution Facility"
          className="w-full h-full object-cover object-right md:object-center opacity-75"
        />
        {/* Left-heavy dark slate overlay keeping left typography crisp and right scene clear */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #151e1e 0%, rgba(21, 30, 30, 0.94) 38%, rgba(21, 30, 30, 0.68) 65%, rgba(21, 30, 30, 0.42) 100%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#151e1e]/80 via-transparent to-[#151e1e]/50" />
      </div>

      {/* Main Split Editorial Layout */}
      <div className="site-container relative z-10 pt-16 pb-14 md:pt-24 md:pb-20 lg:min-h-[540px] flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
        {/* Left Editorial Column */}
        <motion.div
          className="max-w-[540px] flex flex-col items-start text-left"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {/* Eyebrow with architectural accent rule */}
          <motion.div
            variants={fadeInUp}
            className="inline-flex items-center gap-3 mb-5"
          >
            <span className="w-6 h-[1.5px] bg-[#c2d856]" />
            <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#c2d856]">
              Industrial Consumables &amp; Supply Partner
            </span>
          </motion.div>

          {/* Two-part Split Headline: Bold Uppercase Sans + Italic Display Serif */}
          <motion.h1
            variants={fadeInUp}
            className="m-0 flex flex-col items-start"
          >
            <span
              className="block text-[40px] sm:text-[54px] lg:text-[62px] font-black uppercase tracking-[-0.02em] leading-[0.96] text-white"
              style={{ fontFamily: "'Urbanist', sans-serif" }}
            >
              MATERIALS THAT MOVE
            </span>
            <span
              className="block text-[42px] sm:text-[56px] lg:text-[64px] italic font-semibold tracking-[-0.01em] leading-[1.06] text-[#c2d856] mt-1"
              style={{ fontFamily: "'Urbanist', sans-serif" }}
            >
              your business forward.
            </span>
          </motion.h1>

          {/* Supporting Copy */}
          <motion.p
            variants={fadeInUp}
            className="mt-5 text-[14px] sm:text-[15px] text-[#c7d3d0] leading-[1.7] max-w-[460px] font-normal"
          >
            {COMPANY_INFO.legalName} supports automotive, woodworking and retail businesses with
            industrial products, surface preparation solutions and customer-focused distribution
            support.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            variants={fadeInUp}
            className="mt-8 flex flex-wrap items-center gap-6"
          >
            <motion.a
              href="#products"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.15 }}
              className="inline-flex items-center gap-2.5 bg-[#dd642d] hover:bg-[#ea6f37] text-white px-6 py-3.5 rounded-[2px] text-[11px] font-extrabold tracking-[0.14em] uppercase shadow-lg transition-colors"
            >
              <span>Explore products</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5" />
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.15 }}
              className="inline-flex items-center gap-1.5 text-white hover:text-[#c2d856] border-b border-white/60 hover:border-[#c2d856] pb-1 text-[11px] font-extrabold tracking-[0.14em] uppercase transition-colors"
            >
              <span>Talk to our team</span>
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Bottom-Right Architectural Highlight Box: Establish Year & Key Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="w-full sm:w-auto sm:min-w-[300px] max-w-[350px] border border-white/25 bg-[#121b1a]/75 backdrop-blur-md p-5 sm:p-6 self-start lg:self-end"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="text-[11px] font-extrabold tracking-[0.2em] uppercase text-[#c2d856]">
              01 / EST. {COMPANY_INFO.establishedYear}
            </span>
            <span className="w-2 h-2 rounded-full bg-[#c2d856] shadow-[0_0_8px_#c2d856]" />
          </div>

          <div className="mt-2 text-white text-[15px] font-extrabold tracking-[0.06em] uppercase">
            {COMPANY_INFO.name} ENTERPRISES
          </div>
          <div className="mt-0.5 text-[10px] font-semibold tracking-[0.14em] uppercase text-[#b5c4c1]">
            Private Limited · {COMPANY_INFO.locationSummary}
          </div>

          {/* Highlighted Company Pillars */}
          <div className="mt-4 pt-3.5 border-t border-white/15 grid grid-cols-2  gap-3">
            <div>
              <div className="text-[9px] font-bold tracking-[0.14em] uppercase text-[#9eb0ad]">
                Established
              </div>
              <div className="mt-0.5 text-sm font-extrabold text-white">
                {COMPANY_INFO.establishedYear}
              </div>
            </div>
            <div>
              <div className="text-[9px] font-bold tracking-[0.14em] uppercase text-[#9eb0ad]">
                Catalogue
              </div>
              <div className="mt-0.5 text-sm font-extrabold text-white">
                {catalogueProducts.length} Items
              </div>
            </div>
            <div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Lime Infinite Left-Scroll Highlight Strip */}
      <div className="relative z-10 bg-[#c2d856] text-[#0c1413] border-t border-black/15 py-3.5 overflow-hidden select-none">
        <motion.div
          className="flex w-max items-center"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 26, ease: 'linear', repeat: Infinity }}
          style={{ fontFamily: "'Urbanist', sans-serif" }}
        >
          {[0, 1].map((loopIndex) => (
            <div
              key={loopIndex}
              aria-hidden={loopIndex === 1}
              className="flex shrink-0 items-center text-[12px] sm:text-[13px] font-black tracking-[0.18em] uppercase"
            >
              {HERO_TICKER_ITEMS.map((item) => (
                <div key={`${loopIndex}-${item}`} className="flex items-center shrink-0">
                  <span className="px-6 whitespace-nowrap font-black">{item}</span>
                  <span
                    className="text-[#dd642d] font-black text-base leading-none"
                    aria-hidden="true"
                  >
                    <StarIcon className="w-7 h-7" />
                  </span>
                </div>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;