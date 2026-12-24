import React from 'react';
import { motion } from 'framer-motion';
import { COMPANY_INFO, NAV_LINKS } from '../../data/content';

interface FooterProps {
  onNavigateHome?: (sectionId?: string) => void;
  onNavigateProducts?: (category?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateHome,
  onNavigateProducts,
}) => {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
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

  return (
    <footer>
      <div className="site-container">
        <div className="footer-top">
          <div>
            <motion.a
              className="brand"
              href="#home"
              onClick={(e) => handleLinkClick(e, '#home')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="brand-mark">A</span>
              <span>
                {COMPANY_INFO.name}
                <small>ENTERPRISES PRIVATE LIMITED</small>
              </span>
            </motion.a>
            <p className="footer-copy">
              Industrial, automotive and woodworking product distribution with a focus on customer
              requirements and support.
            </p>
          </div>

          <div className="footer-links">
            {NAV_LINKS.filter((item) => item.href !== '#home').map((link) => (
              <motion.a
                key={link.href}
                href={link.href === '#products' ? '#/products' : link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                whileHover={{ y: -2, color: 'var(--mint)' }}
                transition={{ duration: 0.15 }}
              >
                {link.label}
              </motion.a>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {currentYear} {COMPANY_INFO.legalName}. All rights reserved.
          </span>
          <span>Thiruvallur, Tamil Nadu, India</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;