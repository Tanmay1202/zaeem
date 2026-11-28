import type { ReactNode } from 'react';

type BadgeTone = 'leaf' | 'brass' | 'chilli' | 'dark' | 'neutral';

const toneClasses: Record<BadgeTone, string> = {
  leaf: 'bg-leaf/10 text-leaf border-leaf/30',
  brass: 'bg-brass/15 text-brass-text border-brass/40',
  chilli: 'bg-chilli/10 text-chilli border-chilli/35 border-dashed',
  dark: 'bg-rice/10 text-leaf-on-dark border-rice/20',
  neutral: 'bg-ink/5 text-ink border-ink/20',
};

export function Badge({
  tone = 'neutral',
  lang,
  children,
  className = '',
}: {
  tone?: BadgeTone;
  lang?: 'ml' | 'en';
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      lang={lang}
      className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 text-xs font-semibold leading-none ${toneClasses[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
