import type { HTMLAttributes, ReactNode } from 'react';

export interface IconProps extends HTMLAttributes<HTMLSpanElement> {
  /** Google Symbols ligature, e.g. "usb". */
  ligature: ReactNode;
}

/**
 * Renders a Google Symbols ligature with the icon font applied intrinsically
 * (`.IconBase`), so the glyph renders in any context. Context-specific CSS
 * (sizing, color) from the usual classes layers on top and wins by
 * specificity.
 */
function Icon({ ligature, className, ...rest }: IconProps) {
  return (
    <span {...rest} className={'IconBase' + (className ? ' ' + className : '')}>
      {ligature}
    </span>
  );
}

export default Icon;
