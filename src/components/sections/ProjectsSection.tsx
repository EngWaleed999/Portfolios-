import { type KeyboardEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Maximize2 } from 'lucide-react';
import type { PortfolioLocale } from '../../data/portfolioContent';
import { MagneticButton } from '../ps5/MagneticButton';

interface ProjectsSectionProps {
  locale: PortfolioLocale;
  isArabic: boolean;
  activeProjectIndex: number;
  onSelectProject: (index: number) => void;
  onMoveProject: (direction: number) => void;
  onLaunchProject: (index: number) => void;
}

export function ProjectsSection({
  locale,
  isArabic,
  activeProjectIndex,
  onSelectProject,
  onMoveProject,
  onLaunchProject,
}: ProjectsSectionProps) {
  const prefersReduced = useReducedMotion();
  const projects = locale.work.projects;
  const activeProject = projects[activeProjectIndex] ?? projects[0];

  const handleProjectKeys = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      onMoveProject(isArabic ? -1 : 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      onMoveProject(isArabic ? 1 : -1);
    }
  };

  return (
    <>
      <section className="workspace-section section-wrap" id="work" data-spy>
        <div className="section-kicker">
          <span className="kicker-index">02</span>
          <span>{isArabic ? 'مكتبة المشاريع' : 'PROJECT LIBRARY'}</span>
          <span className="kicker-rule" />
          <span className="kicker-muted">{isArabic ? 'اختر مشروعًا لاستكشافه' : 'SELECT A PROJECT TO EXPLORE'}</span>
        </div>

        <div className="section-title-row">
          <div>
            <span className="micro-label">{locale.work.index}</span>
            <h2>{locale.work.title}</h2>
          </div>
          <p>{locale.work.intro}</p>
        </div>

        <div className="project-selector-pills" role="tablist" aria-label={isArabic ? 'تبديل المشاريع' : 'Switch projects'}>
          {projects.map((proj, index) => (
            <button
              key={proj.id}
              type="button"
              role="tab"
              aria-selected={activeProjectIndex === index}
              className={activeProjectIndex === index ? 'project-pill is-active' : 'project-pill'}
              onClick={() => onSelectProject(index)}
              style={
                activeProjectIndex === index
                  ? { borderColor: proj.theme.accent, boxShadow: `0 0 24px ${proj.theme.glow}` }
                  : undefined
              }
            >
              <span>{proj.number}</span>
              <span>{proj.title}</span>
            </button>
          ))}
        </div>

        <div className="project-workspace" onKeyDown={handleProjectKeys}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              className="project-detail-panel"
              aria-live="polite"
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              style={{
                borderColor: activeProject.theme.accent,
              }}
            >
              <div className="detail-panel-top">
                <span className="detail-panel-index">
                  <i className="selected-pulse" style={{ background: activeProject.theme.secondary }} />
                  {isArabic ? 'تفاصيل المشروع' : 'PROJECT OVERVIEW'}
                </span>
                <div className="detail-panel-top-right">
                  <span className="detail-panel-period">{activeProject.period}</span>
                  <MagneticButton
                    as="button"
                    className="cinematic-mini-btn"
                    onClick={() => onLaunchProject(activeProjectIndex)}
                    strength={0.18}
                  >
                    <Maximize2 size={14} />
                    <span>{isArabic ? 'عرض سينمائي' : 'Cinematic view'}</span>
                  </MagneticButton>
                </div>
              </div>

              <div className="selected-project-heading">
                <span className="selected-project-number">/{activeProject.number}</span>
                <div>
                  <span className="project-tagline">{activeProject.tag}</span>
                  <h3>{activeProject.title}</h3>
                  <p>{activeProject.summary}</p>
                </div>
              </div>

              <div className="selected-project-facts">
                <div>
                  <span className="fact-label">
                    <span>01</span> {locale.work.challenge}
                  </span>
                  <p>{activeProject.challenge}</p>
                </div>
                <div>
                  <span className="fact-label">
                    <span>02</span> {locale.work.approach}
                  </span>
                  <p>{activeProject.approach}</p>
                </div>
                <div className="fact-result">
                  <span className="fact-label">
                    <span>03</span> {locale.work.outcome}
                  </span>
                  <p>{activeProject.outcome}</p>
                </div>
              </div>

              <div className="detail-panel-bottom">
                <div className="selected-stack">
                  <span className="stack-caption">{isArabic ? 'التقنيات المستخدمة' : 'TECH STACK'}</span>
                  <motion.div
                    className="tech-chips"
                    initial={prefersReduced ? false : 'hidden'}
                    animate="visible"
                    variants={{
                      hidden: {},
                      visible: { transition: { staggerChildren: 0.035 } },
                    }}
                  >
                    {activeProject.stack.map((tech) => (
                      <motion.span
                        key={tech}
                        data-tech={tech}
                        variants={
                          prefersReduced
                            ? undefined
                            : {
                                hidden: { opacity: 0, y: 6, scale: 0.94 },
                                visible: { opacity: 1, y: 0, scale: 1 },
                              }
                        }
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </motion.div>
                </div>

                <div className="selected-project-action">
                  <strong>{activeProject.highlight}</strong>
                  {activeProject.link ? (
                    <a href={activeProject.link} target="_blank" rel="noreferrer">
                      {activeProject.linkLabel}
                      <ExternalLink size={16} />
                    </a>
                  ) : (
                    <a href="#contact">
                      {isArabic ? 'ناقش مشروعًا مشابهًا' : 'Discuss similar work'}
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </div>

              <div className="project-controls">
                <span>
                  {isArabic ? 'استخدم الأسهم للتنقل بين المشاريع' : 'USE ARROW KEYS TO BROWSE PROJECTS'}
                </span>
                <div>
                  <button
                    type="button"
                    onClick={() => onMoveProject(isArabic ? 1 : -1)}
                    aria-label={isArabic ? 'المشروع السابق' : 'Previous project'}
                  >
                    <ArrowLeft size={17} />
                  </button>
                  <span>
                    {String(activeProjectIndex + 1).padStart(2, '0')} <i>/</i>{' '}
                    {String(projects.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={() => onMoveProject(isArabic ? -1 : 1)}
                    aria-label={isArabic ? 'المشروع التالي' : 'Next project'}
                  >
                    <ArrowRight size={17} />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <motion.section
        className="metrics-band section-wrap"
        id="metrics"
        initial={prefersReduced ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.16 }}
        transition={{ duration: 0.5 }}
      >
        <div className="metrics-band-heading">
          <span className="micro-label">{locale.metrics.label}</span>
          <h2>{locale.metrics.title}</h2>
          <p>{locale.metrics.note}</p>
        </div>

        <div className="metrics-data">
          {locale.metrics.items.map((metric, index) => (
            <div className="metric-unit" key={metric.label}>
              <span className="metric-unit-index">0{index + 1}</span>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </div>
          ))}
        </div>
      </motion.section>
    </>
  );
}
