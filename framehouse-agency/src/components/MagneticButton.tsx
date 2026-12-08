'use client';

import type { ReactNode } from 'react';
import { useReducedMotion } from 'motion/react';
import Magnet from './reactbits/Magnet';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  type?: 'button' | 'submit';
  target?: string;
  rel?: string;
  disabled?: boolean;
  ariaLabel?: string;
  fullWidth?: boolean;
}

export function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  type = 'button',
  target,
  rel,
  disabled = false,
  ariaLabel,
  fullWidth = false,
}: MagneticButtonProps) {
  const reduceMotion = useReducedMotion();

  const baseClasses = `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-colors duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-60 disabled:cursor-not-allowed ${
    fullWidth ? 'w-full' : ''
  } ${className}`;

  const content = href ? (
    <a
      href={href}
      target={target}
      rel={rel}
      onClick={onClick}
      aria-label={ariaLabel}
      className={baseClasses}
    >
      {children}
    </a>
  ) : (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={baseClasses}
    >
      {children}
    </button>
  );

  return (
    <Magnet
      padding={36}
      disabled={Boolean(reduceMotion) || disabled}
      magnetStrength={4}
      maxOffset={10}
      scale={1.02}
      wrapperClassName={fullWidth ? 'block w-full' : 'inline-block'}
      innerClassName={fullWidth ? 'block w-full' : 'inline-block'}
    >
      {content}
    </Magnet>
  );
}
