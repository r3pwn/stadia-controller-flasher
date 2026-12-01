import type { ReactNode } from 'react';
import Stepper, { Step, type StepState } from './Stepper';
import { Button } from '@stadia/react-ui';
import WizardPanel from './WizardPanel';

const STEP_LABELS = ['Verify', 'Unlock', 'Download', 'Install'];

/**
 * Per-step state from the reference `Bg`: active when the step is the current
 * one, completed when it is past the current one (or current + completedFlag).
 */
function stepState(
  step: number,
  current: number,
  completedFlag: boolean,
): StepState {
  const active = step === current;
  const completed = current > step || (active && completedFlag);
  if (active && completed) return 'activecompleted';
  if (active) return 'active';
  if (completed) return 'completed';
  return '';
}

export interface StepScreenProps {
  /** 1 = Verify, 2 = Unlock, 3 = Download, 4 = Install */
  stepNumber: 1 | 2 | 3 | 4;
  title: string;
  subtitle?: string;
  content: ReactNode;
  /** "flasher" shows the stepper, "empty" hides it (reference default "flasher") */
  stepperMode?: 'flasher' | 'empty';
  /** The step-completed flag (reference `m`); makes the active step "activecompleted" */
  stepCompleted?: boolean;
  /** Reference default true */
  showBottomBar?: boolean;
  /** Reference default true; gates the RightButtons + Next button */
  showNext?: boolean;
  /** Reference default "Next step" */
  nextLabel?: string;
  /** When omitted, the Next button renders disabled, as in the reference */
  onNext?: () => void;
  /** "Cancel and exit" action */
  onExit: () => void;
  /** Extra buttons before the Next button (reference `l`) */
  extraRightButtons?: ReactNode;
}

/**
 * A wizard step screen (reference `W`): the Verify/Unlock/Download/Install
 * stepper, the title + subtitle, the content, and the bottom button bar
 * ("Cancel and exit" + optional RightButtons + Next).
 */
function StepScreen({
  stepNumber,
  title,
  subtitle,
  content,
  stepperMode = 'flasher',
  stepCompleted = false,
  showBottomBar = true,
  showNext = true,
  nextLabel = 'Next step',
  onNext,
  onExit,
  extraRightButtons,
}: StepScreenProps) {
  return (
    <WizardPanel
      gridClass={stepperMode === 'empty' ? 'EmptyStepper' : undefined}
      instructions={
        <>
          {stepperMode === 'flasher' && (
            <Stepper>
              {STEP_LABELS.map((label, i) => (
                <Step
                  key={label}
                  label={label}
                  state={stepState(i + 1, stepNumber, stepCompleted)}
                />
              ))}
            </Stepper>
          )}
          <h1>{title}</h1>
          {subtitle && <p role="doc-subtitle">{subtitle}</p>}
        </>
      }
      bottomBar={
        showBottomBar ? (
          <>
            <Button variant="stadiatext" onClick={onExit}>
              Cancel and exit
            </Button>
            {showNext && (
              <div className="RightButtons">
                {extraRightButtons}
                <Button
                  variant="secondary"
                  icon="arrow_right_alt"
                  disabled={!onNext}
                  initialFocus={!!onNext}
                  onClick={onNext}
                >
                  {nextLabel}
                </Button>
              </div>
            )}
          </>
        ) : undefined
      }
    >
      {content}
    </WizardPanel>
  );
}

export default StepScreen;
