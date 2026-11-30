import type { HTMLAttributes } from 'react';

export interface ButtonStackProps extends HTMLAttributes<HTMLDivElement> {}

/** Vertical stack of buttons (12px gap, stretched width) */
function ButtonStack({ children, className, ...rest }: ButtonStackProps) {
  return (
    <div {...rest} className={['ButtonStack', className].filter(Boolean).join(' ')}>
      {children}
    </div>
  );
}

export default ButtonStack;
