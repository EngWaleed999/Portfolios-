import { motion, useReducedMotion } from 'motion/react';
import { Layers3, Server } from 'lucide-react';
import type { PortfolioLocale } from '../../data/portfolioContent';

interface SkillsSectionProps {
  locale: PortfolioLocale;
  isArabic: boolean;
}

export function SkillsSection({ locale, isArabic }: SkillsSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="skills-section section-wrap" id="skills" data-spy>
      <div className="section-kicker">
        <span className="kicker-index">05</span>
        <span>{isArabic ? 'مجموعة الأدوات' : 'TECH STACK'}</span>
        <span className="kicker-rule" />
        <span className="kicker-muted">{isArabic ? 'تقنيات أستخدمها' : 'TOOLS I WORK WITH'}</span>
      </div>

      <div className="section-title-row">
        <div>
          <span className="micro-label">{locale.skills.index}</span>
          <h2>{locale.skills.title}</h2>
        </div>
        <p>{locale.skills.intro}</p>
      </div>

      <div className="skills-matrix">
        {locale.skills.groups.map((group, index) => (
          <motion.article
            className="skill-module"
            key={group.title}
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.45, delay: prefersReduced ? 0 : index * 0.07 }}
          >
            <div className="skill-module-top">
              <span>MODULE 0{index + 1}</span>
              <Layers3 size={18} />
            </div>
            <h3>{group.title}</h3>
            <div className="tech-chips">
              {group.items.map((item) => (
                <span key={item} data-tech={item}>
                  {item}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>

      <p className="cloud-note">
        <Server size={17} />
        {locale.skills.cloud}
      </p>
    </section>
  );
}
