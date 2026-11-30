import Button from '../components/core/Button';
import FaqItem from '../components/core/FaqItem';
import KeyThingCard from '../components/core/KeyThingCard';
import heroImage1x from '../assets/controller-1x.webp';
import heroImage2x from '../assets/controller-2x.webp';
import logoMark from '../assets/logo-mark.svg';

const HELP_CENTER_URL = 'https://support.google.com/stadia?p=controllerconnect';
const DEVICES_URL =
  'https://support.google.com/stadia?p=controllerconnect#devicelist';

export interface HomeProps {
  /** Hero call to action (original: click:selectAction) */
  onStart?: () => void;
  /** "Switch to Bluetooth mode" card button (original: click:selectBruce) */
  onSwitchToBluetooth?: () => void;
  /** "Go to mode selection page" card button (original: click:selectAction) */
  onGoToModeSelection?: () => void;
}

export default function Home({
  onStart,
  onSwitchToBluetooth,
  onGoToModeSelection,
}: HomeProps) {
  return (
    <div className="Grid MainContentContainer">
      <div className="HeroContentContainer GridSpanFull">
        <div className="HeroContent">
          <img className="LogoMark" width={48} height={32} src={logoMark} alt="Stadia" />
          <h1>Flash your Stadia® Controller</h1>
          <p role="doc-subtitle">
            Switch your Stadia Controller to Bluetooth mode to keep gaming
            wirelessly on your favorite devices and services after Stadia
            {'\u00a0'}down
          </p>
          <div className="ButtonAndMetatext">
            <Button
              id="main-call-to-action"
              icon="arrow_right_alt"
              onClick={onStart}
            >
              Flash your controller
            </Button>
            <div className="Metatext">
              Switching to Bluetooth mode downloads a software update
              <br />
              System requirements: Chrome 108 or newer
            </div>
          </div>
        </div>
        <img
          className="HeroImage GridSpanFull"
          src={heroImage1x}
          srcSet={`${heroImage1x} 1x, ${heroImage2x} 1.5x`}
          alt="A Stadia Controller with a hand-drawn rocket flying out of the top alongside pulsing Bluetooth radio waves."
        />
      </div>

      <div className="KeyThingsArea GridSpan10Center GridSmSpanFull GridXsSpanFull">
        <h2 className="KeyThingsTitle">Important things to know</h2>
        <div className="KeyThingsCardContainer">
          <KeyThingCard
            icon="toggle_on"
            heading="Switching is permanent"
            content="Once you switch your controller to Bluetooth mode, you can’t change it back to use Wi-Fi on Stadia. You can still play wired with USB in Bluetooth mode."
            bottom={
              <Button variant="text" onClick={onSwitchToBluetooth}>
                Switch to Bluetooth mode
              </Button>
            }
          />
          <KeyThingCard
            icon="calendar_today"
            heading="Available until December 31, 2023"
            content="You can switch to Bluetooth mode, check the controller mode, and check for Bluetooth updates until Dec 31, 2023."
            bottom={
              <Button variant="text" onClick={onGoToModeSelection}>
                Go to mode selection page
              </Button>
            }
          />
        </div>
      </div>

      <div className="FaqArea GridSpan8Center GridSmSpanFull GridXsSpanFull">
        <h2 className="FaqAreaTitle">Find the answers you need</h2>
        <div className="FaqItemList">
          <FaqItem
            question="How do I pair my controller using Bluetooth?"
            answer={
              <>
                {'After switching your controller into Bluetooth mode, press and hold the “Y + Stadia” buttons for 2 seconds to enter pairing mode. The status light will flash orange.\n\nThen, go to the device you want to play on and pair your controller in the settings. Once paired and connected, the status light on the controller will turn solid white.\n\nCongrats! You’re ready to start playing. The next time you turn on the controller, it should automatically connect to the last paired device.'}
                <p>
                  {/* Wired to the getting-started modal once it is ported */}
                  <a href="#">Learn how to use Bluetooth mode</a>
                </p>
              </>
            }
          />
          <FaqItem
            question="What devices are supported?"
            answer={
              <>
                {'Not all Bluetooth devices are the same, so compatibility will vary. The Stadia Controller uses Bluetooth Low Energy connections, so some features, such as pass-through audio, aren’t possible wirelessly.\n\nWe’ve verified that the Stadia Controller works for gameplay with the list of supported devices. It hasn’t been tested with all Bluetooth device types, so it might not work with others.'}
                <p>
                  <a target="_blank" href={DEVICES_URL}>
                    List of supported devices
                  </a>
                </p>
              </>
            }
          />
          <FaqItem
            question="Is audio supported in Bluetooth mode?"
            answer={
              'When using the controller wirelessly in Bluetooth mode, the 3.5mm port and USB port won’t be able to be used for headphones.\n\nWhen using the controller wired with USB, you’ll be able to plug headphones into the controller’s 3.5mm port.'
            }
          />
          <FaqItem
            question="Can I remap the Assistant and Capture buttons?"
            answer={
              'Yes. By default, the Google Assistant and Capture buttons won’t do anything in Bluetooth mode until remapped. You can remap the buttons using button mapping services.'
            }
          />
          <FaqItem
            question="How do I verify my controller’s mode?"
            answer={
              <>
                {'You can verify whether your controller is in Bluetooth mode by checking the controller mode. Doing this also checks for any updates to Bluetooth mode.'}
                <p>
                  {/* Wired to the mode-check flow once it is ported */}
                  <a href="#">Check controller mode</a>
                </p>
              </>
            }
          />
          <FaqItem
            question="I can’t complete a step. What should I do?"
            answer={
              <>
                {'Make sure your controller is charged for at least 30 minutes, and that you’re using a USB data cable that can transfer data. The cable that came with your controller will work.'}
                <p>
                  <a target="_blank" href={HELP_CENTER_URL}>
                    Go to Bluetooth mode Help Center
                  </a>
                </p>
              </>
            }
          />
          <FaqItem
            question="My controller isn’t working. What should I do?"
            answer={
              <>
                {'Make sure your controller is charged for at least 30 minutes. Unplug your controller and hold the Stadia button for 10 seconds — this should reset the device to be playable again.\n\nIf this still doesn’t work, factory reset the controller by holding the Google Assistant and Capture buttons for 6 seconds — the controller should vibrate and the status light should flash.'}
                <p>
                  <a target="_blank" href={HELP_CENTER_URL}>
                    Go to Bluetooth mode Help Center
                  </a>
                </p>
              </>
            }
          />
          <FaqItem
            question="Something else is wrong. Who do I contact?"
            answer={
              <>
                {'Unfortunately, customer support is not available for Bluetooth mode. If you have any questions, please go to the help center article.'}
                <p>
                  <a target="_blank" href={HELP_CENTER_URL}>
                    Go to Bluetooth mode Help Center
                  </a>
                </p>
              </>
            }
          />
        </div>
      </div>

      <div className="LegalArea GridSpan10Center GridSmSpanFull GridXsSpanFull">
        The Bluetooth® word mark and logos are registered trademarks owned by
        Bluetooth SIG, Inc. and any use of such marks by Google is under license.
        Other trademarks and trade names are those of their respective owners.
      </div>
    </div>
  );
}
