import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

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
      className="fixed top-0 left-0 right-0 h-[2px] z-50 origin-right bg-gradient-to-l from-[#B22222] via-[#D4AF37] to-[#FAFAFA] pointer-events-none"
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
  yOffset = 32,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: 0.75,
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

export const TiltCard3D: React.FC<TiltCard3DProps> = ({
  children,
  className = '',
  onClick,
  maxTilt = 7,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [transform, setTransform] = useState(
    'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
  );
  const [glarePos, setGlarePos] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;
    setTransform(
      `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`
    );
    setGlarePos({ x: px * 100, y: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setGlarePos((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transition: glarePos.active
          ? 'transform 120ms ease-out'
          : 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`relative will-change-transform ${className}`}
    >
      {children}
      {/* Subtle golden specular glare following pointer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: glarePos.active ? 1 : 0,
          background: `radial-gradient(circle 280px at ${glarePos.x}% ${glarePos.y}%, rgba(212, 175, 55, 0.14), rgba(178, 34, 34, 0.05) 45%, transparent 72%)`,
        }}
      />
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
      className="relative w-full overflow-hidden border-y border-white/10 bg-[#0a0a0a] py-5 select-none"
      aria-hidden="true"
      dir="ltr"
    >
      <div className={reverse ? 'animate-marquee-ltr' : 'animate-marquee-rtl'}>
        {repeated.map((label, idx) => (
          <div key={idx} className="flex items-center shrink-0 gap-8 px-4">
            <span
              className={`font-heading text-lg sm:text-xl font-semibold tracking-wider whitespace-nowrap ${
                idx % 3 === 0
                  ? 'text-white'
                  : idx % 3 === 1
                    ? 'text-[#D4AF37]'
                    : 'text-[#e05252]'
              }`}
            >
              {label}
            </span>
            <span className="w-1.5 h-1.5 rotate-45 bg-[#D4AF37]/60 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
};
