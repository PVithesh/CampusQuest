import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';

export type RetroCardVariant = 'default' | 'elevated' | 'accent' | 'open' | 'closed' | 'xp';

export interface RetroCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: string;
  badge?: string;
  headerRight?: ReactNode;
  variant?: RetroCardVariant;
  rounded?: boolean;
  children: ReactNode;
}

const VARIANT_STYLES: Record<RetroCardVariant, CSSProperties> = {
  default: {
    '--cq-card-bg': 'var(--cq-surface)',
    '--cq-card-title': 'var(--cq-text-primary)',
  } as CSSProperties,
  elevated: {
    '--cq-card-bg': 'var(--cq-surface-elevated)',
    '--cq-card-title': 'var(--cq-text-primary)',
  } as CSSProperties,
  accent: {
    '--cq-card-bg': 'var(--cq-surface-elevated)',
    '--cq-card-title': 'var(--cq-primary)',
  } as CSSProperties,
  open: {
    '--cq-card-bg': 'var(--cq-open-green-bg)',
    '--cq-card-title': 'var(--cq-open-green-fg)',
  } as CSSProperties,
  closed: {
    '--cq-card-bg': 'var(--cq-closed-red-bg)',
    '--cq-card-title': 'var(--cq-closed-red-fg)',
  } as CSSProperties,
  xp: {
    '--cq-card-bg': 'var(--cq-gold-xp-bg)',
    '--cq-card-title': 'var(--cq-gold-xp-fg)',
  } as CSSProperties,
};

const BADGE_CLASSES: Record<RetroCardVariant, string> = {
  default: 'bg-cq-muted-surface text-cq-text',
  elevated: 'bg-cq-surface text-cq-text',
  accent: 'bg-cq-primary text-cq-primary-fg',
  open: 'bg-cq-open text-white',
  closed: 'bg-cq-closed text-white',
  xp: 'bg-cq-xp text-white',
};

export default function RetroCard({
  title,
  badge,
  headerRight,
  variant = 'default',
  rounded = false,
  className = '',
  style,
  children,
  ...rest
}: RetroCardProps) {
  const containerClasses = [
    'cq-retro-card nes-container',
    title ? 'with-title' : '',
    rounded ? 'is-rounded' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={containerClasses} style={{ ...VARIANT_STYLES[variant], ...style }} {...rest}>
      {title && <p className="title">{title}</p>}

      {(badge || headerRight) && (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          {badge && <span className={`cq-pixel-badge ${BADGE_CLASSES[variant]}`}>{badge}</span>}
          {headerRight}
        </div>
      )}

      {children}
    </div>
  );
}
