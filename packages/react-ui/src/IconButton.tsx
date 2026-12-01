import { forwardRef } from 'react';
import Icon from './Icon';

export interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Google Symbols ligature, e.g. "close" */
  icon: string;
}

const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ icon, children, ...rest }, ref) => (
    <button ref={ref} {...rest} className="IconButton">
      <Icon ligature={icon} className="Icon" aria-hidden="true" />
      {children}
    </button>
  ),
);

IconButton.displayName = 'IconButton';

export default IconButton;
