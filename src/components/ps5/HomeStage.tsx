import { type KeyboardEvent, type TouchEvent, useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Download,
  Gauge,
  Play,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react';
import type { Language, PortfolioLocale, ProjectIconKey } from '../../data/portfolioContent';
import { MagneticButton } from './MagneticButton';
import { ProjectTile } from './ProjectTile';

const iconMap: Record<ProjectIconKey, typeof Gauge> = {
  perf: Gauge,
  worker: Workflow,
  auth: ShieldCheck,
  byan: BookOpen,
};

interface HomeStageProps {
  locale: PortfolioLocale;
  language: Language;
  activeProjectIndex: number;
  cvError: boolean;
  onSelectProject: (index: number) => void;
  onMoveProject: (direction: number) => void;
  onLaunchProject: (index: number) => void;
  onDownloadCv: () => void;
}

export function HomeStage({
  locale,
  language,
  activeProjectIndex,
  cvError,
  onSelectProject,
  onMoveProject,
  onLaunchProject,
  onDownloadCv,
}: HomeStageProps) {
  const isArabic = language === 'ar';
  const prefersReduced = useReducedMotion();
  const projects = locale.work.projects;
  const activeProject = projects[activeProjectIndex] ?? projects[0];
  const ActiveProjectIcon = iconMap[activeProject.iconKey];
  const touchStartX = useRef<number | null>(null);
  const dockRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const dock = dockRef.current;
    if (!dock) return;
    const selected = dock.children[activeProjectIndex] as HTMLElement | undefined;
    if (!selected) return;
    if (dock.scrollWidth > dock.clientWidth + 4) {
      selected.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [activeProjectIndex, prefersReduced]);

  const handleDockKeys = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      onMoveProject(isArabic ? -1 : 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      onMoveProject(isArabic ? 1 : -1);
    } else if (event.key === 'Enter') {
      const target = event.target as HTMLElement;
      if (target.closest('.project-tile')) {
        event.preventDefault();
        onLaunchProject(activeProjectIndex);
      }
    }
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX;
    if (typeof endX !== 'number') return;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 48) return;
    const direction = delta < 0 ? (isArabic ? -1 : 1) : isArabic ? 1 : -1;
    onMoveProject(direction);
  };

  return (
    <section
      className="home-stage ps5-true-home"
      id="top"
      data-spy
      onKeyDown={handleDockKeys}
    >
      {/* Full-bleed PS5 project backdrop */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeProject.id + '-bg'}
          className="ps5-stage-wallpaper"
          aria-hidden="true"
          initial={prefersReduced ? false : { opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          style={{ background: activeProject.theme.cardBg }}
        >
          <div className="ps5-wallpaper-grid" />
          <div
            className="ps5-wallpaper-glow"
            style={{
              background: `radial-gradient(circle at ${isArabic ? '24%' : '76%'} 42%, ${activeProject.theme.glow}, transparent 54%)`,
            }}
          />
          <div className="ps5-wallpaper-emblem">
            <div className="featured-wallpaper-orbit featured-wallpaper-orbit-a" />
            <div className="featured-wallpaper-orbit featured-wallpaper-orbit-b" />
            <div
              className="ps5-emblem-core"
              style={{
                borderColor: activeProject.theme.accent,
                boxShadow: `0 0 90px ${activeProject.theme.glow}`,
              }}
            >
              {activeProject.iconImage ? (
                <img className="ps5-wallpaper-app-icon" src={activeProject.iconImage} alt="" />
              ) : (
                <ActiveProjectIcon size={76} strokeWidth={1.2} />
              )}
            </div>
          </div>
          <div className="ps5-wallpaper-scrim" />
        </motion.div>
      </AnimatePresence>

      {/* Top PS5 Identity & Status Strip */}
      <div className="ps5-top-strip">
        <div className="ps5-player-pill">
          <span className="live-pulse" />
          <strong>{isArabic ? 'وليد العديني' : 'Waleed Alodiny'}</strong>
          <span>·</span>
          <span>{isArabic ? 'مهندس Backend' : 'Backend Engineer'}</span>
        </div>

        <div className="ps5-strip-actions">
          <button type="button" className="ps5-mini-cv-btn" onClick={onDownloadCv}>
            <Download size={15} />
            <span>{locale.hero.secondary}</span>
          </button>
          <span className="ps5-hint-pill">
            <Sparkles size={14} />
            <span>{isArabic ? 'اختر مشروعاً ثم اضغط تشغيل' : 'Focus a tile & press Open'}</span>
          </span>
        </div>
      </div>
      {cvError && (
        <p className="inline-error" role="alert">
          {locale.misc.downloadError}
        </p>
      )}

      {/* PS5 Horizontal Game Tiles Shelf */}
      <div className="ps5-shelf-section" aria-label={isArabic ? 'مكتبة المشاريع' : 'Project library'}>
        <div className="ps5-shelf-header">
          <span className="ps5-shelf-label">
            {isArabic ? 'المشاريع والأعمال' : 'PORTFOLIO LIBRARY'} · {String(activeProjectIndex + 1).padStart(2, '0')} /{' '}
            {String(projects.length).padStart(2, '0')}
          </span>
          <div className="library-controls">
            <button
              type="button"
              onClick={() => onMoveProject(isArabic ? 1 : -1)}
              aria-label={isArabic ? 'المشروع السابق' : 'Previous project'}
            >
              <ArrowLeft size={17} />
            </button>
            <button
              type="button"
              onClick={() => onMoveProject(isArabic ? -1 : 1)}
              aria-label={isArabic ? 'المشروع التالي' : 'Next project'}
            >
              <ArrowRight size={17} />
            </button>
          </div>
        </div>

        <div
          className="project-dock ps5-game-row"
          ref={dockRef}
          role="group"
          aria-label={isArabic ? 'اختيار المشروع' : 'Project selector'}
        >
          {projects.map((project, index) => (
            <ProjectTile
              key={project.id}
              project={project}
              index={index}
              isSelected={activeProjectIndex === index}
              isArabic={isArabic}
              onSelect={onSelectProject}
              onLaunch={onLaunchProject}
            />
          ))}
        </div>
      </div>

      {/* PS5 Bottom Hero Spotlight for the Focused Project */}
      <div
        className="ps5-spotlight-area"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.id + '-spotlight'}
            className="ps5-spotlight-content"
            initial={prefersReduced ? false : { opacity: 0, x: isArabic ? 24 : -24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, x: isArabic ? -18 : 18 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="ps5-spotlight-meta">
              <span
                className="ps5-project-badge"
                style={{ borderColor: activeProject.theme.accent, color: activeProject.theme.secondary }}
              >
                {activeProject.tag}
              </span>
              <span className="ps5-project-period">{activeProject.period}</span>
              <span className="ps5-project-highlight">{activeProject.highlight}</span>
            </div>

            <h1 className="ps5-spotlight-title">{activeProject.title}</h1>
            <p className="ps5-spotlight-desc">{activeProject.summary}</p>

            <motion.div
              className="ps5-spotlight-stack"
              initial={prefersReduced ? false : 'hidden'}
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.04 } },
              }}
            >
              {activeProject.stack.slice(0, 6).map((tech) => (
                <motion.span
                  key={tech}
                  variants={
                    prefersReduced
                      ? undefined
                      : {
                          hidden: { opacity: 0, y: 8, scale: 0.94 },
                          visible: { opacity: 1, y: 0, scale: 1 },
                        }
                  }
                >
                  {tech}
                </motion.span>
              ))}
            </motion.div>

            <div className="ps5-spotlight-actions">
              <MagneticButton
                as="button"
                className="action-primary ps5-play-btn"
                onClick={() => onLaunchProject(activeProjectIndex)}
                strength={0.22}
              >
                <Play size={17} fill="currentColor" />
                <span>{isArabic ? 'عرض تفاصيل المشروع' : 'Open project'}</span>
              </MagneticButton>

              <MagneticButton as="a" className="action-secondary" href="#about" strength={0.18}>
                <span>{isArabic ? 'من أنا' : 'About me'}</span>
                <ArrowUpRight size={17} />
              </MagneticButton>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Console Footer Bar */}
      <div className="stage-bottomline ps5-stage-footer">
        <span>{locale.hero.titleStart} · {locale.hero.titleAccent}</span>
        <a href="#about">
          <ArrowDown size={16} />
          <span>{isArabic ? 'تعرّف عليّ واستكشف المزيد' : 'SCROLL FOR ABOUT & DETAILS'}</span>
        </a>
        <span className="stage-scroll-track">
          <i />
        </span>
        <span>01 — 07</span>
      </div>
    </section>
  );
}
