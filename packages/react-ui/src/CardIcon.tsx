import type { ReactNode } from 'react';
import Icon from './Icon';

/**
 * Google Symbols glyph holder; `symbol` mirrors the original "CardIcon symbol"
 * modifier. Renders through the shared `Icon` so the glyph font is applied
 * intrinsically, in any context.
 */
function CardIcon({
  children,
  symbol = false,
}: {
  children: ReactNode;
  symbol?: boolean;
}) {
  return (
    <Icon ligature={children} className={symbol ? 'CardIcon symbol' : 'CardIcon'} />
  );
}

export default CardIcon;
