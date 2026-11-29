import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

const variantClasses = {
  primary:
    'border border-ink bg-ink text-paper hover:bg-ink-2 active:translate-y-px disabled:opacity-55 disabled:cursor-not-allowed disabled:translate-y-0',
  secondary:
    'border border-ink bg-transparent text-ink hover:bg-paper-2 active:translate-y-px disabled:opacity-55 disabled:cursor-not-allowed disabled:translate-y-0',
  heroSecondary:
    'border border-paper bg-ink/40 text-paper hover:bg-ink/70 active:translate-y-px disabled:opacity-55 disabled:cursor-not-allowed disabled:translate-y-0',
};

const sizeClasses = {
  sm: 'min-h-[40px] px-5 text-sm',
  md: 'min-h-[48px] px-6 text-base',
  lg: 'min-h-[52px] px-7 text-base',
};

const ActionButton = React.forwardRef(
  (
    {
      children,
      className,
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      to,
      type = 'button',
      ...props
    },
    ref
  ) => {
    const classes = cn(
      'editorial-label group inline-flex items-center justify-center gap-2 rounded-none whitespace-nowrap no-underline cursor-pointer transition-[background-color,color,border-color,transform] duration-150 focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2',
      variantClasses[variant],
      sizeClasses[size],
      fullWidth && 'w-full',
      className
    );

    if (to) {
      return (
        <Link ref={ref} to={to} className={classes} {...props}>
          {children}
        </Link>
      );
    }

    return (
      <button ref={ref} type={type} className={classes} {...props}>
        {children}
      </button>
    );
  }
);

ActionButton.displayName = 'ActionButton';

export default ActionButton;
