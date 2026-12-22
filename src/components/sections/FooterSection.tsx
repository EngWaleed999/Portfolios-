import { ArrowUpRight } from 'lucide-react';
import type { PortfolioLocale } from '../../data/portfolioContent';

interface FooterSectionProps {
  locale: PortfolioLocale;
}

export function FooterSection({ locale }: FooterSectionProps) {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <a className="brand-lockup" href="#top">
          <span className="brand-emblem">
            W<span>.</span>
          </span>
          <span className="brand-identity">
            <strong>WALEED ALODINY</strong>
            <small>
              BACKEND ENGINEER <i /> SYSTEM BUILDER
            </small>
          </span>
        </a>
        <span className="footer-message">{locale.contact.footerNote}</span>
        <a className="footer-top" href="#top">
          {locale.misc.top}
          <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="footer-meta">
        <span>© {new Date().getFullYear()} Waleed Khaled Alodiny</span>
        <span>DESIGNED TO BUILD · ENGINEERED TO LAST</span>
        <span>BACKEND SYSTEMS · WORLDWIDE</span>
      </div>
    </footer>
  );
}
