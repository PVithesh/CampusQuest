import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type RetroButtonVariant = 'default' | 'primary' | 'success' | 'warning' | 'error';
export type RetroButtonSize = 'sm' | 'md' | 'lg';

export interface RetroButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: RetroButtonVariant;
  size?: RetroButtonSize;
  isActive?: boolean;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

const VARIANT_CLASSES: Record<RetroButtonVariant, string> = {
  default: '',
  primary: 'is-primary',
  success: 'is-success',
  warning: 'is-warning',
  error: 'is-error',
};

const SIZE_CLASSES: Record<RetroButtonSize, string> = {
  sm: 'px-2.5 py-1.5 text-[10px] sm:text-[11px]',
  md: 'px-3.5 py-2 text-[11px] sm:text-xs',
  lg: 'px-4 py-2.5 text-xs sm:text-sm',
};

export default function RetroButton({
  variant = 'default',
  size = 'md',
  isActive = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  disabled,
  className = '',
  type = 'button',
  children,
  ...rest
}: RetroButtonProps) {
  const classes = [
    'cq-retro-btn nes-btn',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    disabled ? 'is-disabled' : '',
    isActive ? 'ring-2 ring-cq-xp ring-offset-1 ring-offset-cq-bg' : '',
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} disabled={disabled} className={classes} {...rest}>
      {leftIcon}
      <span>{children}</span>
      {rightIcon}
    </button>
  );
}
