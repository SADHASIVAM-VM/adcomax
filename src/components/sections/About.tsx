import React from 'react';
import { motion } from 'framer-motion';
import { COMPANY_INFO } from '../../data/content';
import { catalogueProducts } from '../../data/products';
import {
  ArrowUpRightIcon,
  BoxIcon,
  DocumentIcon,
  GroupIcon,
  Menu2Icon,
  PlusIcon,
  SettingsIcon,
  ShieldIcon,
  StarIcon,
  TruckIcon,
} from '@astraicons/react/linear';
import { fadeInUp, staggerContainer, staggerItem } from '../../lib/animations';

const AdcomaxMark: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M16 4L5.5 27H11.5L16 16.5L20.5 27H26.5L16 4Z"
      fill="currentColor"
    />
    <path d="M12.5 21H19.5L18 24.5H14L12.5 21Z" fill="currentColor" fillOpacity="0.8" />
  </svg>
);

export const About: React.FC = () => {
  return (
    <section
      className="py-20 md:py-24 bg-[#f5f8f6] border-y border-[var(--line)]"
      id="about"
    >
      <div className="site-container">
        {/* Compact Section Heading */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full bg-white border border-[var(--line)] text-[11px] font-extrabold uppercase tracking-[0.2em] text-[var(--green)] shadow-2xs mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--lime)]" />
            <span>Who We Are · Est. {COMPANY_INFO.establishedYear}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-[var(--teal)] leading-[1.08] tracking-[-0.025em] m-0">
            Focused on your requirements.{' '}
            <span className="text-[var(--green)]">Dependable support.</span>
          </h2>
        </motion.div>

        {/* 3-Column Frosted Architectural Bento Showcase */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {/* COLUMN 1 */}
          <div className="flex flex-col gap-5">
            {/* Tile 1: Concentric Supply Hub Ring */}
            <motion.div
              variants={staggerItem}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className="relative rounded-3xl bg-gradient-to-br from-[#eef4f0] to-[#e4ede8] border border-white/80 shadow-[0_14px_35px_rgba(5,52,56,0.06)] p-6 min-h-[225px] flex items-center justify-center overflow-hidden"
            >
              {/* Concentric rings */}
              <div className="absolute w-56 h-56 rounded-full border border-white/75 bg-white/20 pointer-events-none" />
              <div className="absolute w-40 h-40 rounded-full border border-white/90 bg-white/35 pointer-events-none" />

              <div className="relative z-10 flex items-center justify-center gap-3 sm:gap-4">
                <div className="w-11 h-11 rounded-full bg-white/85 border border-white shadow-sm flex items-center justify-center text-[var(--green)]">
                  <DocumentIcon className="w-5 h-5" />
                </div>

                <span className="text-[10px] text-[var(--green)]/60 select-none" aria-hidden="true">
                  ◁
                </span>

                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#23b886] via-[#128f66] to-[#044B39] border-4 border-white/80 shadow-[0_14px_32px_rgba(4,75,57,0.28)] flex items-center justify-center text-white">
                  <AdcomaxMark className="w-9 h-9" />
                </div>

                <span className="text-[10px] text-[var(--green)]/60 select-none" aria-hidden="true">
                  ▷
                </span>

                <div className="w-11 h-11 rounded-full bg-white/85 border border-white shadow-sm flex items-center justify-center text-[var(--green)]">
                  <GroupIcon className="w-5 h-5" />
                </div>
              </div>
            </motion.div>

            {/* Tile 2: Modular Requirement Focus */}
            <motion.div
              variants={staggerItem}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className="relative flex-1 rounded-3xl bg-gradient-to-br from-[#eef4f0] to-[#e4ede8] border border-white/80 shadow-[0_14px_35px_rgba(5,52,56,0.06)] p-6 sm:p-7 flex flex-col justify-between overflow-hidden min-h-[300px]"
            >
              {/* Modular UI Block Illustration */}
              <div className="relative my-auto py-4 flex items-center justify-center">
                {/* Faint outer architectural outline */}
                <div className="relative w-60 h-36 rounded-2xl border border-[#c5d8cd] flex items-center justify-end p-2.5 gap-2">
                  {/* Left floating chip */}
                  <div className="absolute -left-5 top-1/2 -translate-y-1/2 flex items-center">
                    <div className="px-3.5 py-2 rounded-full bg-white/90 border border-white shadow-sm flex items-center gap-1.5">
                      <span className="w-5 h-1.5 rounded-full bg-[var(--green)]" />
                    </div>
                    <div className="w-4 h-[1px] bg-[#b9cfc3]" />
                  </div>

                  {/* Two stacked modular squares */}
                  <div className="flex flex-col gap-2">
                    <div className="relative w-14 h-14 rounded-xl bg-gradient-to-br from-[#23b886] to-[#044B39] shadow-[0_10px_24px_rgba(4,75,57,0.28)] flex items-center justify-center text-white border border-white/40">
                      <PlusIcon className="w-6 h-6" />
                      {/* Pointer cursor accent */}
                      <svg
                        viewBox="0 0 18 18"
                        className="w-4 h-4 absolute -bottom-1.5 -right-1.5 text-white drop-shadow"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M2 2L14 7L8.5 9.5L6 15L2 2Z" />
                      </svg>
                    </div>
                    <div className="w-14 h-14 rounded-xl bg-white/75 border border-white shadow-xs flex items-center justify-center text-[var(--green)]">
                      <AdcomaxMark className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Tall glass card alongside */}
                  <div className="w-16 h-[120px] rounded-xl bg-white/60 border border-white/90 shadow-inner" />
                </div>
              </div>

              <div className="pt-2 text-left">
                <h3 className="text-[20px] font-black leading-[1.15] text-[var(--forest)] m-0">
                  Customer-Focused
                  <span className="block text-[var(--green)]">Requirements</span>
                </h3>
                <p className="mt-2 text-[12px] sm:text-[13px] text-[var(--muted)] leading-[1.6] m-0">
                  Aligning product selection, technical guidance, and stock planning with real
                  workshop needs.
                </p>
              </div>
            </motion.div>
          </div>

          {/* COLUMN 2 (Centerpiece) */}
          <div className="flex flex-col gap-5">
            {/* Tile 3: Brand Wordmark Pill */}
            <motion.div
              variants={staggerItem}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
              className="relative rounded-3xl bg-gradient-to-br from-[#eef4f0] to-[#e4ede8] border border-white/80 shadow-[0_14px_35px_rgba(5,52,56,0.06)] px-6 py-5 flex items-center justify-center gap-3 overflow-hidden"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#23b886] to-[#044B39] shadow-[0_8px_18px_rgba(4,75,57,0.25)] flex items-center justify-center text-white">
                <AdcomaxMark className="w-5 h-5" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-black tracking-[-0.02em] text-[var(--forest)]">
                  {COMPANY_INFO.name}
                </span>
                <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[var(--green)]">
                  Est. {COMPANY_INFO.establishedYear}
                </span>
              </div>
            </motion.div>

            {/* Tile 4: Isometric 3D Hub Showcase */}
            <motion.div
              variants={staggerItem}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className="relative flex-1 rounded-3xl bg-gradient-to-b from-[#edf3ef] to-[#e2ece6] border border-white/80 shadow-[0_16px_40px_rgba(5,52,56,0.08)] p-6 sm:p-7 flex flex-col justify-between items-center text-center overflow-hidden min-h-[430px]"
            >
              {/* Top Floating Connected Pills */}
              <div className="relative z-10 w-full flex items-center justify-between gap-2 px-1 pt-1">
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 border border-white shadow-xs text-[11px] font-bold text-[var(--forest)]">
                  <BoxIcon className="w-3.5 h-3.5 text-[var(--green)]" />
                  <span>Stock Planning</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 border border-white shadow-xs text-[11px] font-bold text-[var(--forest)]">
                  <Menu2Icon className="w-3.5 h-3.5 text-[var(--green)]" />
                  <span>Tech Support</span>
                </div>
              </div>

              {/* Subtle SVG Orthogonal Connector Lines */}
              <svg
                viewBox="0 0 260 56"
                className="w-56 h-11 -my-2 text-[#b9cfc3] pointer-events-none"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M42 0 V18 L112 46"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <path
                  d="M218 0 V18 L148 46"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
              </svg>

              {/* Isometric Layered Rings + Glowing 3D Emblem Tile */}
              <div className="relative my-2 flex items-center justify-center w-52 h-44">
                <div
                  className="absolute w-44 h-44 rounded-3xl border border-white/80 bg-white/25"
                  style={{ transform: 'rotateX(58deg) rotateZ(45deg)' }}
                />
                <div
                  className="absolute w-32 h-32 rounded-2xl border border-white bg-white/45"
                  style={{ transform: 'rotateX(58deg) rotateZ(45deg)' }}
                />
                <div
                  className="relative z-10 w-24 h-24 rounded-2xl bg-gradient-to-br from-[#28c58f] via-[#17986c] to-[#044B39] border-2 border-white/75 shadow-[0_22px_40px_rgba(4,75,57,0.36)] flex items-center justify-center text-white"
                  style={{ transform: 'rotateX(52deg) rotateZ(45deg)' }}
                >
                  <AdcomaxMark className="w-11 h-11 -rotate-45" />
                </div>
              </div>

              {/* Bottom Centered Summary */}
              <div className="relative z-10 pt-2 max-w-[270px]">
                <h3 className="text-[22px] sm:text-[24px] font-black leading-[1.12] text-[var(--forest)] m-0">
                  Dependable
                  <span className="block text-[var(--green)]">Supply Partner</span>
                </h3>
                <p className="mt-2.5 text-[12px] sm:text-[13px] text-[var(--muted)] leading-[1.6] m-0">
                  {COMPANY_INFO.legalName} serves automotive, woodworking, and retail businesses
                  with reliable distribution support.
                </p>
              </div>
            </motion.div>
          </div>

          {/* COLUMN 3 */}
          <div className="flex flex-col gap-5">
            {/* Tile 5: Trusted Padlock / Operational Assurance Card */}
            <motion.div
              variants={staggerItem}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className="relative flex-1 rounded-3xl bg-gradient-to-br from-[#eef4f0] to-[#e4ede8] border border-white/80 shadow-[0_14px_35px_rgba(5,52,56,0.06)] p-6 sm:p-7 flex flex-col justify-between items-center text-center overflow-hidden min-h-[290px]"
            >
              <div className="relative z-10">
                <p className="text-[13px] sm:text-[14px] font-bold text-[var(--forest)] leading-snug m-0">
                  Supplied with confidence
                  <span className="block text-[var(--muted)] font-semibold">
                    consistent product quality
                  </span>
                </p>
              </div>

              {/* Architectural Padlock / Seal Graphic */}
              <div className="relative my-auto pt-4 flex items-center justify-center">
                <div className="absolute w-44 h-44 rounded-full border border-white/80 bg-white/25 pointer-events-none" />
                <div className="relative flex flex-col items-center">
                  {/* Shackle Arch */}
                  <div className="w-16 h-11 rounded-t-full border-[7px] border-b-0 border-[#1EA97B] -mb-3 shadow-xs" />
                  {/* Lock Circular Body */}
                  <div className="relative z-10 w-28 h-28 rounded-full bg-white/85 border-2 border-white shadow-[0_14px_32px_rgba(5,52,56,0.12)] flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#23b886] via-[#128f66] to-[#044B39] flex items-center justify-center text-white shadow-inner">
                      <AdcomaxMark className="w-9 h-9" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Tile 6: Circular Segmented Catalogue Dial */}
            <motion.div
              variants={staggerItem}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className="relative rounded-3xl bg-gradient-to-br from-[#eef4f0] to-[#e4ede8] border border-white/80 shadow-[0_14px_35px_rgba(5,52,56,0.06)] p-6 min-h-[235px] flex items-center justify-center overflow-hidden"
            >
              {/* Circular Dial Container */}
              <div className="relative w-48 h-48 rounded-full bg-white/60 border border-white shadow-inner flex items-center justify-center">
                {/* Perimeter Icons */}
                <span className="absolute top-2.5 left-1/2 -translate-x-1/2 text-[var(--muted)]/70">
                  <DocumentIcon className="w-3.5 h-3.5" />
                </span>
                <span className="absolute top-7 right-6 text-[var(--muted)]/70">
                  <TruckIcon className="w-3.5 h-3.5" />
                </span>
                <span className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-8 rounded-full bg-white border border-[var(--line)] shadow-xs flex items-center justify-center text-[var(--forest)]">
                  <BoxIcon className="w-3.5 h-3.5" />
                </span>
                <span className="absolute bottom-7 right-6 text-[var(--muted)]/70">
                  <GroupIcon className="w-3.5 h-3.5" />
                </span>
                <span className="absolute bottom-2.5 left-1/2 -translate-x-1/2 text-[var(--muted)]/70">
                  <ShieldIcon className="w-3.5 h-3.5" />
                </span>
                <span className="absolute bottom-7 left-6 text-[var(--muted)]/70">
                  <SettingsIcon className="w-3.5 h-3.5" />
                </span>
                <span className="absolute top-7 left-6 text-[var(--muted)]/70">
                  <StarIcon className="w-3.5 h-3.5" />
                </span>

                {/* Left Segmented Progress Ticks */}
                <div
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 flex flex-col gap-1"
                  aria-hidden="true"
                >
                  {[0.25, 0.35, 0.5, 0.7, 0.9, 1, 0.8, 0.55].map((opacity, idx) => (
                    <span
                      key={idx}
                      className="w-2.5 h-1 rounded-full bg-[var(--green)]"
                      style={{ opacity }}
                    />
                  ))}
                </div>

                {/* Central Glowing Stat Circle */}
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#23b886] via-[#128f66] to-[#044B39] border-4 border-white shadow-[0_12px_28px_rgba(4,75,57,0.28)] flex flex-col items-center justify-center text-white text-center">
                  <span className="text-2xl font-black leading-none tracking-tight">
                    {catalogueProducts.length}
                  </span>
                  <span className="mt-1 text-[9px] font-bold uppercase tracking-wider text-white/85">
                    Products
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

       
      </div>
    </section>
  );
};

export default About;