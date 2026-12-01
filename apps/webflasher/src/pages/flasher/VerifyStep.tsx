import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, HelpText, InstructionalImage, Tip } from '@stadia/react-ui';
import ErrorContent from '../../components/ErrorContent';
import StepScreen from '../../components/StepScreen';
import { verifyDialogSrc } from '../../assets/locale-assets';
import plugInDiagram from '../../assets/Verify_Plug_in_controller.svg';
import { useFlasher } from '../../state/FlasherContext';

const VERIFY_ALT =
  'A two-part image illustrating what to do during this step after selecting the ' +
  '\u201cAllow Chrome to verify\u201d button. The first part shows the Chrome ' +
  'device list dialog with the text \u201cstadia.google.com wants to connect\u201d. ' +
  'The device list has one entry titled \u201cStadia Controller rev. A\u201d as an ' +
  'example. A mouse is clicking the device to select it. In the second part, a ' +
  'mouse is clicking the \u201cConnect\u201d button in that same dialog.';

/** `Vj("Stadia Controller", "SP Blank RT Family", "USB COMPOSITE DEVICE", "Bootloader")` */
const VERIFY_TIP =
  'The Stadia Controller name should include \u201cStadia Controller\u201d. ' +
  'The name could instead include \u201cSP Blank RT Family\u201d, ' +
  '\u201cUSB COMPOSITE DEVICE\u201d, or \u201cBootloader\u201d.';

/**
 * Step 1 (reference `Lj`/`Mj` plug-in phase, `Oj`/`Pj` allow phase). The
 * stepper is "flasher" when a mode is selected and "empty" for a mode check.
 * "Allow Chrome to verify" runs the real WebUSB verify pass; a usable bruce
 * result advances to Unlock, anything else shows a message on this screen.
 */
function VerifyStep() {
  const { state, dispatch, startVerify } = useFlasher();
  const navigate = useNavigate();
  const [verifying, setVerifying] = useState(false);
  const exit = () => navigate('/');
  const stepperMode = state.mode ? 'flasher' : 'empty';
  const allowVerify = () => {
    setVerifying(true);
    startVerify().finally(() => setVerifying(false));
  };

  if (state.verifyPhase === 'plug-in') {
    return (
      <StepScreen
        stepNumber={1}
        title="First, plug your Stadia Controller into your computer"
        subtitle="Make sure your controller has been charged for 30 minutes, and you’re using a USB data cable."
        stepperMode={stepperMode}
        nextLabel="Continue"
        onNext={() => dispatch({ type: 'verify-continue' })}
        onExit={exit}
        content={
          <div className="PanelContent GridSpan6Center GridSmSpan4Center GridXsSpanFull">
            <InstructionalImage
              src={plugInDiagram}
              alt="A Stadia Controller with an arrow indicating that you plug the USB cable into the USB port on the top of the controller."
              aspectRatio={1.3333333333333333}
            />
          </div>
        }
      />
    );
  }

  return (
    <StepScreen
      stepNumber={1}
      title="Allow Chrome to verify your controller"
      subtitle="This opens a device list by your URL bar. Select your controller in the list, then click “Connect”."
      stepperMode={stepperMode}
      showNext={state.mode !== null}
      onExit={exit}
      content={
        <div className="PanelContent GridSpan6Center GridSmSpan4Center GridXsSpanFull">
          {state.flashError && (
            <ErrorContent>{state.flashError}</ErrorContent>
          )}
          <div className="PanelTopButtonRow">
            <Button
              variant="secondary"
              initialFocus={!verifying}
              disabled={verifying}
              onClick={allowVerify}
            >
              Allow Chrome to verify
            </Button>
          </div>
          <div className="DialogImageWithTipAndHelpText">
            <div className="DialogImageWithTip">
              <InstructionalImage
                src={verifyDialogSrc()}
                alt={VERIFY_ALT}
                aspectRatio={1.9722650231124808}
              >
                <Tip icon="info">{VERIFY_TIP}</Tip>
              </InstructionalImage>
            </div>
            <HelpText>
              No compatible devices found? Make sure your controller has been charged for 30 minutes and you’re using a USB data cable, then try again.
            </HelpText>
          </div>
        </div>
      }
    />
  );
}

export default VerifyStep;
