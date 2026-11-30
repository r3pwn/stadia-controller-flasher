import type { ReactNode } from 'react';

export type StepState = '' | 'active' | 'activecompleted' | 'completed';

export interface StepProps {
  label: string;
  state?: StepState;
}

function Step({ label, state = '' }: StepProps) {
  const completed = state === 'completed' || state === 'activecompleted';
  const active = state === 'active' || state === 'activecompleted';

  return (
    <div
      role="tab"
      aria-disabled="true"
      aria-selected={active}
      aria-label={`${label}, ${completed ? 'Completed' : 'Incomplete'}`}
      className={`Step${state ? ` ${state}` : ''}`}
    >
      <div className="StepLabel" aria-hidden="true">
        {label}
      </div>
      <div className="StepTimeline" aria-hidden="true">
        <div className="StepLeftTrack" />
        <div className="StepDot">
          <div className="StepCheck" aria-hidden="true">
            check
          </div>
        </div>
        <div className="StepRightTrack" />
      </div>
    </div>
  );
}

export interface StepperProps {
  ariaLabel?: string;
  children: ReactNode;
}

function Stepper({
  ariaLabel = 'Stepper for updating your controller',
  children,
}: StepperProps) {
  return (
    <div className="Stepper" role="tablist" aria-label={ariaLabel}>
      {children}
    </div>
  );
}

export { Step };
export default Stepper;
