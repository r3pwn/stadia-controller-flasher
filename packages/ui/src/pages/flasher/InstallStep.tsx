import { useNavigate } from 'react-router-dom';
import Button from '../../components/core/Button';
import DialogImageWithTipAndHelpText from '../../components/core/DialogImageWithTipAndHelpText';
import StepScreen from '../../components/StepScreen';
import { installDialogSrc } from '../../assets/locale-assets';
import { useFlasher } from '../../state/FlasherContext';

const INSTALL_ALT =
  'A two-part image illustrating what to do during this step after selecting the ' +
  '\u201cAllow Chrome to install\u201d button. The first part shows the Chrome ' +
  'device list dialog with the text \u201cstadia.google.com wants to connect to a ' +
  'HID device\u201d. The device list has one entry titled \u201cUSB COMPOSITE ' +
  'DEVICE\u201d as an example. A mouse is clicking the device to select it. In the ' +
  'second part, a mouse is clicking the \u201cConnect\u201d button in that same ' +
  'dialog.';

/** `Vj("USB COMPOSITE DEVICE", "Stadia Controller", "SP Blank RT Family")` (3-arg) */
const INSTALL_TIP =
  'The Stadia Controller name should include \u201cUSB COMPOSITE DEVICE\u201d. ' +
  'The name could instead include \u201cStadia Controller\u201d or ' +
  '\u201cSP Blank RT Family\u201d.';

/**
 * Step 4 (reference `Bk`/`Ck`). There is no Next button, as in the reference —
 * "Allow Chrome to install" is the WebUSB stub and advances to the done screen.
 */
function InstallStep() {
  const { state, dispatch } = useFlasher();
  const navigate = useNavigate();

  return (
    <StepScreen
      stepNumber={4}
      title={state.mode === 'bruce' ? 'Install Bluetooth mode' : 'Install & enable Wi-Fi mode'}
      subtitle={'One more time \u2014 select your controller in the Chrome device list, then click \u201cConnect\u201d.\nInstallation will start automatically, and should only take a minute.'}
      showNext={false}
      onExit={() => navigate('/')}
      content={
        <div className="PanelContent GridSpan6Center GridSmSpanFull GridXsSpanFull">
          <div className="PanelTopButtonRow">
            <Button
              variant="secondary"
              initialFocus
              onClick={() => dispatch({ type: 'install-finish' })}
            >
              Allow Chrome to install
            </Button>
          </div>
          <DialogImageWithTipAndHelpText
            src={installDialogSrc()}
            alt={INSTALL_ALT}
            tipText={INSTALL_TIP}
            helpText="No compatible device found? Make sure your controller is plugged in and\u00a0try\u00a0again."
            aspectRatio={1.9722650231124808}
          />
        </div>
      }
    />
  );
}

export default InstallStep;
