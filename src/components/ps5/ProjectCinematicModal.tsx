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

  // In LTR (English): artwork sits on the left, details card slides out from behind it toward the right.
  // In RTL (Arabic): artwork sits on the right, details card slides out from behind it toward the left.
  const slideOutFromBehindX = isArabic ? 180 : -180;
  const artworkOffsetX = isArabic ? -36 : 36;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="cinematic-overlay ps5-reveal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cinematic-project-title"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <div className="ps5-reveal-stage" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="cinematic-close-btn ps5-modal-close"
              onClick={onClose}
              aria-label={isArabic ? 'إغلاق العرض السينمائي' : 'Close project view'}
            >
              <X size={20} />
              <span>Esc</span>
            </button>

            <AnimatePresence mode="wait">
              <div key={project.id} className="ps5-reveal-pair">
                {/* Foreground Game Artwork Card */}
                <motion.div
                  className="ps5-game-cover-card"
                  style={{
                    background: project.theme.cardBg,
                    borderColor: project.theme.accent,
                    boxShadow: `0 28px 80px rgba(0,0,0,0.65), 0 0 65px ${project.theme.glow}`,
                  }}
                  initial={
                    prefersReduced
                      ? false
                      : { opacity: 0, scale: 0.88, x: artworkOffsetX }
                  }
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.92, x: artworkOffsetX }
                  }
                  transition={{ type: 'spring', stiffness: 270, damping: 26 }}
                >
                  <div className="featured-wallpaper-grid" />
                  <div className="featured-wallpaper-orbit featured-wallpaper-orbit-a" />
                  <div className="featured-wallpaper-orbit featured-wallpaper-orbit-b" />

                  <div className="ps5-cover-top">
                    <span className="cinematic-index">PROJECT /{project.number}</span>
                    <span className="cinematic-tag">{project.period}</span>
                  </div>

                  <motion.div
                    className={project.iconImage ? 'ps5-cover-emblem is-photo' : 'ps5-cover-emblem'}
                    style={{
                      borderColor: project.theme.accent,
                      boxShadow: `0 0 54px ${project.theme.glow}`,
                    }}
                    initial={prefersReduced ? false : { scale: 0.8, rotate: -10 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 22, delay: 0.08 }}
                  >
                    {project.iconImage ? (
                      <img src={project.iconImage} alt={project.title} className="ps5-cover-app-img" />
                    ) : (
                      <Icon size={64} strokeWidth={1.25} />
                    )}
                  </motion.div>

                  <div className="ps5-cover-bottom">
                    <span className="ps5-cover-code">{project.codeLabel}</span>
                    <span className="cinematic-highlight-pill">{project.highlight}</span>
                  </div>
                </motion.div>

                {/* Details Card sliding out from BEHIND the Game Cover Card */}
                <motion.div
                  className="ps5-slideout-info-card"
                  style={{
                    borderColor: project.theme.accent,
                  }}
                  initial={
                    prefersReduced
                      ? false
                      : { opacity: 0, x: slideOutFromBehindX, scale: 0.92 }
                  }
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, x: slideOutFromBehindX, scale: 0.94 }
                  }
                  transition={{
                    type: 'spring',
                    stiffness: 230,
                    damping: 26,
                    delay: prefersReduced ? 0 : 0.14,
                  }}
                >
                  <motion.div
                    initial={prefersReduced ? false : 'hidden'}
                    animate="visible"
                    variants={{
                      hidden: {},
                      visible: {
                        transition: {
                          delayChildren: prefersReduced ? 0 : 0.24,
                          staggerChildren: prefersReduced ? 0 : 0.075,
                        },
                      },
                    }}
                  >
                    <motion.div
                      className="ps5-info-header"
                      variants={{
                        hidden: { opacity: 0, y: 14 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
                      }}
                    >
                      <span className="cinematic-tag">{project.tag}</span>
                      <h2 id="cinematic-project-title">{project.title}</h2>
                      <p className="cinematic-summary">{project.summary}</p>
                    </motion.div>

                    <div className="ps5-info-facts">
                      <motion.div
                        className="cinematic-fact-card"
                        variants={{
                          hidden: { opacity: 0, y: 14 },
                          visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
                        }}
                      >
                        <span className="fact-label">
                          <span>01</span> {locale.work.challenge}
                        </span>
                        <p>{project.challenge}</p>
                      </motion.div>

                      <motion.div
                        className="cinematic-fact-card"
                        variants={{
                          hidden: { opacity: 0, y: 14 },
                          visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
                        }}
                      >
                        <span className="fact-label">
                          <span>02</span> {locale.work.approach}
                        </span>
                        <p>{project.approach}</p>
                      </motion.div>

                      <motion.div
                        className="cinematic-fact-card is-result"
                        variants={{
                          hidden: { opacity: 0, y: 14 },
                          visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
                        }}
                      >
                        <span className="fact-label">
                          <span>03</span> {locale.work.outcome}
                        </span>
                        <p>{project.outcome}</p>
                      </motion.div>
                    </div>

                    <motion.div
                      className="cinematic-footer-row"
                      variants={{
                        hidden: { opacity: 0, y: 12 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
                      }}
                    >
                      <div>
                        <span className="stack-caption">{isArabic ? 'التقنيات المستخدمة' : 'TECH STACK'}</span>
                        <div className="tech-chips">
                          {project.stack.map((tech) => (
                            <span key={tech}>{tech}</span>
                          ))}
                        </div>
                      </div>

                      <div className="cinematic-action-group">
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
                    </motion.div>

                    <motion.div
                      className="cinematic-switcher"
                      variants={{
                        hidden: { opacity: 0 },
                        visible: { opacity: 1, transition: { duration: 0.3 } },
                      }}
                    >
                      <span>
                        {isArabic
                          ? 'الأسهم للتبديل بين المشاريع · Esc للإغلاق'
                          : 'Arrows to switch projects · Esc to close'}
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
                    </motion.div>
                  </motion.div>
                </motion.div>
              </div>
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
