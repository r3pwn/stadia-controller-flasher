import type { ReactNode } from 'react';
import logoDark from '../assets/logo-dark.svg';
import { Button } from '@stadia/react-ui';

export interface TopNavProps {
  productName?: string;
  /** Right-side slot; defaults to the "Flash your controller" call to action */
  cta?: ReactNode;
  onCtaClick?: () => void;
  /**
   * Whether to render the CTA. The original shows it (on viewports >= 640px,
   * where CSS hides it) only while the page's own call to action is scrolled
   * out of view.
   */
  showCta?: boolean;
}

function TopNav({
  productName = 'Unofficial flashing utility',
  cta,
  onCtaClick,
  showCta = true,
}: TopNavProps) {
  return (
    <header className="TopNav">
      <div className="LogoArea">
        <img className="TopNavLogo" src={logoDark} alt="Stadia" />
        <div className="Divider" />
        <div className="ProductName">{productName}</div>
      </div>
      {showCta &&
        (cta ?? (
          <Button icon="arrow_right_alt" onClick={onCtaClick}>
            Flash your controller
          </Button>
        ))}
    </header>
  );
}

export default TopNav;
