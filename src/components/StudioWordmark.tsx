import React from 'react';

export function splitStudioName(name: string): string[] {
  const normalized = (name || '')
    .replace(/\s*<\/?br\s*\/?>\s*/gi, '\n')
    .replace(/\s*\/n\s*/gi, '\n');

  const lines = normalized
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length === 0) {
    return ['Maison M.', 'Creative Studio'];
  }

  if (lines.length === 1) {
    const compact = lines[0].replace(/\s+/g, ' ').trim();
    if (/^maison\s*m\.?(?:\s*[-–—·•]?\s*creat(?:ive|ion)\s+studio\.?)?$/i.test(compact)) {
      return ['Maison M.', 'Creative Studio'];
    }
  }

  return lines;
}

export function formatInlineStudioName(name: string): string {
  return splitStudioName(name).join(' ');
}

interface StudioWordmarkProps {
  name: string;
  size?: 'splash' | 'navbar' | 'footer' | 'crm';
  className?: string;
  primaryClassName?: string;
  secondaryClassName?: string;
}

export const StudioWordmark: React.FC<StudioWordmarkProps> = ({
  name,
  size = 'navbar',
  className = '',
  primaryClassName = '',
  secondaryClassName = '',
}) => {
  const lines = splitStudioName(name);
  const [primary, ...rest] = lines;
  const hasLatin = /[A-Za-z]/.test(name);

  const primaryDefaults: Record<NonNullable<StudioWordmarkProps['size']>, string> = {
    splash:
      'font-serif-editorial text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-[0.06em] leading-[1.12]',
    navbar:
      'font-serif-editorial text-base sm:text-lg font-bold tracking-[0.06em] text-white group-hover:text-[#D4AF37] transition-colors leading-none',
    footer:
      'font-serif-editorial text-xl sm:text-2xl font-bold tracking-[0.06em] text-white leading-tight',
    crm: 'text-sm font-bold text-white group-hover:text-[#D4AF37] transition-colors leading-none',
  };

  const secondaryDefaults: Record<NonNullable<StudioWordmarkProps['size']>, string> = {
    splash:
      'font-serif-editorial text-base sm:text-xl font-medium text-[#D4AF37] tracking-[0.2em] leading-[1.2] mt-2',
    navbar:
      'font-serif-editorial text-[10px] sm:text-[11px] font-medium tracking-[0.14em] text-[#D4AF37] leading-none mt-1',
    footer:
      'font-serif-editorial text-xs sm:text-sm font-medium tracking-[0.16em] text-[#D4AF37] leading-tight mt-1',
    crm: 'text-[10px] font-medium tracking-[0.1em] text-neutral-300 leading-none mt-1',
  };

  const wrapRule = size === 'splash' ? 'max-w-full' : 'whitespace-nowrap';

  return (
    <span
      dir={hasLatin ? 'ltr' : undefined}
      className={`inline-flex flex-col items-center justify-center text-center ${wrapRule} ${className}`}
    >
      <span className={`${primaryDefaults[size]} ${primaryClassName}`}>{primary}</span>
      {rest.map((line, index) => (
        <span key={index} className={`${secondaryDefaults[size]} ${secondaryClassName}`}>
          {line}
        </span>
      ))}
    </span>
  );
};
