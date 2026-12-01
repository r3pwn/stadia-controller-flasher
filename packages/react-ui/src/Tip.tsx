import type { ReactNode } from 'react';
import Icon from './Icon';

export interface TipProps {
  /** Google Symbols ligature shown before the text, e.g. "lightbulb". */
  icon?: string;
  children: ReactNode;
}

/**
 * A dark tip line with an optional icon (the reference `DialogTip`, split out
 * of `DialogImageWithTipAndHelpText`).
 */
function Tip({ icon, children }: TipProps) {
  return (
    <div className="DialogTip">
      <div className="DialogTipContent">
        {icon && (
          <Icon ligature={icon} className="DialogTipIcon" aria-hidden="true" />
        )}
        <span className="DialogTipText">{children}</span>
      </div>
    </div>
  );
}

export default Tip;
