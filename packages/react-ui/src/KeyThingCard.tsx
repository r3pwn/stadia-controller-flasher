import type { ReactNode } from 'react';
import CardIcon from './CardIcon';

export interface KeyThingCardProps {
  /** Google Symbols ligature, e.g. "bluetooth" */
  icon?: string;
  heading: string;
  content?: ReactNode;
  bottom?: ReactNode;
}

function KeyThingCard({
  icon,
  heading,
  content,
  bottom,
}: KeyThingCardProps) {
  return (
    <div className="KeyThingCard">
      <div className="IconAndText">
        <div className="Icon" aria-hidden="true">
          {icon && <CardIcon symbol>{icon}</CardIcon>}
        </div>
        <div className="Text">
          <h3 className="Heading">{heading}</h3>
          <div className="Content">{content}</div>
        </div>
      </div>
      <div className="Bottom">{bottom}</div>
    </div>
  );
}

export default KeyThingCard;
