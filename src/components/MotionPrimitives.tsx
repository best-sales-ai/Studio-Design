import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const LiquidGlassBackdrop: React.FC = () => null;

export const ScrollProgressRail: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[1px] z-50 origin-right bg-[#1A1918]/70 pointer-events-none"
      style={{ scaleX }}
    />
  );
};

interface PageTransitionProps {
  children: React.ReactNode;
  routeKey: string;
}

export const PageTransition: React.FC<PageTransitionProps> = ({ children, routeKey }) => (
  <motion.div
    key={routeKey}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    className="flex-grow flex flex-col"
  >
    {children}
  </motion.div>
);

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  delay = 0,
  yOffset = 14,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.85,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  maxTilt?: number;
}

export const TiltCard3D: React.FC<TiltCard3DProps> = ({
  children,
  className = '',
  onClick,
}) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!onClick) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <div
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      className={`focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1A1918] ${className}`}
    >
      {children}
    </div>
  );
};

interface EditorialMarqueeProps {
  items: string[];
  reverse?: boolean;
}

export const EditorialMarquee: React.FC<EditorialMarqueeProps> = ({
  items,
  reverse = false,
}) => {
  const repeated = [...items, ...items, ...items, ...items];
  return (
    <div
      className="relative w-full overflow-hidden border-y border-[#DED8CE] bg-[#EFECE6] py-5 select-none"
      aria-hidden="true"
      dir="ltr"
    >
      <div className={reverse ? 'animate-marquee-ltr' : 'animate-marquee-rtl'}>
        {repeated.map((label, idx) => (
          <div key={idx} className="flex items-center shrink-0 gap-10 px-5">
            <span className="font-serif-editorial text-sm sm:text-base font-normal tracking-[0.14em] uppercase text-[#4A4641] whitespace-nowrap">
              {label}
            </span>
            <span className="text-[#8C857D] text-xs" aria-hidden="true">
              ·
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
