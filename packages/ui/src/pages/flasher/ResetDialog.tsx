import { createPortal } from 'react-dom';
import Dialog from '../../components/core/Dialog';
import { useFlasher } from '../../state/FlasherContext';

const RESET_INSTRUCTIONS =
  'Unplug your controller, then hold the Stadia button for 10 seconds to reset it. ' +
  'Once that’s done, you can start over.';

/**
 * The "Reset your controller and start over" dialog (reference `Di`/`Ei` with
 * a selected mode, `Fi` for a mode check). Shown when the Verify step detects
 * a controller that is not in OEM mode. "Start over" re-runs the verify pass
 * (reference `connectController`); "Next step" (selected mode only) continues
 * to the Unlock step (reference `enterSdpMode`).
 */
function ResetDialog() {
  const { state, dispatch } = useFlasher();

  if (!state.resetDialogOpen) return null;

  const isModeCheck = state.mode === null;

  return createPortal(
    <div
      role="presentation"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 3,
        background: 'rgba(0, 0, 0, .6)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Dialog
        title="Reset your controller and start over"
        icon="restart_alt"
        description={
          isModeCheck ? (
            <>
              <p>Your controller is still unlocked and needs to be reset.</p>
              <p>{RESET_INSTRUCTIONS}</p>
            </>
          ) : (
            <>
              <p>Your controller is still unlocked. This can cause issues.</p>
              <p>{RESET_INSTRUCTIONS}</p>
              <p>
                Only go to the next step if your controller won’t reset
                properly.
              </p>
            </>
          )
        }
        primaryButton={{
          label: 'Start over',
          onClick: () => dispatch({ type: 'start-over' }),
        }}
        secondaryButton={
          isModeCheck
            ? undefined
            : {
                label: 'Next step',
                onClick: () => dispatch({ type: 'enter-sdp-mode' }),
              }
        }
      />
    </div>,
    document.body,
  );
}

export default ResetDialog;
