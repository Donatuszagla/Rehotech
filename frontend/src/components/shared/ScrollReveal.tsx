import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface ScrollRevealProps {
  children: React.ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right' | 'fade';
  delay?: number; // milliseconds
  duration?: number; // milliseconds
  className?: string;
  scale?: boolean;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  direction = 'up',
  delay = 0,
  duration = 500,
  className = '',
  scale = false,
}) => {
  const getInitialPosition = () => {
    switch (direction) {
      case 'up':
        return { opacity: 0, y: 30, x: 0 };
      case 'down':
        return { opacity: 0, y: -30, x: 0 };
      case 'left':
        return { opacity: 0, x: 30, y: 0 };
      case 'right':
        return { opacity: 0, x: -30, y: 0 };
      case 'fade':
      default:
        return { opacity: 0, x: 0, y: 0 };
    }
  };

  const initial = {
    ...getInitialPosition(),
    ...(scale ? { scale: 0.95 } : {}),
  };

  const animate = {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
  };

  return (
    <motion.div
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, margin: '-30px' }}
      transition={{
        duration: duration / 1000,
        delay: delay / 1000,
        ease: [0.22, 1, 0.36, 1], // Smooth cubic-bezier identical to modern GSAP / Elementor curves
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default ScrollReveal;
