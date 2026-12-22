import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import type { ProjectTheme } from '../../data/portfolioContent';

interface DynamicBackgroundProps {
  theme: ProjectTheme;
  projectKey: string;
}

export function DynamicBackground({ theme, projectKey }: DynamicBackgroundProps) {
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();
  const parallaxA = useTransform(scrollY, [0, 1400], [0, -110]);
  const parallaxB = useTransform(scrollY, [0, 1400], [0, 90]);
  const gridY = useTransform(scrollY, [0, 1400], [0, -45]);

  return (
    <div className="ps5-backdrop" aria-hidden="true">
      <motion.div
        key={projectKey}
        className="ps5-backdrop-aura"
        initial={{ opacity: 0.4 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        style={{
          background: `${theme.radial}, radial-gradient(ellipse at 14% 72%, ${theme.glow}, transparent 45%)`,
        }}
      />

      <motion.div
        className="ambient ambient-a"
        style={{
          y: prefersReduced ? 0 : parallaxA,
          background: theme.accent,
        }}
        animate={{ backgroundColor: theme.accent }}
        transition={{ duration: 0.7 }}
      />

      <motion.div
        className="ambient ambient-b"
        style={{
          y: prefersReduced ? 0 : parallaxB,
          background: theme.secondary,
        }}
        animate={{ backgroundColor: theme.secondary }}
        transition={{ duration: 0.7 }}
      />

      <motion.div
        className="ambient-grid"
        style={{ y: prefersReduced ? 0 : gridY }}
      />
    </div>
  );
}
