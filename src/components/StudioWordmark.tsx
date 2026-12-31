import React from 'react';

export function splitStudioName(name: string): string[] {
  const normalized = name.replace(/\s*\/n\s*/gi, '\n');
  const lines = normalized
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
  return lines.length > 0 ? lines : ['Maison M.', 'Creative Studio'];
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
      'font-serif-editorial text-3xl sm:text-5xl font-bold text-white tracking-[0.08em] leading-tight',
    navbar:
      'font-serif-editorial text-base sm:text-lg font-bold tracking-[0.06em] text-white group-hover:text-[#D4AF37] transition-colors leading-none',
    footer:
      'font-serif-editorial text-xl sm:text-2xl font-bold tracking-[0.06em] text-white leading-tight',
    crm: 'text-sm font-bold text-white group-hover:text-[#D4AF37] transition-colors leading-none',
  };

  const secondaryDefaults: Record<NonNullable<StudioWordmarkProps['size']>, string> = {
    splash:
      'font-serif-editorial text-sm sm:text-lg font-medium text-[#D4AF37] tracking-[0.2em] leading-tight mt-1.5',
    navbar:
      'font-serif-editorial text-[10px] sm:text-[11px] font-medium tracking-[0.14em] text-[#D4AF37] leading-none mt-1',
    footer:
      'font-serif-editorial text-xs sm:text-sm font-medium tracking-[0.16em] text-[#D4AF37] leading-tight mt-1',
    crm: 'text-[10px] font-medium tracking-[0.1em] text-neutral-300 leading-none mt-1',
  };

  return (
    <span
      dir={hasLatin ? 'ltr' : undefined}
      className={`inline-flex flex-col items-center justify-center text-center whitespace-nowrap ${className}`}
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
