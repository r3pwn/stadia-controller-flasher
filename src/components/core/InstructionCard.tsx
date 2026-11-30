import type { ReactNode } from 'react';
import CardIcon from './CardIcon';

export interface InstructionCardProps {
  /** Google Symbols ligature, e.g. "usb" */
  icon?: string;
  /** Image URL (e.g. an imported SVG) shown in the DiagramAndMeta row */
  diagramSrc?: string;
  diagramAlt?: string;
  /** May be rich (e.g. embedded ControllerButtons), as in the reference */
  title: ReactNode;
  titleAriaLabel?: string;
  metatext?: ReactNode;
}

function InstructionCard({
  icon,
  diagramSrc,
  diagramAlt,
  title,
  titleAriaLabel,
  metatext,
}: InstructionCardProps) {
  return (
    <div className="InstructionCard">
      <div className="IconAndInstruction">
        <div className="Icon">
          {icon && <CardIcon>{icon}</CardIcon>}
        </div>
        <h2 className="InstructionText" aria-label={titleAriaLabel}>
          {title}
        </h2>
      </div>
      <div className="DiagramAndMeta">
        {diagramSrc && (
          <img className="Diagram" src={diagramSrc} alt={diagramAlt ?? ''} />
        )}
        <div className="MetaText">{metatext}</div>
      </div>
    </div>
  );
}

export default InstructionCard;
