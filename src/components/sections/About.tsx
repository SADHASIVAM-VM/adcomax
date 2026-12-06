import React from 'react';
import { motion } from 'framer-motion';
import { COMPANY_INFO, ABOUT_FEATURES, CATEGORIES } from '../../data/content';
import { catalogueProducts } from '../../data/products';
import {
  ArrowUpRightIcon,
  BoxIcon,
  CheckCircleIcon,
  DocumentIcon,
  GroupIcon,
  LocationIcon,
} from '@astraicons/react/linear';
import {
  fadeInUp,
  fadeInLeft,
  fadeInRight,
  staggerContainer,
  staggerItem,
} from '../../lib/animations';

const PILLAR_DETAILS: Record<
  string,
  { num: string; icon: React.ReactNode; summary: string }
> = {
  'Customer requirement focus': {
    num: '01',
    icon: <CheckCircleIcon className="w-5 h-5" />,
    summary: 'Aligning product selection and supply responsiveness with real workshop requirements.',
  },
  'Stock planning support': {
    num: '02',
    icon: <BoxIcon className="w-5 h-5" />,
    summary: 'Planning support that accounts for ongoing usage, reorder cycles, and product needs.',
  },
  'Technical information': {
    num: '03',
    icon: <DocumentIcon className="w-5 h-5" />,
    summary: 'Sharing product-related technical information and practical expertise with buyers.',
  },
  'Customer training': {
    num: '04',
    icon: <GroupIcon className="w-5 h-5" />,
    summary: 'Guidance and training built into our customer-focused distribution approach.',
  },
};

export const About: React.FC = () => {
  return (
    <section
      className="py-20 md:py-24 bg-[#eef6ee]/70 border-y border-[var(--line)]"
      id="about"
    >
      <div className="site-container space-y-12">
        {/* Top Asymmetric Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <motion.div
            className="lg:col-span-6"
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="w-6 h-[2px] bg-[var(--green)]" />
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[var(--green)]">
                Who We Are · Est. {COMPANY_INFO.establishedYear}
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-[var(--teal)] leading-[1.08] tracking-[-0.025em] m-0">
              Focused on your requirements.{' '}
              <span className="text-[var(--green)]">
                Committed to dependable support.
              </span>
            </h2>
          </motion.div>

          <motion.div
            className="lg:col-span-6 border-l-2 border-[#c2d856] pl-5 sm:pl-6 space-y-3"
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            <p className="text-[14px] sm:text-[15px] text-[#45645a] leading-[1.75] m-0">
              <strong className="text-[var(--forest)] font-bold">
                {COMPANY_INFO.legalName}
              </strong>{' '}
              is a distribution business serving automotive industries, the woodworking segment and
              retail. The company profile highlights initiatives such as stock planning, customer
              training, sharing technical information and providing expertise to address customer
              requirements.
            </p>
            <p className="text-[14px] sm:text-[15px] text-[var(--muted)] leading-[1.7] m-0">
              We aim to build lasting business relationships through responsive communication and
              product-focused support.
            </p>
          </motion.div>
        </div>

        {/* Bottom Architectural Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Dark Anchor Positioning Card */}
          <motion.div
            className="lg:col-span-5 relative rounded-2xl bg-[#151e1e] text-white p-7 sm:p-8 flex flex-col justify-between overflow-hidden shadow-[0_20px_50px_rgba(5,52,56,0.16)]"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            whileHover={{ y: -3 }}
            transition={{ duration: 0.25 }}
          >
            {/* Subtle Ambient Radial Highlight */}
            <div className="absolute -right-20 -top-20 w-64 h-64 rounded-full bg-[#c2d856]/15 blur-2xl pointer-events-none" />
            <div className="absolute -left-16 -bottom-16 w-52 h-52 rounded-full bg-[var(--green)]/15 blur-2xl pointer-events-none" />

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#c2d856]">
                  <span className="w-2 h-2 rounded-full bg-[#c2d856]" />
                  About {COMPANY_INFO.name}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-extrabold tracking-[0.14em] uppercase text-white">
                  Est. {COMPANY_INFO.establishedYear}
                </span>
              </div>

              <h3 className="mt-8 text-3xl sm:text-[34px] font-black leading-[1.08] tracking-[-0.02em] text-white">
                More than products.
                <span className="block text-[#c2d856] italic font-semibold mt-1">
                  A supply partner.
                </span>
              </h3>

              <p className="mt-4 text-[13px] sm:text-[14px] text-[#c7d3d0] leading-relaxed max-w-sm">
                Understanding requirements. Supporting day-to-day industrial, automotive, and
                woodworking operations with reliable distribution.
              </p>
            </div>

            <div className="relative z-10 mt-8 pt-5 border-t border-white/15 grid grid-cols-2 gap-4">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#9eb0ad]">
                  Headquarters
                </div>
                <div className="mt-1 inline-flex items-center gap-1.5 text-xs font-bold text-white">
                  <LocationIcon className="w-3.5 h-3.5 text-[#c2d856] shrink-0" />
                  <span>{COMPANY_INFO.locationSummary}</span>
                </div>
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#9eb0ad]">
                  Coverage
                </div>
                <div className="mt-1 text-xs font-bold text-white">
                  {catalogueProducts.length} Items · {CATEGORIES.length} Categories
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right 2x2 Operational Pillar Cards + Action Footer */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-4">
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
            >
              {ABOUT_FEATURES.map((feature, index) => {
                const detail = PILLAR_DETAILS[feature] || {
                  num: `0${index + 1}`,
                  icon: <CheckCircleIcon className="w-5 h-5" />,
                  summary: 'Dedicated distribution and customer support.',
                };

                return (
                  <motion.div
                    key={feature}
                    variants={staggerItem}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="group bg-white rounded-2xl border border-[var(--line)] hover:border-[var(--green)] p-5 sm:p-6 flex flex-col justify-between shadow-xs hover:shadow-[var(--shadow)] transition-all"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="w-10 h-10 rounded-xl bg-[#eaf8e5] text-[var(--forest)] group-hover:bg-[var(--forest)] group-hover:text-white flex items-center justify-center transition-colors">
                        {detail.icon}
                      </span>
                      <span className="text-xs font-black tracking-[0.16em] text-[#9bb3a8] group-hover:text-[var(--green)] transition-colors">
                        {detail.num}
                      </span>
                    </div>

                    <div className="mt-5">
                      <h3 className="text-[16px] font-extrabold text-[var(--forest)] m-0">
                        {feature}
                      </h3>
                      <p className="mt-1.5 text-[12px] text-[var(--muted)] leading-[1.65] m-0">
                        {detail.summary}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Bottom Summary Bar */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white rounded-2xl border border-[var(--line)] px-5 py-4 flex flex-wrap items-center justify-between gap-4"
            >
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs font-bold text-[var(--forest)]">
                <span>Automotive</span>
                <span className="text-[var(--green)]" aria-hidden="true">•</span>
                <span>Woodworking</span>
                <span className="text-[var(--green)]" aria-hidden="true">•</span>
                <span>Retail Distribution</span>
              </div>

              <motion.a
                href="#contact"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#dd642d] hover:text-[var(--forest)] transition-colors"
              >
                <span>Connect with our team</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5" />
              </motion.a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;