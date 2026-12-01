import type { ReactNode } from 'react';

export interface WizardPanelProps {
  /** Extra class on the grid, e.g. "EmptyStepper" for no-stepper screens */
  gridClass?: string;
  /** Top-left slot (e.g. a "Return to home" button) */
  topLeft?: ReactNode;
  /** Panel instructions block above the content */
  instructions?: ReactNode;
  children: ReactNode;
  /** Bottom button bar content */
  bottomBar?: ReactNode;
}

/**
 * The shared page/step panel layout (reference `zg`): an optional top-left
 * slot, a `Grid MainContentContainer` with an optional instructions block,
 * the content, and an optional bottom button bar.
 */
function WizardPanel({
  gridClass,
  topLeft,
  instructions,
  children,
  bottomBar,
}: WizardPanelProps) {
  return (
    <>
      {topLeft && <div className="TopLeftContent">{topLeft}</div>}
      <div
        className={`Grid MainContentContainer${gridClass ? ` ${gridClass}` : ''}`}
      >
        {instructions && (
          <div className="PanelInstructions GridSpanFull">{instructions}</div>
        )}
        {children}
        {bottomBar && (
          <div
            className="PanelBottomBarContainer GridSpanFull"
            id="panel-bottom-button-bar"
          >
            <div className="PanelBottomButtonBar GridSpanFull">
              <div className="PanelBottomButtonBar__InnerContainer">
                {bottomBar}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default WizardPanel;
