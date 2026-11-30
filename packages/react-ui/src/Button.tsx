import { forwardRef } from 'react';

export type ButtonVariant =
  | 'brand'
  | 'secondary'
  | 'stadiasecondary'
  | 'stadiatext'
  | 'outlined'
  | 'text';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  /** Google Symbols ligature, e.g. "arrow_right_alt" */
  icon?: string;
  iconSide?: 'left' | 'right';
  /** Renders the data-initial-focus marker, as in the original app */
  initialFocus?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'brand',
      icon,
      iconSide = 'right',
      initialFocus,
      className,
      children,
      ...rest
    },
    ref,
  ) => {
    const classes = ['Button', variant];
    if (icon) classes.push(iconSide === 'left' ? 'iconleft' : 'icon');
    if (className) classes.push(className);

    return (
      <button
        ref={ref}
        {...rest}
        className={classes.join(' ')}
        {...(initialFocus ? { 'data-initial-focus': '' } : {})}
      >
        <span className="ButtonText">
          {children}
          {icon && (
            <span className="ButtonIcon" aria-hidden="true">
              {icon}
            </span>
          )}
        </span>
      </button>
    );
  },
);

Button.displayName = 'Button';

export default Button;
