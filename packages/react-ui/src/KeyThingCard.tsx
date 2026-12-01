import type { ReactNode } from 'react';
import Card from './Card';
import CardIcon from './CardIcon';

export interface KeyThingCardProps {
  /** Google Symbols ligature, e.g. "bluetooth" */
  icon?: string;
  /** Render the icon as plain text (e.g. a step number) instead of a glyph. */
  iconIsText?: boolean;
  heading: string;
  content?: ReactNode;
  bottom?: ReactNode;
}

function KeyThingCard({
  icon,
  iconIsText = false,
  heading,
  content,
  bottom,
}: KeyThingCardProps) {
  return (
    <Card variant="KeyThingCard">
      <div className="IconAndText">
        <div className="Icon" aria-hidden="true">
          {icon &&
            (iconIsText ? (
              <span className="CardIcon symbol">{icon}</span>
            ) : (
              <CardIcon symbol>{icon}</CardIcon>
            ))}
        </div>
        <div className="Text">
          <h3 className="Heading">{heading}</h3>
          <div className="Content">{content}</div>
        </div>
      </div>
      <div className="Bottom">{bottom}</div>
    </Card>
  );
}

export default KeyThingCard;
