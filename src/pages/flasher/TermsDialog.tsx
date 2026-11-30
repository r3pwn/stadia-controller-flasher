import { createPortal } from 'react-dom';
import Dialog from '../../components/core/Dialog';
import { useFlasher } from '../../state/FlasherContext';

const TERMS_URL = 'https://policies.google.com/terms';

/**
 * The ToS dialog (reference `oi`/`pi`). Shown the first time the user starts
 * the flow; the "Start" button is disabled until the checkbox is ticked. The
 * reference renders the dialog as a top-level element (a native `<dialog>`);
 * the ported `Dialog` is a `div`, so it is portaled to `document.body` and
 * wrapped in a fixed, centered overlay that supplies the backdrop.
 */
function TermsDialog() {
  const { state, dispatch } = useFlasher();

  if (!state.termsDialogOpen) return null;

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
        title="Accept the Terms of Service"
        icon="error"
        iconSize="low"
        description={
          <>
            <p>
              Your download and use of the Bluetooth update for the Stadia
              Controller is subject to the Google Terms of Service. Please read
              and accept these terms to continue.
            </p>
            <p>
              <a target="_blank" href={TERMS_URL}>
                Read Google Terms of Service
              </a>
            </p>
          </>
        }
        checkbox={{
          label: 'I accept the Google Terms of Service',
          checked: state.termsAccepted,
          onChange: () => dispatch({ type: 'toggle-terms-accept' }),
        }}
        primaryButton={{
          label: 'Cancel',
          onClick: () => dispatch({ type: 'close-terms-dialog' }),
        }}
        secondaryButton={{
          label: 'Start',
          onClick: () => dispatch({ type: 'agree-to-terms' }),
          disabled: !state.termsAccepted,
        }}
      />
    </div>,
    document.body,
  );
}

export default TermsDialog;
