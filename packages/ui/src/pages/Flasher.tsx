import { useLocation } from 'react-router-dom';
import {
  FlasherProvider,
  useFlasher,
} from '../state/FlasherContext';
import type { FlasherAction } from '../state/flasher';
import ModeSelection from './flasher/ModeSelection';
import VerifyStep from './flasher/VerifyStep';
import UnlockStep from './flasher/UnlockStep';
import DownloadStep from './flasher/DownloadStep';
import InstallStep from './flasher/InstallStep';
import DoneStep from './flasher/DoneStep';
import TermsDialog from './flasher/TermsDialog';
import ResetDialog from './flasher/ResetDialog';

function FlasherView() {
  const { state } = useFlasher();

  let screen;
  switch (state.step) {
    case 'verify':
      screen = <VerifyStep />;
      break;
    case 'unlock':
      screen = <UnlockStep />;
      break;
    case 'download':
      screen = <DownloadStep />;
      break;
    case 'install':
      screen = <InstallStep />;
      break;
    case 'done':
      screen = <DoneStep />;
      break;
    case 'mode-select':
    default:
      screen = <ModeSelection />;
      break;
  }

  return (
    <>
      {screen}
      <TermsDialog />
      <ResetDialog />
    </>
  );
}

/**
 * The /flash route (the reference flasher flow). The state machine is provided
 * here; `initialAction` lets a home CTA enter the flow already in a selected
 * mode (the "Switch to Bluetooth mode" CTA is the reference `selectBruce`).
 */
export default function Flasher() {
  const location = useLocation();
  const navState = location.state as
    | { initialAction?: FlasherAction }
    | null;

  return (
    <FlasherProvider initialAction={navState?.initialAction}>
      <FlasherView />
    </FlasherProvider>
  );
}
