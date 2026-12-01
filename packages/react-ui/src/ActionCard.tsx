import type { ReactNode } from 'react';
import Card from './Card';
import CardIcon from './CardIcon';

export interface ActionCardProps {
  title: string;
  /** Google Symbols ligature, e.g. "usb" */
  icon?: string;
  /** Render the icon as plain text (e.g. a step number) instead of a glyph. */
  iconIsText?: boolean;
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
  iconIsText = false,
  metatext,
  time,
  timeAriaLabel,
  bottom,
}: ActionCardProps) {
  return (
    <Card variant="ActionCard">
      <div className="IconAndText">
        {icon && (
          <div className="Icon" aria-hidden="true">
            {iconIsText ? (
              <span className="CardIcon symbol">{icon}</span>
            ) : (
              <CardIcon symbol>{icon}</CardIcon>
            )}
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
    </Card>
  );
}

export default ActionCard;
