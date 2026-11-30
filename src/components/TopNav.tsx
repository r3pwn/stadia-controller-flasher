import type { ReactNode } from 'react';
import logoDark from '../assets/logo-dark.svg';
import Button from './core/Button';

export interface TopNavProps {
  productName?: string;
  /** Right-side slot; defaults to the "Flash your controller" call to action */
  cta?: ReactNode;
  onCtaClick?: () => void;
}

function TopNav({
  productName = 'Unofficial flashing utility',
  cta,
  onCtaClick,
}: TopNavProps) {
  return (
    <header className="TopNav">
      <div className="LogoArea">
        <img className="TopNavLogo" src={logoDark} alt="Stadia" />
        <div className="Divider" />
        <div className="ProductName">{productName}</div>
      </div>
      {cta ?? (
        <Button icon="arrow_right_alt" onClick={onCtaClick}>
          Flash your controller
        </Button>
      )}
    </header>
  );
}

export default TopNav;
