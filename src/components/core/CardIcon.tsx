import type { ReactNode } from 'react';

/** Google Symbols glyph holder; `symbol` mirrors the original "CardIcon symbol" modifier */
function CardIcon({ children, symbol = false }: { children: ReactNode; symbol?: boolean }) {
  return <span className={symbol ? 'CardIcon symbol' : 'CardIcon'}>{children}</span>;
}

export default CardIcon;
