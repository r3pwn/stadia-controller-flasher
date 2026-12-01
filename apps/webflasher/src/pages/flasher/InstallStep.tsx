import { useNavigate } from 'react-router-dom';
import { Button, HelpText, InstructionalImage, ProgressBar, Tip } from '@stadia/react-ui';
import ErrorContent from '../../components/ErrorContent';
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
 * Step 4 (reference `Bk`/`Ck`). There is no Next button, as in the reference.
 * This screen is the continuation of the flash that started on the Download
 * step: while the install phase is running, the content shows the firmware
 * upload progress (reference `Ih("progress-bar", "Installation progress",
 * progress)`) and the bottom bar is hidden. When idle, "Allow Chrome to
 * install" re-runs the flash (reference `click:selectController`), which
 * also serves as the retry after a failed flash.
 */
function InstallStep() {
  const { state, startFlash } = useFlasher();
  const navigate = useNavigate();
  const installing = state.flashPhase !== 'idle';

  return (
    <StepScreen
      stepNumber={4}
      title={state.mode === 'bruce' ? 'Install Bluetooth mode' : 'Install & enable Wi-Fi mode'}
      subtitle={'One more time \u2014 select your controller in the Chrome device list, then click \u201cConnect\u201d.\nInstallation will start automatically, and should only take a minute.'}
      showNext={false}
      showBottomBar={!installing}
      onExit={() => navigate('/')}
      content={
        installing ? (
          <div className="PanelContent GridSpan6Center GridSmSpanFull GridXsSpanFull">
            <div className="LoadingContent">
              <ProgressBar
                id="progress-bar"
                value={state.flashProgress ?? undefined}
                aria-label="Installation progress"
              />
              <div className="LoadingText">
                <label className="Major" htmlFor="progress-bar">
                  {state.mode === 'bruce'
                    ? 'Installing Bluetooth mode update. Don’t unplug your controller.'
                    : 'Installing Wi-Fi mode. Don’t unplug your controller.'}
                </label>
              </div>
            </div>
          </div>
        ) : (
          <div className="PanelContent GridSpan6Center GridSmSpanFull GridXsSpanFull">
            {state.flashError && (
              <ErrorContent>{state.flashError}</ErrorContent>
            )}
            <div className="PanelTopButtonRow">
              <Button variant="secondary" initialFocus onClick={startFlash}>
                Allow Chrome to install
              </Button>
            </div>
            <div className="DialogImageWithTipAndHelpText">
              <div className="DialogImageWithTip">
                <InstructionalImage
                  src={installDialogSrc()}
                  alt={INSTALL_ALT}
                  aspectRatio={1.9722650231124808}
                >
                  <Tip icon="info">{INSTALL_TIP}</Tip>
                </InstructionalImage>
              </div>
              <HelpText>
                No compatible device found? Make sure your controller is plugged in and try again.
              </HelpText>
            </div>
          </div>
        )
      }
    />
  );
}

export default InstallStep;
