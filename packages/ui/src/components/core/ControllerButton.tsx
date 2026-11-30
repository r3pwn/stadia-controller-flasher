import type { HTMLAttributes } from 'react';

export type ControllerButtonVariant = 'option' | 'assistant' | 'btna' | 'btny';

export interface ControllerButtonProps extends HTMLAttributes<HTMLSpanElement> {}

/**
 * Non-interactive depiction of a controller button (menu button, assistant,
 * A/Y). The glyph is a Google Symbols ligature or a letter, passed as children.
 */
function ControllerButton({
  variant = 'option',
  children,
  className,
  ...rest
}: ControllerButtonProps & { variant?: ControllerButtonVariant }) {
  return (
    <span
      {...rest}
      role="img"
      className={['ControllerButton', variant, className].filter(Boolean).join(' ')}
    >
      {children}
    </span>
  );
}

export default ControllerButton;
