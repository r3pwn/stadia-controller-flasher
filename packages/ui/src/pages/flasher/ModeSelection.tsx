import { useNavigate } from 'react-router-dom';
import ActionCard from '../../components/core/ActionCard';
import Button from '../../components/core/Button';
import WizardPanel from '../../components/WizardPanel';
import { useFlasher } from '../../state/FlasherContext';

const DEVICES_URL =
  'https://support.google.com/stadia?p=controllerconnect#devicelist';

/**
 * The mode selection page (reference `Hj`): the "What would you like to do"
 * screen with the two ActionCards. The dogfood-only "Revert to Wi-Fi mode"
 * button is omitted, as with all `checkIfGoogleStaff()`-gated UI.
 */
function ModeSelection() {
  const { dispatch } = useFlasher();
  const navigate = useNavigate();

  return (
    <WizardPanel
      topLeft={
        <Button
          variant="stadiatext"
          icon="arrow_back"
          iconSide="left"
          onClick={() => navigate('/')}
        >
          Return to home
        </Button>
      }
      instructions={
        <>
          <h1>What would you like to do with your Stadia Controller?</h1>
          <p role="doc-subtitle">
            You&rsquo;ll need a USB data cable for these actions. The cable that
            came with your controller will work.
          </p>
        </>
      }
    >
      <div className="PanelContent CardsAction GridSpan10Center GridSmSpanFull GridXsSpanFull">
        <ActionCard
          title="Switch to Bluetooth Mode"
          icon="bluetooth_searching"
          metatext={
            <>
              <p>
                Play wirelessly on supported Bluetooth devices. This disables
                Stadia Wi-Fi wireless play.
              </p>
              <p>
                <strong>Switching is permanent</strong>
              </p>
              <p>
                <a target="_blank" href={DEVICES_URL}>
                  List of supported devices
                </a>
              </p>
            </>
          }
          time="3 min"
          timeAriaLabel="Estimated time of 3 minutes"
          bottom={
            <Button
              variant="secondary"
              initialFocus
              aria-label="Start switching the controller into Bluetooth mode"
              onClick={() => dispatch({ type: 'select-bruce' })}
            >
              Start
            </Button>
          }
        />
        <ActionCard
          title="Check mode and updates"
          icon="update"
          metatext="Check if your controller is in Bluetooth mode, and if a Bluetooth update is available."
          time="1 min"
          timeAriaLabel="Estimated time of 1 minute"
          bottom={
            <Button
              variant="outlined"
              onClick={() => dispatch({ type: 'check-mode' })}
            >
              Check
            </Button>
          }
        />
      </div>
    </WizardPanel>
  );
}

export default ModeSelection;
