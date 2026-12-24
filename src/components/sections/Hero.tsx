import React from 'react';
import { motion } from 'framer-motion';
import { COMPANY_INFO, CATEGORIES } from '../../data/content';
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CallIcon,
  PlayIcon,
} from '@astraicons/react/linear';
import heroBg from '../../assets/hero-bg.png';
import retail1 from '../../assets/retail/retail-1.jpg';
import retail2 from '../../assets/retail/retail-2.jpg';
import retail3 from '../../assets/retail/retail-3.jpg';
import retail5 from '../../assets/retail/retail-5.jpg';
import retail6 from '../../assets/retail/retail-6.jpg';
import retail7 from '../../assets/retail/retail-7.jpg';
import { fadeInUp, staggerContainer } from '../../lib/animations';

export const Hero: React.FC = () => {
  return (
    <section
      className="relative overflow-hidden bg-[#0b110f] text-white border-b border-white/10"
      id="home"
    >
      {/* Full-Bleed Warehouse Background + Technical Grid & Directional Slate Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <img
          src={heroBg}
          alt="ADCOMAX Industrial Distribution Facility"
          className="w-full h-full object-cover object-right md:object-center opacity-80"
        />

        {/* Directional dark charcoal overlay: solid-crisp left, revealing warehouse on right */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #0b110f 0%, rgba(11, 17, 15, 0.96) 35%, rgba(11, 17, 15, 0.72) 56%, rgba(11, 17, 15, 0.34) 100%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b110f]/90 via-transparent to-[#0b110f]/60" />

        {/* Subtle technical blueprint grid on the left dark surface */}
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              'linear-gradient(rgba(168, 239, 50, 0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(168, 239, 50, 0.045) 1px, transparent 1px)',
            backgroundSize: '42px 42px',
          }}
        />

        {/* Ambient lime/emerald industrial glow */}
        <div className="absolute top-1/4 left-1/4 w-[420px] h-[320px] rounded-full bg-[#a8ef32]/8 blur-[120px]" />
      </div>

      {/* Main Split Hero Content */}
      <div className="site-container relative z-10 pt-24 pb-12 md:pt-28 md:pb-16 lg:min-h-[610px] flex flex-col justify-between">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center my-auto">
          {/* Left Editorial Column */}
          <motion.div
            className="lg:col-span-6 flex flex-col items-start text-left"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {/* Bracketed Technical Eyebrow */}
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-3 mb-5"
            >
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#a8ef32]">
                [  INDUSTRIAL CONSUMABLES &amp; SUPPLY PARTNER ]
              </span>
              <span className="hidden sm:inline-block w-10 h-[1px] bg-[#a8ef32]/40" />
            </motion.div>

            {/* Condensed Bold Impact Headline */}
            <motion.h1
              variants={fadeInUp}
              className="m-0 flex flex-col items-start uppercase"
            >
              <span className="block text-[48px] sm:text-[64px] lg:text-[70px] font-black  tracking-[2] leading-[0.9] text-white">
                MATERIALS
              </span>
              <span className="block text-[48px] sm:text-[64px] lg:text-[70px] font-black tracking-[-0.03em] leading-[0.94] text-white">
                THAT MOVE
              </span>
              <span className="mt-2 flex flex-wrap items-center gap-2.5 text-[24px] sm:text-[32px] lg:text-[36px] font-black tracking-[-0.01em] leading-none">
                <span className="text-white">YOUR BUSINESS</span>
                <span className="italic font-black text-[#a8ef32] drop-shadow-[0_0_16px_rgba(168,239,50,0.28)]">
                  FORWARD.
                </span>
                <motion.a
                  href="#products"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  aria-label="Explore product categories"
                  className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-white/10 border border-white/15 backdrop-blur-xs align-middle"
                >
                  <PlayIcon className="w-2.5 h-2.5 text-white" />
                  <span className="w-3 h-3 rounded-full bg-[#a8ef32] shadow-[0_0_8px_#a8ef32]" />
                </motion.a>
              </span>
            </motion.h1>

            {/* Supporting Description */}
            <motion.p
              variants={fadeInUp}
              className="mt-5 text-[13px] sm:text-[15px] text-[#c3ceca] leading-[1.65] max-w-[440px] font-normal"
            >
              {COMPANY_INFO.legalName} supports automotive, woodworking, and retail businesses with
              industrial products, surface preparation solutions, and customer-focused distribution.
            </motion.p>

            {/* Pill Action Buttons */}
            <motion.div
              variants={fadeInUp}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <motion.a
                href="#/products"
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.15 }}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#a8ef32] hover:bg-[#baf74d] text-[#0b110f] px-6 py-3 text-[11px] font-black tracking-[0.14em] uppercase shadow-[0_0_26px_rgba(168,239,50,0.28)] transition-colors"
              >
                <span>Explore products</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5" />
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.15 }}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 hover:bg-white/12 hover:border-[#a8ef32]/60 text-white px-6 py-3 text-[11px] font-bold tracking-[0.14em] uppercase backdrop-blur-md transition-colors"
              >
                <CallIcon className="w-3.5 h-3.5 text-[#a8ef32]" />
                <span>Talk to our team</span>
              </motion.a>
            </motion.div>

            {/* Bracketed Highlight Spec Strip */}
            <motion.div
              variants={fadeInUp}
              className="mt-8 inline-flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2.5 rounded-lg border border-white/12 bg-black/40 backdrop-blur-sm text-[10px] font-bold tracking-[0.14em] uppercase text-[#a3b3ad]"
            >
              <span>
                [ ESTABLISHED: <strong className="text-white">{COMPANY_INFO.establishedYear}</strong> ]
              </span>
              <span>
                [ <strong className="text-white">{CATEGORIES.length}</strong> CORE CATEGORIES ]
              </span>
              <span>[ INDUSTRIAL DISTRIBUTION ]</span>
            </motion.div>
          </motion.div>

          {/* Right Side: Exact Reference Staggered Retail Photo Cross & Feature Card */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[445px] sm:pb-[138px]"
            >
              {/* 3x3 Cross Photo Mosaic */}
              <div className="grid grid-cols-[repeat(3,82px)] sm:grid-cols-[repeat(3,94px)] gap-2.5 w-fit mx-auto sm:mx-0">
                {/* Row 1 Col 1: Empty */}
                <div aria-hidden="true" />

                {/* Row 1 Col 2: Top Photo Tile */}
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  className="w-[82px] h-[82px] sm:w-[94px] sm:h-[94px] rounded-[18px] overflow-hidden border border-white/25 bg-[#121b18] shadow-xl"
                >
                  <img
                    src={retail1}
                    alt="Retail hardware store owner managing inventory"
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* Row 1 Col 3: Top-Right Small Accent Tile */}
                <motion.div
                  whileHover={{ scale: 1.06 }}
                  className="justify-self-end self-start sm:translate-x-10 w-[52px] h-[52px] sm:w-[58px] sm:h-[58px] rounded-[14px] overflow-hidden border border-white/25 bg-[#121b18] shadow-lg"
                >
                  <img
                    src={retail2}
                    alt="Retail industrial abrasives and tapes aisle"
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* Row 2 Col 1: Mid-Left Photo Tile */}
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  className="w-[82px] h-[82px] sm:w-[94px] sm:h-[94px] rounded-[18px] overflow-hidden border border-white/25 bg-[#121b18] shadow-xl"
                >
                  <img
                    src={retail5}
                    alt="Retail supply showroom manager"
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* Row 2 Col 2: Center Light Logo Tile */}
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  className="w-[82px] h-[82px] sm:w-[94px] sm:h-[94px] rounded-[18px] bg-white/95 border border-white shadow-[0_16px_36px_rgba(0,0,0,0.38)] flex items-center justify-center p-4"
                >
                  <svg
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-11 h-11 text-[#0b110f]"
                    aria-label="ADCOMAX emblem"
                  >
                    <path d="M16 4L5.5 27H11.5L16 16.5L20.5 27H26.5L16 4Z" fill="currentColor" />
                    <path d="M12.5 21H19.5L18 24.5H14L12.5 21Z" fill="currentColor" fillOpacity="0.85" />
                  </svg>
                </motion.div>

                {/* Row 2 Col 3: Mid-Right Photo Tile */}
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  className="w-[82px] h-[82px] sm:w-[94px] sm:h-[94px] rounded-[18px] overflow-hidden border border-white/25 bg-[#121b18] shadow-xl"
                >
                  <img
                    src={retail3}
                    alt="Retail counter customer order handover"
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* Row 3 Col 1: Bottom-Left Small Accent Tile */}
                <motion.div
                  whileHover={{ scale: 1.06 }}
                  className="justify-self-end self-center w-[52px] h-[52px] sm:w-[58px] sm:h-[58px] rounded-[14px] overflow-hidden border border-white/25 bg-[#121b18] shadow-lg"
                >
                  <img
                    src={heroBg}
                    alt="ADCOMAX distribution warehouse operations"
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* Row 3 Col 2: Bottom-Center Photo Tile */}
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  className="w-[82px] h-[82px] sm:w-[94px] sm:h-[94px] rounded-[18px] overflow-hidden border border-white/25 bg-[#121b18] shadow-xl"
                >
                  <img
                    src={retail6}
                    alt="Retail display rack of polishing pads and masking supplies"
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* Row 3 Col 3: Empty space occupied by lower-right card */}
                <div aria-hidden="true" />
              </div>

              {/* Bottom-Right Retail Collaboration Feature Card */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 sm:mt-0 sm:absolute sm:right-0 sm:bottom-0 w-full sm:w-[228px] rounded-2xl border border-white/20 bg-[#121b18]/80 backdrop-blur-md p-2.5 shadow-[0_22px_50px_rgba(0,0,0,0.5)]"
              >
                <div className="w-full h-[108px] rounded-xl overflow-hidden bg-[#0b110f]">
                  <img
                    src={retail7}
                    alt="Retail distribution specialists reviewing product samples"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* <div className="px-1 pt-2.5 pb-3">
                  <div className="text-[12px] font-extrabold text-white leading-tight">
                    {COMPANY_INFO.name} Enterprises
                  </div>
                  <p className="mt-1 text-[10px] text-[#c3ceca] leading-[1.45] m-0">
                    Supporting automotive, woodworking &amp; retail partners since Est.{' '}
                    {COMPANY_INFO.establishedYear}.
                  </p>
                </div> */}

                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full rounded-xl mt-2 bg-white hover:bg-[#a8ef32]  px-3 py-2 flex items-center justify-between text-[11px] font-extrabold transition-colors"
                >
                  <span className='text-red-500'>Contact us</span>
                  <span className="w-5 h-5 rounded-md bg-[#0b110f] text-white flex items-center justify-center">
                    <ArrowRightIcon className="w-3 h-3" />
                  </span>
                </motion.a>
              </motion.div>
            </motion.div>
          </div>
        </div>

  
      </div>

    </section>
  );
};

export default Hero;