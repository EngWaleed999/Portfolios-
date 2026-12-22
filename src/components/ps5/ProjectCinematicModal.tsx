import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ExternalLink,
  Gauge,
  ShieldCheck,
  Workflow,
  X,
} from 'lucide-react';
import type { PortfolioLocale, ProjectIconKey } from '../../data/portfolioContent';
import { MagneticButton } from './MagneticButton';

const iconMap: Record<ProjectIconKey, typeof Gauge> = {
  perf: Gauge,
  worker: Workflow,
  auth: ShieldCheck,
  byan: BookOpen,
};

interface ProjectCinematicModalProps {
  isOpen: boolean;
  locale: PortfolioLocale;
  isArabic: boolean;
  activeProjectIndex: number;
  onClose: () => void;
  onMoveProject: (direction: number) => void;
}

export function ProjectCinematicModal({
  isOpen,
  locale,
  isArabic,
  activeProjectIndex,
  onClose,
  onMoveProject,
}: ProjectCinematicModalProps) {
  const prefersReduced = useReducedMotion();
  const projects = locale.work.projects;
  const project = projects[activeProjectIndex] ?? projects[0];
  const Icon = iconMap[project.iconKey];

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        onMoveProject(isArabic ? -1 : 1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onMoveProject(isArabic ? 1 : -1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, isArabic, onClose, onMoveProject]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="cinematic-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cinematic-project-title"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            className="cinematic-shell"
            style={{
              borderColor: project.theme.accent,
              boxShadow: `0 32px 110px rgba(0, 0, 0, 0.72), 0 0 80px ${project.theme.glow}`,
            }}
            initial={prefersReduced ? false : { opacity: 0, scale: 0.93, y: 24, filter: 'blur(8px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 16, filter: 'blur(6px)' }}
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="cinematic-banner" style={{ background: project.theme.cardBg }}>
              <div className="featured-wallpaper-grid" />
              <div className="cinematic-banner-content">
                <div className="cinematic-badge-row">
                  <span className="cinematic-index">
                    PROJECT /{project.number} · {project.period}
                  </span>
                  <span className="cinematic-tag">{project.tag}</span>
                </div>

                <div className="cinematic-title-row">
                  <div
                    className="cinematic-icon-box"
                    style={{
                      borderColor: project.theme.accent,
                      boxShadow: `0 0 42px ${project.theme.glow}`,
                    }}
                  >
                    <Icon size={36} />
                  </div>
                  <div>
                    <h2 id="cinematic-project-title">{project.title}</h2>
                    <p className="cinematic-summary">{project.summary}</p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="cinematic-close-btn"
                onClick={onClose}
                aria-label={isArabic ? 'إغلاق العرض السينمائي' : 'Close project view'}
              >
                <X size={20} />
                <span>Esc</span>
              </button>
            </div>

            <div className="cinematic-body">
              <div className="cinematic-facts-grid">
                <div className="cinematic-fact-card">
                  <span className="fact-label">
                    <span>01</span> {locale.work.challenge}
                  </span>
                  <p>{project.challenge}</p>
                </div>

                <div className="cinematic-fact-card">
                  <span className="fact-label">
                    <span>02</span> {locale.work.approach}
                  </span>
                  <p>{project.approach}</p>
                </div>

                <div className="cinematic-fact-card is-result">
                  <span className="fact-label">
                    <span>03</span> {locale.work.outcome}
                  </span>
                  <p>{project.outcome}</p>
                </div>
              </div>

              <div className="cinematic-footer-row">
                <div>
                  <span className="stack-caption">{isArabic ? 'التقنيات المستخدمة' : 'TECH STACK'}</span>
                  <motion.div
                    className="tech-chips"
                    initial={prefersReduced ? false : 'hidden'}
                    animate="visible"
                    variants={{
                      hidden: {},
                      visible: { transition: { staggerChildren: 0.04 } },
                    }}
                  >
                    {project.stack.map((tech) => (
                      <motion.span
                        key={tech}
                        variants={
                          prefersReduced
                            ? undefined
                            : {
                                hidden: { opacity: 0, y: 8, scale: 0.92 },
                                visible: { opacity: 1, y: 0, scale: 1 },
                              }
                        }
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </motion.div>
                </div>

                <div className="cinematic-action-group">
                  <span className="cinematic-highlight-pill">{project.highlight}</span>
                  {project.link ? (
                    <MagneticButton
                      as="a"
                      className="action-primary"
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span>{project.linkLabel}</span>
                      <ExternalLink size={16} />
                    </MagneticButton>
                  ) : (
                    <MagneticButton as="a" className="action-primary" href="#contact" onClick={onClose}>
                      <span>{isArabic ? 'ناقش مشروعًا مشابهًا' : 'Discuss similar work'}</span>
                      <ArrowUpRight size={16} />
                    </MagneticButton>
                  )}
                </div>
              </div>

              <div className="cinematic-switcher">
                <span>
                  {isArabic
                    ? 'استخدم الأسهم للتبديل بين المشاريع أو Esc للإغلاق'
                    : 'Use Left/Right arrows to switch projects or Esc to close'}
                </span>
                <div className="cinematic-switcher-buttons">
                  <button
                    type="button"
                    onClick={() => onMoveProject(isArabic ? 1 : -1)}
                    aria-label={isArabic ? 'المشروع السابق' : 'Previous project'}
                  >
                    <ArrowLeft size={18} />
                  </button>
                  <span>
                    {String(activeProjectIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={() => onMoveProject(isArabic ? -1 : 1)}
                    aria-label={isArabic ? 'المشروع التالي' : 'Next project'}
                  >
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
