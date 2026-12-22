import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Code2, Download, Globe, Menu, X } from 'lucide-react';
import type { Language, NavEntry } from '../../data/portfolioContent';
import { GITHUB_URL } from '../../data/portfolioContent';
import { MagneticButton } from './MagneticButton';

interface TopBarProps {
  nav: NavEntry[];
  activeSection: string;
  language: Language;
  menuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
  onToggleLanguage: () => void;
  onDownloadCv: () => void;
}

export function TopBar({
  nav,
  activeSection,
  language,
  menuOpen,
  onToggleMenu,
  onCloseMenu,
  onToggleLanguage,
  onDownloadCv,
}: TopBarProps) {
  const isArabic = language === 'ar';

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <a className="brand-lockup" href="#top" aria-label="Waleed Alodiny — home">
          <span className="brand-emblem">
            W<span>.</span>
          </span>
          <span className="brand-identity">
            <strong>WALEED ALODINY</strong>
            <small>
              SOFTWARE ENGINEER <i /> SYSTEM BUILDER
            </small>
          </span>
        </a>

        <nav className="main-nav" aria-label={isArabic ? 'التنقل الرئيسي' : 'Main navigation'}>
          {nav.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <a
                className={isActive ? 'nav-link is-active' : 'nav-link'}
                href={item.href}
                key={item.href}
                aria-current={isActive ? 'page' : undefined}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    className="nav-focus-pill"
                    layoutId="ps5-nav-focus"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="control-center-shortcuts" aria-label={isArabic ? 'اختصارات سريعة' : 'Quick shortcuts'}>
          <a href={GITHUB_URL} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub">
            <Code2 size={18} />
          </a>
          <button
            type="button"
            onClick={onDownloadCv}
            aria-label={isArabic ? 'تنزيل السيرة الذاتية' : 'Download CV'}
            title={isArabic ? 'تنزيل السيرة الذاتية' : 'Download CV'}
          >
            <Download size={18} />
          </button>
        </div>

        <div className="topbar-actions">
          <span className="online-indicator" title={isArabic ? 'متاح للفرص' : 'Available for opportunities'}>
            <i />
            <span>{isArabic ? 'متاح' : 'AVAILABLE'}</span>
          </span>

          <button
            className="language-toggle"
            type="button"
            onClick={onToggleLanguage}
            aria-label={isArabic ? 'Switch language to English' : 'تغيير اللغة إلى العربية'}
          >
            <Globe size={16} />
            {isArabic ? 'EN' : 'عربي'}
          </button>

          <MagneticButton as="a" className="topbar-cta" href="#contact" strength={0.2}>
            <span>{isArabic ? 'ابدأ محادثة' : 'Let’s talk'}</span>
            <ArrowUpRight size={16} />
          </MagneticButton>

          <button
            className="menu-toggle"
            type="button"
            onClick={onToggleMenu}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-nav"
            aria-label={isArabic ? 'التنقل الرئيسي' : 'Mobile navigation'}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            {nav.map((item) => (
              <a href={item.href} key={item.href} onClick={onCloseMenu}>
                {item.label}
                <ArrowUpRight size={16} />
              </a>
            ))}
            <a href="#services" onClick={onCloseMenu}>
              {isArabic ? 'الخدمات' : 'Services'}
              <ArrowUpRight size={16} />
            </a>
            <a href="#contact" onClick={onCloseMenu}>
              {isArabic ? 'تواصل' : 'Contact'}
              <ArrowUpRight size={16} />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
