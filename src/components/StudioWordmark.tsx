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
  tone?: 'dark' | 'light';
  className?: string;
  primaryClassName?: string;
  secondaryClassName?: string;
}

export const StudioWordmark: React.FC<StudioWordmarkProps> = ({
  name,
  size = 'navbar',
  tone = 'dark',
  className = '',
  primaryClassName = '',
  secondaryClassName = '',
}) => {
  const lines = splitStudioName(name);
  const [primary, ...rest] = lines;
  const hasLatin = /[A-Za-z]/.test(name);

  const primaryColor = tone === 'light' ? 'text-[#FCFBF8] drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)]' : 'text-[#111110]';
  const secondaryColor = tone === 'light' ? 'text-[#FCFBF8]/95 drop-shadow-[0_1px_3px_rgba(0,0,0,0.7)]' : 'text-[#34312D]';

  const primaryDefaults: Record<NonNullable<StudioWordmarkProps['size']>, string> = {
    splash: `font-serif-editorial text-4xl sm:text-5xl md:text-6xl font-medium tracking-[0.08em] leading-[1.08] ${primaryColor}`,
    navbar: `font-serif-editorial text-lg sm:text-xl font-medium tracking-[0.07em] leading-none transition-colors duration-300 ${primaryColor}`,
    footer: `font-serif-editorial text-2xl sm:text-3xl font-medium tracking-[0.06em] leading-tight ${primaryColor}`,
    crm: `font-serif-editorial text-base font-medium tracking-[0.06em] leading-none ${primaryColor}`,
  };

  const secondaryDefaults: Record<NonNullable<StudioWordmarkProps['size']>, string> = {
    splash: `font-serif-editorial text-sm sm:text-base font-normal tracking-[0.28em] uppercase leading-tight mt-2.5 ${secondaryColor}`,
    navbar: `text-[10.5px] sm:text-[11.5px] font-medium tracking-[0.22em] uppercase leading-none mt-1 transition-colors duration-300 ${secondaryColor}`,
    footer: `text-[11px] sm:text-[12px] font-medium tracking-[0.22em] uppercase leading-tight mt-1.5 ${secondaryColor}`,
    crm: `text-[10.5px] font-medium tracking-[0.18em] uppercase leading-none mt-1 ${secondaryColor}`,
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
