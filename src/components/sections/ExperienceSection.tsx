import { motion, useReducedMotion } from 'motion/react';
import type { PortfolioLocale } from '../../data/portfolioContent';

interface ExperienceSectionProps {
  locale: PortfolioLocale;
  isArabic: boolean;
}

export function ExperienceSection({ locale, isArabic }: ExperienceSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="experience-section section-wrap" id="experience" data-spy>
      <div className="section-kicker">
        <span className="kicker-index">04</span>
        <span>{isArabic ? 'الخبرة والتعليم' : 'EXPERIENCE & EDUCATION'}</span>
        <span className="kicker-rule" />
        <span className="kicker-muted">{isArabic ? 'محطات مهنية' : 'CAREER TIMELINE'}</span>
      </div>

      <div className="section-title-row">
        <div>
          <span className="micro-label">{locale.experience.index}</span>
          <h2>{locale.experience.title}</h2>
        </div>
        <p>{locale.experience.intro}</p>
      </div>

      <div className="timeline-grid">
        {locale.experience.items.map((item, index) => (
          <motion.article
            className="timeline-card"
            key={item.title}
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.45, delay: prefersReduced ? 0 : index * 0.08 }}
          >
            <div className="timeline-card-top">
              <span>0{index + 1}</span>
              <i />
            </div>
            <span className="timeline-date">{item.date}</span>
            <span className="timeline-kind">{item.kind}</span>
            <h3>{item.title}</h3>
            <strong>{item.organization}</strong>
            <p>{item.description}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
