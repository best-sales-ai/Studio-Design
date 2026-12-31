import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useMotionValue,
  useMotionTemplate,
} from 'framer-motion';

/**
 * Ambient volumetric light caustics sitting behind all Liquid Glass surfaces
 * so translucent blur panels genuinely refract warm gold, silver, and crimson depth.
 */
export const LiquidGlassBackdrop: React.FC = () => (
  <div className="lg-backdrop" aria-hidden="true">
    <div className="lg-orb-gold" />
    <div className="lg-orb-crimson" />
    <div className="lg-orb-silver" />
    <div className="absolute inset-0 cinema-grain-overlay opacity-20" />
  </div>
);

export const ScrollProgressRail: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-50 origin-right bg-gradient-to-l from-[#B22222] via-[#D4AF37] to-[#FAFAFA] pointer-events-none shadow-[0_0_12px_rgba(212,175,55,0.65)]"
      style={{ scaleX }}
    />
  );
};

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
  yOffset = 28,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.72,
        delay,
        ease: [0.16, 1, 0.3, 1],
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

/**
 * Zero-re-render 3D tilt card with liquid glass specular refraction sheen
 * that glides across the surface under the cursor.
 */
export const TiltCard3D: React.FC<TiltCard3DProps> = ({
  children,
  className = '',
  onClick,
  maxTilt = 6,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const rawScale = useMotionValue(1);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  const rotateX = useSpring(rawRx, { stiffness: 260, damping: 24, mass: 0.4 });
  const rotateY = useSpring(rawRy, { stiffness: 260, damping: 24, mass: 0.4 });
  const scale = useSpring(rawScale, { stiffness: 260, damping: 24, mass: 0.4 });

  const glareBg = useMotionTemplate`radial-gradient(circle 340px at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.16), rgba(212, 175, 55, 0.12) 32%, rgba(178, 34, 34, 0.04) 55%, transparent 74%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    const py = Math.min(Math.max((e.clientY - rect.top) / rect.height, 0), 1);
    rawRy.set((px - 0.5) * maxTilt * 2);
    rawRx.set((0.5 - py) * maxTilt * 2);
    rawScale.set(1.012);
    glareX.set(px * 100);
    glareY.set(py * 100);
    glareOpacity.set(1);
  };

  const handleMouseLeave = () => {
    rawRx.set(0);
    rawRy.set(0);
    rawScale.set(1);
    glareOpacity.set(0);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!onClick) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <motion.div
      ref={cardRef}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        scale,
        transformPerspective: 1150,
      }}
      className={`relative will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/70 ${className}`}
    >
      {children}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-screen"
        style={{
          opacity: glareOpacity,
          background: glareBg,
        }}
      />
    </motion.div>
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
      className="relative w-full overflow-hidden border-y border-white/12 lg-surface-subtle py-5 select-none"
      aria-hidden="true"
      dir="ltr"
    >
      <div className={reverse ? 'animate-marquee-ltr' : 'animate-marquee-rtl'}>
        {repeated.map((label, idx) => (
          <div key={idx} className="flex items-center shrink-0 gap-8 px-4">
            <span
              className={`font-heading text-base sm:text-lg font-medium tracking-[0.08em] whitespace-nowrap ${
                idx % 3 === 0
                  ? 'text-white'
                  : idx % 3 === 1
                    ? 'text-[#D4AF37]'
                    : 'text-[#e86b6b]'
              }`}
            >
              {label}
            </span>
            <span className="w-1.5 h-1.5 rotate-45 bg-[#D4AF37]/70 shadow-[0_0_8px_rgba(212,175,55,0.6)] shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
};
