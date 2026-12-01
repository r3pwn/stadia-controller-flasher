import { useNavigate } from 'react-router-dom';
import { Button, ButtonStack, InstructionalImage, Tip } from '@stadia/react-ui';
import StepScreen from '../../components/StepScreen';
import finishBluetooth from '../../assets/Finish_Bluetooth_enabled.svg';
import { useFlasher } from '../../state/FlasherContext';

const DONE_ALT =
  'A Stadia Controller emitting Bluetooth radio waves to a desktop, laptop, and ' +
  'mobile phone. The screens all have the Bluetooth symbol on them, and a ' +
  'hand-drawn rocket is launching out of the screens towards the controller.';

const DONE_TIP =
  'Tip: The first time you turn on the controller, it should enter pairing mode ' +
  '\u2014 the status light should flash orange. To enter pairing mode manually, ' +
  'hold the \u201cY + Stadia\u201d buttons for 2 seconds. Once paired, the ' +
  'controller auto-connects to the last paired device when turned on.';

/**
 * The success screen (reference `Ik`/`Jk`, bruce variant). All four steps show
 * completed, and there is no bottom bar — the actions live in a ButtonStack.
 * The "Learn how to pair with Bluetooth" button is omitted until the
 * getting-started modal is ported (it is the `gettingStartedModal1` action).
 */
function DoneStep() {
  const { dispatch } = useFlasher();
  const navigate = useNavigate();

  return (
    <StepScreen
      stepNumber={4}
      stepCompleted
      title="The latest Bluetooth mode update is installed. Game on!"
      subtitle={'Your controller is in Bluetooth mode and can pair to Bluetooth devices.\nYou can now unplug your controller.'}
      showBottomBar={false}
      onExit={() => navigate('/')}
      content={
        <div className="PanelContent GridSpan6Center GridSmSpanFull GridXsSpanFull">
          <div className="DialogImageWithTipAndHelpText">
            <div className="DialogImageWithTip">
              <InstructionalImage
                src={finishBluetooth}
                alt={DONE_ALT}
                aspectRatio={1.9722650231124808}
              >
                <Tip icon="lightbulb">{DONE_TIP}</Tip>
              </InstructionalImage>
            </div>
          </div>
          <ButtonStack className="GridSpan4Center GridSmSpan4Center GridXsSpanFull">
            <Button
              variant="stadiasecondary"
              onClick={() => dispatch({ type: 'restart' })}
            >
              Update another Stadia Controller
            </Button>
            <Button variant="stadiatext" onClick={() => navigate('/')}>
              Return to home
            </Button>
          </ButtonStack>
        </div>
      }
    />
  );
}

export default DoneStep;
