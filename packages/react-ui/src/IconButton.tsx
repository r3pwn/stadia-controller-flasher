import { forwardRef } from 'react';

export interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Google Symbols ligature, e.g. "close" */
  icon: string;
}

const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ icon, children, ...rest }, ref) => (
    <button ref={ref} {...rest} className="IconButton">
      <span className="Icon" aria-hidden="true">
        {icon}
      </span>
      {children}
    </button>
  ),
);

IconButton.displayName = 'IconButton';

export default IconButton;
