import type { ReactNode } from 'react';

export interface DialogImageWithTipAndHelpTextProps {
  src: string;
  alt?: string;
  /** Google Symbols ligature shown in the tip (reference default "info") */
  tipIcon?: string;
  tipText: ReactNode;
  helpText?: ReactNode;
  aspectRatio?: number;
}

/**
 * A diagram with a tip line and optional help text (reference `Uj`), as used by
 * the Verify/Download/Install "Allow Chrome to …" steps.
 */
function DialogImageWithTipAndHelpText({
  src,
  alt = '',
  tipIcon = 'info',
  tipText,
  helpText,
  aspectRatio,
}: DialogImageWithTipAndHelpTextProps) {
  return (
    <div className="DialogImageWithTipAndHelpText">
      <div className="DialogImageWithTip">
        <img
          className="DialogImage"
          src={src}
          alt={alt}
          {...(aspectRatio !== undefined
            ? { style: { aspectRatio } }
            : {})}
        />
      </div>
      <div className="DialogTip">
        <div className="DialogTipContent">
          <span className="DialogTipIcon" aria-hidden="true">
            {tipIcon}
          </span>
          <span className="DialogTipText">{tipText}</span>
        </div>
      </div>
      {helpText && <div className="DialogHelpText">{helpText}</div>}
    </div>
  );
}

export default DialogImageWithTipAndHelpText;
