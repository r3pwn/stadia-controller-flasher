import { useNavigate } from 'react-router-dom';
import Button from '../../components/core/Button';
import DialogImageWithTipAndHelpText from '../../components/core/DialogImageWithTipAndHelpText';
import StepScreen from '../../components/StepScreen';
import { downloadDialogSrc } from '../../assets/locale-assets';
import { useFlasher } from '../../state/FlasherContext';

const DOWNLOAD_ALT =
  'A two-part image illustrating what to do during this step after selecting the ' +
  '\u201cAllow Chrome to download\u201d button. The first part shows the Chrome ' +
  'device list dialog with the text \u201cstadia.google.com wants to connect to a ' +
  'HID device\u201d. The device list has one entry titled \u201cSP Blank RT ' +
  'Family\u201d as an example. A mouse is clicking the device to select it. In the ' +
  'second part, a mouse is clicking the \u201cConnect\u201d button in that same ' +
  'dialog.';

/** `Vj("SP Blank RT Family", "Stadia Controller", "USB COMPOSITE DEVICE")` (3-arg) */
const DOWNLOAD_TIP =
  'The Stadia Controller name should include \u201cSP Blank RT Family\u201d. ' +
  'The name could instead include \u201cStadia Controller\u201d or ' +
  '\u201cUSB COMPOSITE DEVICE\u201d.';

/**
 * Step 3 (reference `ok`/`pk`). "Allow Chrome to download" is the WebUSB stub —
 * it advances to Install. The Next button stays disabled, as in the reference
 * (progress happens via the device button), and "Back to Unlock step" returns.
 */
function DownloadStep() {
  const { state, dispatch } = useFlasher();
  const navigate = useNavigate();

  return (
    <StepScreen
      stepNumber={3}
      title={
        state.mode === 'bruce'
          ? 'Download Bluetooth mode update'
          : 'Download Wi-Fi mode'
      }
      subtitle={'Select your controller in the Chrome device list again, then click \u201cConnect.\u201d\nThis checks that your controller is unlocked, then starts downloading to the controller.'}
      onExit={() => navigate('/')}
      extraRightButtons={
        <Button
          variant="outlined"
          initialFocus
          onClick={() => dispatch({ type: 'back-to-unlock' })}
        >
          Back to Unlock step
        </Button>
      }
      content={
        <div className="PanelContent GridSpan6Center GridSmSpanFull GridXsSpanFull">
          <div className="PanelTopButtonRow">
            <Button
              variant="secondary"
              initialFocus
              onClick={() => dispatch({ type: 'download-next' })}
            >
              Allow Chrome to download
            </Button>
          </div>
          <DialogImageWithTipAndHelpText
            src={downloadDialogSrc()}
            alt={DOWNLOAD_ALT}
            tipText={DOWNLOAD_TIP}
            helpText="No compatible devices found? The controller may still be locked. Go back to the Unlock step and\u00a0try\u00a0again."
            aspectRatio={1.9722650231124808}
          />
        </div>
      }
    />
  );
}

export default DownloadStep;
