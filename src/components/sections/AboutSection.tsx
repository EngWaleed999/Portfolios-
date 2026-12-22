import { motion, useReducedMotion } from 'motion/react';
import type { PortfolioLocale } from '../../data/portfolioContent';

interface AboutSectionProps {
  locale: PortfolioLocale;
  isArabic: boolean;
}

export function AboutSection({ locale, isArabic }: AboutSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="about-section section-wrap" id="about" data-spy>
      <motion.div
        className="section-kicker"
        initial={prefersReduced ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45 }}
      >
        <span className="kicker-index">01</span>
        <span>{isArabic ? 'من أنا' : 'ABOUT ME'}</span>
        <span className="kicker-rule" />
        <span className="kicker-muted">{isArabic ? 'الشخص خلف الأنظمة' : 'THE PERSON BEHIND THE SYSTEMS'}</span>
      </motion.div>

      <motion.div
        className="about-console"
        initial={prefersReduced ? false : { opacity: 0, y: 24, scale: 0.985 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.16 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="about-monogram">
          <span>WA</span>
          <i>.</i>
          <div className="monogram-orbit" />
          <small>{isArabic ? 'من الفكرة إلى التنفيذ' : 'FROM IDEA TO IMPLEMENTATION'}</small>
        </div>

        <div className="about-copy">
          <span className="micro-label">{locale.about.index}</span>
          <h2>{locale.about.title}</h2>
          <p className="about-lead">{locale.about.lead}</p>
          <p>{locale.about.detail}</p>
          <p>{locale.about.close}</p>
          <div className="about-tags">
            {locale.about.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
