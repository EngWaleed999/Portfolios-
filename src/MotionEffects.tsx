import { useEffect } from 'react';

type MotionVariant = 'rise' | 'scale' | 'fade' | 'lift' | 'slide' | 'left' | 'right' | 'pop' | 'line';

type MotionGroup = {
  selector: string;
  variant: MotionVariant;
  stagger?: boolean;
  step?: number;
  limit?: number;
};

const motionGroups: MotionGroup[] = [
  { selector: '.hero-copy', variant: 'rise' },
  { selector: '.hero-visual', variant: 'scale' },
  { selector: '.hero-bottom', variant: 'fade' },
  { selector: '.flow-step', variant: 'pop', stagger: true, step: 120, limit: 3 },
  { selector: '.about-card', variant: 'scale' },
  { selector: '.metrics-heading, .section-heading', variant: 'rise' },
  { selector: '.metric', variant: 'lift', stagger: true, step: 70, limit: 6 },
  { selector: '.project-card', variant: 'lift', stagger: true, step: 90, limit: 4 },
  { selector: '.timeline', variant: 'line' },
  { selector: '.timeline-item', variant: 'slide', stagger: true, step: 100, limit: 5 },
  { selector: '.oss-card', variant: 'scale' },
  { selector: '.before-panel, .after-panel', variant: 'rise', stagger: true, step: 90, limit: 2 },
  { selector: '.oss-verification, .oss-footer', variant: 'fade', stagger: true, step: 80, limit: 2 },
  { selector: '.skill-group', variant: 'lift', stagger: true, step: 85, limit: 4 },
  { selector: '.tech-list span', variant: 'pop', stagger: true, step: 24, limit: 10 },
  { selector: '.cloud-note, .service-note', variant: 'fade' },
  { selector: '.service-card', variant: 'lift', stagger: true, step: 85, limit: 4 },
  { selector: '.contact-copy', variant: 'left' },
  { selector: '.contact-form', variant: 'right' },
  { selector: '.site-footer .footer-inner', variant: 'rise' },
];

export default function MotionEffects() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduceMotion.matches || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const element = entry.target as HTMLElement;
          element.classList.add('motion-in');
          observer.unobserve(element);
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -8% 0px',
      },
    );

    document.documentElement.classList.add('motion-ready');

    motionGroups.forEach(({ selector, variant, stagger, step = 0, limit = 8 }) => {
      document.querySelectorAll<HTMLElement>(selector).forEach((element, index) => {
        if (element.dataset.motionEnhanced === 'true') return;

        element.dataset.motionEnhanced = 'true';
        element.dataset.motion = variant;

        if (stagger) {
          element.style.setProperty('--motion-delay', `${Math.min(index, limit - 1) * step}ms`);
        }

        observer.observe(element);
      });
    });

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove('motion-ready');

      document.querySelectorAll<HTMLElement>('[data-motion-enhanced="true"]').forEach((element) => {
        element.classList.remove('motion-in');
        delete element.dataset.motion;
        delete element.dataset.motionEnhanced;
        element.style.removeProperty('--motion-delay');
      });
    };
  }, []);

  return null;
}
