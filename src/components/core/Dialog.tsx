import type { ChangeEvent, ReactNode } from 'react';
import Button from './Button';

export interface DialogButton {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

export interface DialogProps {
  title: string;
  description?: ReactNode;
  /** Google Symbols ligature shown above the title */
  icon?: string;
  iconSize?: 'high' | 'low';
  size?: 'medium' | 'large';
  checkbox?: {
    label: ReactNode;
    checked: boolean;
    onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  };
  /** Rendered with the "text" variant (first slot, as in the original) */
  primaryButton?: DialogButton;
  /** Rendered with the "secondary" variant */
  secondaryButton?: DialogButton;
}

function Dialog({
  title,
  description,
  icon,
  iconSize = 'high',
  size = 'medium',
  checkbox,
  primaryButton,
  secondaryButton,
}: DialogProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="active-dialog-title"
      aria-describedby="active-dialog-description"
      className={size === 'large' ? 'Dialog large' : 'Dialog'}
    >
      <div className="Content">
        <div className="HeadingDescriptionIcon">
          {icon && (
            <div className={`Icon ${iconSize}`} aria-hidden="true">
              {icon}
            </div>
          )}
          <h2 id="active-dialog-title">{title}</h2>
          <div id="active-dialog-description" className="Description">
            {description}
          </div>
        </div>
        {checkbox && (
          <div className="Checkbox">
            <input
              type="checkbox"
              id="dialog-checkbox"
              checked={checkbox.checked}
              onChange={checkbox.onChange}
            />
            <label htmlFor="dialog-checkbox">{checkbox.label}</label>
          </div>
        )}
        <div className="ButtonRow">
          {primaryButton && (
            <Button
              variant="text"
              onClick={primaryButton.onClick}
              disabled={primaryButton.disabled}
            >
              {primaryButton.label}
            </Button>
          )}
          {secondaryButton && (
            <Button
              variant="secondary"
              onClick={secondaryButton.onClick}
              disabled={secondaryButton.disabled}
            >
              {secondaryButton.label}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dialog;
