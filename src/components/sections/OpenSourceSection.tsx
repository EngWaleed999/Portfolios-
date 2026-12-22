import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Check, ExternalLink, GitPullRequest } from 'lucide-react';
import type { PortfolioLocale } from '../../data/portfolioContent';
import { MagneticButton } from '../ps5/MagneticButton';

interface OpenSourceSectionProps {
  locale: PortfolioLocale;
  isArabic: boolean;
}

export function OpenSourceSection({ locale, isArabic }: OpenSourceSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="opensource-section section-wrap" id="open-source" data-spy>
      <div className="section-kicker">
        <span className="kicker-index">03</span>
        <span>OPEN SOURCE</span>
        <span className="kicker-rule" />
        <span className="kicker-muted">COMMUNITY CONTRIBUTIONS</span>
      </div>

      <div className="section-title-row">
        <div>
          <span className="micro-label">{locale.openSource.index}</span>
          <h2>{locale.openSource.title}</h2>
        </div>
        <p>{locale.openSource.intro}</p>
      </div>

      <motion.article
        className="oss-console"
        initial={prefersReduced ? false : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.16 }}
        transition={{ duration: 0.5 }}
      >
        <div className="oss-console-top">
          <div className="oss-project-brand">
            <span>
              <GitPullRequest size={24} />
            </span>
            <div>
              <small>{locale.openSource.category}</small>
              <h3>{locale.openSource.project}</h3>
            </div>
          </div>
          <span className="oss-status">
            <i />
            {locale.openSource.status}
          </span>
        </div>

        <div className="oss-pr-title">
          <span className="micro-label">PULL REQUEST #6368</span>
          <h4>{locale.openSource.prTitle}</h4>
        </div>

        <div className="oss-problem">
          <span className="fact-label">
            <span>!</span> {locale.openSource.issueLabel}
          </span>
          <p>{locale.openSource.issueText}</p>
        </div>

        <div className="oss-before-after">
          <div>
            <span className="fact-label">{locale.openSource.beforeTitle}</span>
            <p>{locale.openSource.beforeText}</p>
          </div>
          <div>
            <span className="fact-label">{locale.openSource.afterTitle}</span>
            <p>{locale.openSource.afterText}</p>
          </div>
        </div>

        <div className="oss-console-bottom">
          <span>
            <Check size={16} /> {locale.openSource.verification}
          </span>
          <span>{locale.openSource.caveat}</span>
          <div className="oss-actions">
            <a href={locale.openSource.issueLink} target="_blank" rel="noreferrer">
              {isArabic ? 'عرض المشكلة' : 'View issue'}
              <ExternalLink size={15} />
            </a>
            <MagneticButton
              as="a"
              className="action-primary action-compact"
              href={locale.openSource.prLink}
              target="_blank"
              rel="noreferrer"
            >
              <span>{locale.openSource.cta}</span>
              <ArrowUpRight size={16} />
            </MagneticButton>
          </div>
        </div>
      </motion.article>
    </section>
  );
}
