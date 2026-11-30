import type { ReactNode } from 'react';
import CardIcon from './CardIcon';

export interface ActionCardProps {
  title: string;
  /** Google Symbols ligature, e.g. "usb" */
  icon?: string;
  metatext?: ReactNode;
  /** Optional time chip, e.g. "~2 minutes" */
  time?: string;
  timeAriaLabel?: string;
  /** Optional bottom row (e.g. a ButtonStack); also gates the Bottom container */
  bottom?: ReactNode;
}

function ActionCard({
  title,
  icon,
  metatext,
  time,
  timeAriaLabel,
  bottom,
}: ActionCardProps) {
  return (
    <div className="ActionCard">
      <div className="IconAndText">
        {icon && (
          <div className="Icon" aria-hidden="true">
            <CardIcon symbol>{icon}</CardIcon>
          </div>
        )}
        <div className="Text">
          <h2 className="ActionText">{title}</h2>
          <div className="MetaText">{metatext}</div>
        </div>
      </div>
      {bottom !== undefined && (
        <div className="Bottom">
          {time && (
            <div className="TimeChip" role="img" aria-label={timeAriaLabel ?? time}>
              <div className="TimeChipIcon" aria-hidden="true">
                schedule
              </div>
              <span className="TimeChipText" aria-hidden="true">
                {time}
              </span>
            </div>
          )}
          {bottom}
        </div>
      )}
    </div>
  );
}

export default ActionCard;
