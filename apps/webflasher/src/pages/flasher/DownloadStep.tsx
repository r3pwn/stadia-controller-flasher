import { useNavigate } from 'react-router-dom';
import { Button, HelpText, InstructionalImage, Tip } from '@stadia/react-ui';
import ErrorContent from '../../components/ErrorContent';
import LoadingContent from '../../components/LoadingContent';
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
 * Step 3 (reference `ok`/`pk`). "Allow Chrome to download" runs the real
 * WebUSB flash (reference `selectController`): it requests the HID device,
 * then follows the download → install → done transitions. While the download
 * phase is running, the content switches to the loading view and the bottom
 * bar is hidden, as in the reference; a still-locked controller bounces back
 * to the Unlock step. The Next button stays disabled, as in the reference
 * (progress happens via the device button), and "Back to Unlock step" returns.
 */
function DownloadStep() {
  const { state, dispatch, startFlash } = useFlasher();
  const navigate = useNavigate();
  const downloading = state.flashPhase === 'download';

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
      showBottomBar={!downloading}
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
        downloading ? (
          <div className="PanelContent GridSpan6Center GridSmSpanFull GridXsSpanFull">
            <LoadingContent
              major={
                state.mode === 'bruce'
                  ? 'Downloading Bluetooth mode update. Don’t unplug your controller.'
                  : 'Downloading Wi-Fi mode. Don’t unplug your controller.'
              }
              minor="This will only take a moment..."
            />
          </div>
        ) : (
          <div className="PanelContent GridSpan6Center GridSmSpanFull GridXsSpanFull">
            {state.flashError && (
              <ErrorContent>{state.flashError}</ErrorContent>
            )}
            <div className="PanelTopButtonRow">
              <Button variant="secondary" initialFocus onClick={startFlash}>
                Allow Chrome to download
              </Button>
            </div>
            <div className="DialogImageWithTipAndHelpText">
              <div className="DialogImageWithTip">
                <InstructionalImage
                  src={downloadDialogSrc()}
                  alt={DOWNLOAD_ALT}
                  aspectRatio={1.9722650231124808}
                >
                  <Tip icon="info">{DOWNLOAD_TIP}</Tip>
                </InstructionalImage>
              </div>
              <HelpText>
                No compatible devices found? The controller may still be locked. Go back to the Unlock step and try again.
              </HelpText>
            </div>
          </div>
        )
      }
    />
  );
}

export default DownloadStep;
