import type { ProgressHTMLAttributes } from 'react';

export interface ProgressBarProps
  extends Omit<ProgressHTMLAttributes<HTMLProgressElement>, 'value'> {
  /** 0-100. Omit for an indeterminate bar. */
  value?: number;
  min?: number;
  max?: number;
}

function ProgressBar({ value, min = 0, max = 100, ...rest }: ProgressBarProps) {
  return (
    <progress
      {...rest}
      {...{ min, max, value }}
      className="ProgressBar"
    />
  );
}

export default ProgressBar;
