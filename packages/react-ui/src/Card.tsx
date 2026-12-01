import type { HTMLAttributes } from 'react';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Variant class appended after `Card`, e.g. "ActionCard". */
  variant: string;
}

/**
 * The base card providing the shared glassmorphism chrome (`.Card`); the
 * variant class layers the per-card deltas (padding, gap, shadow, …).
 */
function Card({ variant, className, children, ...rest }: CardProps) {
  return (
    <div {...rest} className={`Card ${variant}${className ? ` ${className}` : ''}`}>
      {children}
    </div>
  );
}

export default Card;
