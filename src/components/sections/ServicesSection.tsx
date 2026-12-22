import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Code2, Gauge, MessageCircle, ShieldCheck, Workflow } from 'lucide-react';
import type { PortfolioLocale } from '../../data/portfolioContent';

const serviceIcons = [Code2, ShieldCheck, Workflow, Gauge];

interface ServicesSectionProps {
  locale: PortfolioLocale;
  isArabic: boolean;
}

export function ServicesSection({ locale, isArabic }: ServicesSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="services-section section-wrap" id="services" data-spy>
      <div className="section-kicker">
        <span className="kicker-index">06</span>
        <span>{isArabic ? 'مجالات المساعدة' : 'HOW I CAN HELP'}</span>
        <span className="kicker-rule" />
        <span className="kicker-muted">FOCUSED ENGINEERING</span>
      </div>

      <div className="section-title-row">
        <div>
          <span className="micro-label">{locale.services.index}</span>
          <h2>{locale.services.title}</h2>
        </div>
        <p>{locale.services.intro}</p>
      </div>

      <div className="services-grid">
        {locale.services.items.map((service, index) => {
          const Icon = serviceIcons[index] ?? Code2;
          return (
            <motion.article
              className="service-module"
              key={service.title}
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{ duration: 0.45, delay: prefersReduced ? 0 : index * 0.07 }}
            >
              <div className="service-module-top">
                <span>0{index + 1}</span>
                <Icon size={22} />
              </div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <ArrowUpRight className="service-module-arrow" size={18} />
            </motion.article>
          );
        })}
      </div>

      <p className="service-note">
        <MessageCircle size={17} />
        {locale.services.note}
      </p>
    </section>
  );
}
