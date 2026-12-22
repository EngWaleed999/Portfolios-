import { type KeyboardEvent, type TouchEvent, useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Command,
  Download,
  Gauge,
  Maximize2,
  ShieldCheck,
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
      selected.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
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
    const direction = delta < 0 ? (isArabic ? -1 : 1) : (isArabic ? 1 : -1);
    onMoveProject(direction);
  };

  return (
    <section className="home-stage ps-home" id="top" data-spy>
      <div className="stage-topline">
        <span>
          <i className="live-pulse" />
          {isArabic ? 'أهلًا بعودتك، وليد' : 'WELCOME BACK, WALEED'}
        </span>
        <span className="stage-version">
          {isArabic ? 'واجهة النظام الرئيسية' : 'CONSOLE HOME'} <b>· 2026</b>
        </span>
      </div>

      <div className="stage-layout">
        <motion.div
          className="hero-copy"
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-eyebrow">
            <span className="eyebrow-symbol">
              <Command size={15} />
            </span>
            <span>{locale.hero.eyebrow}</span>
          </div>

          <h1>
            {isArabic ? 'وليد' : 'Waleed'}
            <span className="hero-surname">{isArabic ? 'العديني.' : 'Alodiny.'}</span>
            <span className="hero-role">{locale.hero.titleStart}</span>
            <span className="hero-highlight">{locale.hero.titleAccent}</span>
          </h1>

          <p className="hero-intro">{locale.hero.description}</p>

          <div className="hero-actions">
            <MagneticButton as="a" className="action-primary" href="#work" strength={0.22}>
              <span>{locale.hero.primary}</span>
              <ArrowUpRight size={18} />
            </MagneticButton>
            <MagneticButton as="button" className="action-secondary" onClick={onDownloadCv} strength={0.18}>
              <Download size={17} />
              <span>{locale.hero.secondary}</span>
            </MagneticButton>
          </div>
          {cvError && (
            <p className="inline-error" role="alert">
              {locale.misc.downloadError}
            </p>
          )}

          <div className="hero-footnote">
            <span className="footnote-icon">
              <ShieldCheck size={17} />
            </span>
            <span>{locale.hero.note}</span>
          </div>
        </motion.div>

        <div
          className={'hero-console featured-console featured-console-' + (activeProjectIndex + 1)}
          aria-label={locale.hero.visualLabel}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              className="featured-console-inner"
              initial={prefersReduced ? false : { opacity: 0, scale: 0.98, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.985, y: -6 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="featured-visual" style={{ background: activeProject.theme.cardBg }}>
                <div className="featured-wallpaper-grid" />
                <div className="featured-wallpaper-orbit featured-wallpaper-orbit-a" />
                <div className="featured-wallpaper-orbit featured-wallpaper-orbit-b" />
                <div
                  className="featured-project-icon"
                  style={{
                    borderColor: activeProject.theme.accent,
                    boxShadow: `0 0 65px ${activeProject.theme.glow}, inset 0 1px rgba(255,255,255,.28)`,
                  }}
                >
                  <ActiveProjectIcon size={58} strokeWidth={1.3} />
                </div>
                <span className="featured-art-index">PROJECT / {activeProject.number}</span>
                <span className="featured-art-code">{activeProject.highlight}</span>
                <span className="featured-art-shine" />
              </div>

              <div className="featured-info">
                <div className="featured-info-top">
                  <span>
                    <i style={{ background: activeProject.theme.secondary }} />
                    {isArabic ? 'المشروع المحدد' : 'FOCUSED PROJECT'}
                  </span>
                  <span>
                    {String(activeProjectIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                  </span>
                </div>

                <span className="featured-project-tag">{activeProject.tag}</span>
                <h2>{activeProject.title}</h2>
                <p>{activeProject.summary}</p>

                <motion.div
                  className="featured-tech"
                  initial={prefersReduced ? false : 'hidden'}
                  animate="visible"
                  variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: 0.045 } },
                  }}
                >
                  {activeProject.stack.slice(0, 5).map((tech) => (
                    <motion.span
                      key={tech}
                      variants={
                        prefersReduced
                          ? undefined
                          : {
                              hidden: { opacity: 0, y: 6, scale: 0.94 },
                              visible: { opacity: 1, y: 0, scale: 1 },
                            }
                      }
                      transition={{ duration: 0.24 }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </motion.div>

                <div className="featured-actions-row">
                  <MagneticButton
                    as="button"
                    className="featured-launch-btn"
                    onClick={() => onLaunchProject(activeProjectIndex)}
                    strength={0.2}
                  >
                    <Maximize2 size={15} />
                    <span>{isArabic ? 'فتح التفاصيل السينمائية' : 'Open cinematic view'}</span>
                  </MagneticButton>
                  <a href="#work" className="featured-details-link">
                    <span>{isArabic ? 'أو استعرض بالأسفل' : 'Or scroll to details'}</span>
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <section
        className="home-library"
        aria-label={isArabic ? 'مكتبة المشاريع التفاعلية' : 'Interactive project dock'}
        onKeyDown={handleDockKeys}
      >
        <div className="home-library-heading">
          <div>
            <span className="library-eyebrow">
              {isArabic ? 'نظام التركيز · تنقل بالأسهم أو اللمس' : 'PS5 FOCUS DOCK · ARROWS OR SWIPE'}
            </span>
            <h2>{isArabic ? 'اختر مشروعًا للتركيز أو اضغط مرتين لفتح التفاصيل' : 'Focus a tile or press Launch for details'}</h2>
          </div>

          <div className="library-controls">
            <span>
              {String(projects.length).padStart(2, '0')} {isArabic ? 'مشاريع' : 'PROJECTS'}
            </span>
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

        <div className="project-dock" ref={dockRef} role="group" aria-label={isArabic ? 'اختيار المشروع' : 'Project selector'}>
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
      </section>

      <div className="stage-bottomline">
        <span>{isArabic ? 'مهندس Backend · أنظمة موزعة' : 'BACKEND ENGINEER · SYSTEM ARCHITECT'}</span>
        <a href="#about">
          <ArrowDown size={16} />
          <span>{isArabic ? 'تعرّف عليّ ثم استكشف الأعمال' : 'SCROLL TO EXPLORE'}</span>
        </a>
        <span className="stage-scroll-track">
          <i />
        </span>
        <span>01 — 07</span>
      </div>
    </section>
  );
}
