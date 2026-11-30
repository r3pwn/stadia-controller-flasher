import { useNavigate } from 'react-router-dom';
import ControllerButton from '../../components/core/ControllerButton';
import InstructionCard from '../../components/core/InstructionCard';
import StepScreen from '../../components/StepScreen';
import unlockUnplug from '../../assets/Unlock_Unplug.svg';
import unlockOptionPlug from '../../assets/Unlock_Option_Plug.svg';
import unlockFourButtons from '../../assets/Unlock_Four_buttons.svg';
import { useFlasher } from '../../state/FlasherContext';

/**
 * Step 2 (reference `kk`): the three unlock instruction cards. "Next step"
 * (uploadFlashloader) is the WebUSB stub — it advances to Download.
 */
function UnlockStep() {
  const { dispatch } = useFlasher();
  const navigate = useNavigate();

  return (
    <StepScreen
      stepNumber={2}
      title="Unlock your Stadia Controller"
      subtitle="Your controller needs to be unlocked to download updates. Follow these instructions to unlock your controller."
      onNext={() => dispatch({ type: 'unlock-next' })}
      onExit={() => navigate('/')}
      content={
        <div
          className="PanelContent InstructionCards GridSpanFull"
          aria-label="Instructions"
        >
          <InstructionCard
            icon="1"
            diagramSrc={unlockUnplug}
            diagramAlt="A Stadia Controller with the USB cord being unplugged out of the controller\u2019s USB port."
            title="Unplug your controller to power it off"
            metatext="If it turns on again, hold the Stadia button for 4 seconds to power it off."
          />
          <InstructionCard
            icon="2"
            diagramSrc={unlockOptionPlug}
            diagramAlt="A Stadia Controller with the Menu button being held down, while a USB cord is being plugged into the controller\u2019s USB port. The menu button is the top-left button on the front face of the controller, closest to the directional pad."
            title={
              <>
                Hold{' '}
                <ControllerButton
                  variant="option"
                  aria-label="the Menu button"
                >
                  more_horiz
                </ControllerButton>{' '}
                while plugging in your controller
              </>
            }
            titleAriaLabel="Hold the Menu button while plugging in your controller"
            metatext="The status light should remain off. If it turns on, unplug and try again."
          />
          <InstructionCard
            icon="3"
            diagramSrc={unlockFourButtons}
            diagramAlt="A plugged-in Stadia Controller with the Menu button, the Google Assistant button, the A button, and the Y button indicated. The menu button is the top-left oval button on the front face of the controller, closest to the directional pad. The circular Google Assistant button is just below and slightly to the right of the Menu button. The circular A and Y buttons are on the right side of the front face of the controller in a diamond formation with 2 other circular buttons, 4 buttons total. In this formation, the Y button is the top button, and the A button is the bottom button."
            title={
              <>
                Press{' '}
                <ControllerButton
                  variant="option"
                  aria-label="the Menu button"
                >
                  more_horiz
                </ControllerButton>{' '}
                +{' '}
                <ControllerButton
                  variant="assistant"
                  aria-label="the Google Assistant button"
                >
                  google_assistant
                </ControllerButton>{' '}
                +{' '}
                <ControllerButton variant="btna" aria-label="the A button">
                  A
                </ControllerButton>{' '}
                +{' '}
                <ControllerButton variant="btny" aria-label="the Y button">
                  Y
                </ControllerButton>{' '}
                at the same time
              </>
            }
            titleAriaLabel="Press the Menu button, the Google Assistant button, the A button, and the Y button at the same time"
            metatext="There won\u2019t be any controller feedback. Go to the next step to confirm it unlocked."
          />
        </div>
      }
    />
  );
}

export default UnlockStep;
