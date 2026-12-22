import { useRef, type MouseEvent } from 'react';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { ArrowUpRight, BookOpen, Gauge, ShieldCheck, Sparkles, Workflow } from 'lucide-react';
import type { ProjectIconKey, ProjectItem } from '../../data/portfolioContent';

const iconMap: Record<ProjectIconKey, typeof Gauge> = {
  perf: Gauge,
  worker: Workflow,
  auth: ShieldCheck,
  byan: BookOpen,
};

interface ProjectTileProps {
  project: ProjectItem;
  index: number;
  isSelected: boolean;
  isArabic: boolean;
  onSelect: (index: number) => void;
  onLaunch: (index: number) => void;
}

export function ProjectTile({
  project,
  index,
  isSelected,
  isArabic,
  onSelect,
  onLaunch,
}: ProjectTileProps) {
  const tileRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const smoothRotateX = useSpring(rotateX, { stiffness: 260, damping: 24 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 260, damping: 24 });
  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.16), transparent 62%)`;

  const Icon = iconMap[project.iconKey];

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !tileRef.current) return;
    const rect = tileRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    rotateX.set((0.5 - py) * 11);
    rotateY.set((px - 0.5) * 13);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    glareX.set(50);
    glareY.set(50);
  };

  const handleClick = () => {
    if (isSelected) {
      onLaunch(index);
    } else {
      onSelect(index);
    }
  };

  return (
    <motion.div
      ref={tileRef}
      className={isSelected ? 'ps5-tile-wrap is-selected' : 'ps5-tile-wrap'}
      style={
        prefersReduced
          ? undefined
          : {
              perspective: 950,
              rotateX: smoothRotateX,
              rotateY: smoothRotateY,
              transformStyle: 'preserve-3d',
            }
      }
      animate={
        prefersReduced
          ? undefined
          : {
              scale: isSelected ? 1.035 : 0.955,
              y: isSelected ? -8 : 2,
              opacity: isSelected ? 1 : 0.72,
            }
      }
      whileHover={
        prefersReduced
          ? undefined
          : {
              scale: isSelected ? 1.045 : 0.99,
              y: isSelected ? -10 : -4,
              opacity: 1,
            }
      }
      transition={{ type: 'spring', stiffness: 320, damping: 26 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <button
        className={isSelected ? 'project-tile is-selected' : 'project-tile'}
        type="button"
        onClick={handleClick}
        aria-pressed={isSelected}
        style={
          isSelected
            ? {
                borderColor: project.theme.accent,
                boxShadow: `0 22px 48px rgba(0, 0, 0, 0.36), 0 0 0 1px ${project.theme.accent}, 0 0 38px ${project.theme.glow}`,
              }
            : undefined
        }
      >
        {!prefersReduced && (
          <motion.span
            className="tile-glare"
            aria-hidden="true"
            style={{ background: glareBackground }}
          />
        )}

        <span className="tile-meta">
          <b>{project.number}</b>
          <span className="tile-status-pill">
            {isSelected ? (
              <>
                <Sparkles size={12} />
                {isArabic ? 'محدد · اضغط للتفاصيل' : 'FOCUSED · LAUNCH'}
              </>
            ) : (
              isArabic ? 'مشروع' : 'PROJECT'
            )}
          </span>
        </span>

        <span
          className={'tile-art tile-art-' + (index + 1)}
          style={{ background: project.theme.cardBg }}
          aria-hidden="true"
        >
          {project.iconImage ? (
            <img className="tile-app-icon" src={project.iconImage} alt="" />
          ) : (
            <>
              <span className="art-grid" />
              <span className="art-orbit" />
              <span className="art-orbit art-orbit-small" />
              <span className="art-window">
                <Icon size={34} />
              </span>
              <span className="art-code">{project.codeLabel}</span>
            </>
          )}
          <span className="art-sheen" />
        </span>

        <span className="tile-title">{project.title}</span>

        <span className="tile-foot">
          <span>{project.tag}</span>
          <ArrowUpRight size={16} />
        </span>
      </button>
    </motion.div>
  );
}
