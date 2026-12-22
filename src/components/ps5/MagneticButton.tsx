import { useRef, type MouseEvent, type ReactNode } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

interface MagneticBaseProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  ariaLabel?: string;
  title?: string;
}

type MagneticButtonProps =
  | (MagneticBaseProps & {
      as?: 'button';
      type?: 'button' | 'submit' | 'reset';
      onClick?: () => void;
    })
  | (MagneticBaseProps & {
      as: 'a';
      href: string;
      target?: string;
      rel?: string;
      onClick?: () => void;
    });

export function MagneticButton(props: MagneticButtonProps) {
  const ref = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 280, damping: 20, mass: 0.45 });
  const springY = useSpring(y, { stiffness: 280, damping: 20, mass: 0.45 });

  const strength = props.strength ?? 0.24;

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = event.clientX - (rect.left + rect.width / 2);
    const relY = event.clientY - (rect.top + rect.height / 2);
    x.set(relX * strength);
    y.set(relY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const commonProps = {
    className: props.className,
    style: prefersReduced ? undefined : { x: springX, y: springY },
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    whileHover: prefersReduced ? undefined : { scale: 1.03 },
    whileTap: prefersReduced ? undefined : { scale: 0.97 },
    transition: { type: 'spring' as const, stiffness: 380, damping: 24 },
    'aria-label': props.ariaLabel,
    title: props.title,
  };

  if (props.as === 'a') {
    return (
      <motion.a
        ref={(el) => {
          ref.current = el;
        }}
        href={props.href}
        target={props.target}
        rel={props.rel}
        onClick={props.onClick}
        {...commonProps}
      >
        {props.children}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={(el) => {
        ref.current = el;
      }}
      type={props.type ?? 'button'}
      onClick={props.onClick}
      {...commonProps}
    >
      {props.children}
    </motion.button>
  );
}
