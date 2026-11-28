import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'outline-dark' | 'ghost';
type Size = 'sm' | 'md';

type CommonProps = {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  children: ReactNode;
  className?: string;
};

type ButtonProps =
  | (CommonProps & { href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>)
  | (CommonProps & { href: string } & AnchorHTMLAttributes<HTMLAnchorElement>);

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-chilli text-white hover:bg-[#9B3119] border border-chilli focus-visible:outline-chilli',
  secondary:
    'bg-transparent text-ink border border-ink/35 hover:border-ink hover:bg-ink/5 focus-visible:outline-ink',
  'outline-dark':
    'bg-transparent text-rice border border-rice/40 hover:border-rice hover:bg-rice/10 focus-visible:outline-rice',
  ghost:
    'bg-transparent text-chilli hover:underline px-2 focus-visible:outline-chilli',
};

const sizeClasses: Record<Size, string> = {
  sm: 'min-h-11 px-4 py-2 text-sm',
  md: 'min-h-12 px-5 py-3 text-[15px]',
};

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-md font-sans font-semibold transition-colors cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2';
  const classes = [
    base,
    variantClasses[variant],
    sizeClasses[size],
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if ('href' in rest && rest.href !== undefined) {
    const { href, ...anchorProps } = rest;
    return (
      <a href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={buttonProps.type ?? 'button'} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
