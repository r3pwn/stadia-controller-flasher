import {
  createContext,
  useContext,
  useReducer,
  useRef,
  type Dispatch,
  type ReactNode,
} from 'react';
import { flashController, verifyController } from '@stadia/webusb-flash';
import type { VerifyOutcome } from '@stadia/webusb-flash';
import { FIRMWARE_BASE, FIRMWARE_LIST, FLASHLOADER } from '../firmware';
import {
  flasherReducer,
  initialState,
  type FlasherAction,
  type FlasherState,
} from './flasher';

export interface FlasherContextValue {
  state: FlasherState;
  dispatch: Dispatch<FlasherAction>;
  /**
   * Runs the WebUSB verify pass for the selected mode (reference
   * `selectControllerUsbDevice`). Proceeds to Unlock only for a usable bruce
   * result (mode mismatch, update available, or already up to date); anything
   * else shows a message on the verify screen.
   */
  startVerify: () => Promise<void>;
  /**
   * Runs the WebUSB flash (reference `selectController`): requests the HID
   * device, then follows the download → install → done phase transitions.
   * A still-locked controller bounces back to the Unlock step.
   */
  startFlash: () => Promise<void>;
}

const FlasherContext = createContext<FlasherContextValue | null>(null);

export interface FlasherProviderProps {
  children: ReactNode;
  /**
   * An action to fold into the initial state on mount — used to enter the
   * flow already in a selected mode (e.g. the home "Switch to Bluetooth mode"
   * CTA, which is the reference `selectBruce` and skips mode selection).
   */
  initialAction?: FlasherAction;
}

/** The verify results that let the flash flow continue (all carry VerifiedData). */
function isProceedResult(
  result: VerifyOutcome,
): result is Extract<
  VerifyOutcome,
  { type: 'mode-mismatch' | 'update-available' | 'up-to-date' }
> {
  return (
    result.type === 'mode-mismatch' ||
    result.type === 'update-available' ||
    result.type === 'up-to-date'
  );
}

function describeVerifyFailure(result: VerifyOutcome): string {
  switch (result.type) {
    case 'no-device':
      return 'No device selected. Plug your controller in, then try again.';
    case 'error':
      return result.message;
    case 'blocked-serial':
      return `This controller can\u2019t be updated with this firmware (its serial number starts with ${result.prefix}).`;
    case 'low-battery':
      return `The controller\u2019s battery is too low to update (${result.batteryLevel}%). Charge it for 30 minutes, then try again.`;
    case 'gotham':
      return 'Your controller is already running the latest firmware.';
    case 'up-to-date':
      return 'Your controller is already up to date.';
    case 'mode-mismatch':
      return 'Verification failed. Try again.';
    default:
      return 'Verification failed. Try again.';
  }
}

export function FlasherProvider({ children, initialAction }: FlasherProviderProps) {
  const [state, dispatch] = useReducer(
    flasherReducer,
    initialState,
    (init) => (initialAction ? flasherReducer(init, initialAction) : init),
  );

  // The async callbacks below outlive the render that scheduled them, so they
  // read the latest state from a ref rather than a stale closure.
  const stateRef = useRef(state);
  stateRef.current = state;

  const startVerify = async () => {
    const { mode } = stateRef.current;
    let result: VerifyOutcome;
    try {
      result = await verifyController(mode);
    } catch (err) {
      dispatch({ type: 'verify-error', message: String(err) });
      return;
    }
    if (mode === 'bruce' && isProceedResult(result)) {
      dispatch({
        type: 'verify-success',
        serialNumber: result.serialNumber,
        tier: result.tier,
      });
      return;
    }
    if (result.type === 'not-oem-mode' || result.type === 'not-oem-mode-no-mode') {
      dispatch({ type: 'show-reset-dialog' });
      return;
    }
    dispatch({ type: 'verify-error', message: describeVerifyFailure(result) });
  };

  const startFlash = async () => {
    const { mode, verified } = stateRef.current;
    if (mode !== 'bruce') return;
    dispatch({ type: 'flash-start' });
    // The flash library is generic, so the app owns the firmware selection
    // (the `pvt` fallback mirrors the old library behaviour when
    // verification was skipped).
    const tier = verified?.tier ?? 'pvt';
    if (!verified?.tier) {
      console.warn(
        'The verification step was skipped. This may result in the wrong firmware being flashed to DVT controllers.',
      );
    }
    try {
      const result = await flashController({
        mode: 'bruce',
        flashloader: FLASHLOADER,
        firmware: FIRMWARE_LIST[`bruce_${tier}`],
        firmwareBase: FIRMWARE_BASE,
        serialNumber: verified?.serialNumber,
        onProgress: (progress) =>
          dispatch({ type: 'flash-progress', progress }),
        onPhase: (phase) => dispatch({ type: 'flash-phase', phase }),
      });
      switch (result.type) {
        case 'complete':
        case 'skipped-verification':
          dispatch({ type: 'flash-complete' });
          return;
        case 'not-unlocked':
          dispatch({
            type: 'flash-error',
            message:
              'The controller is still locked. Go back to the Unlock step, then try again.',
          });
          dispatch({ type: 'back-to-unlock' });
          return;
        case 'no-device':
          dispatch({
            type: 'flash-error',
            message:
              'No device selected. Plug your controller in, then try again.',
          });
          return;
        case 'unconfirmed':
          dispatch({
            type: 'flash-error',
            message:
              'The update finished, but the controller didn\u2019t reconnect for confirmation. If it isn\u2019t in Bluetooth mode, repeat the install.',
          });
          return;
        case 'interrupted-unplugged':
          dispatch({
            type: 'flash-error',
            message:
              'The controller was unplugged during the flash. Plug it back in, then try again.',
          });
          return;
        case 'failed':
          dispatch({ type: 'flash-error', message: result.message });
          return;
      }
    } catch (err) {
      dispatch({ type: 'flash-error', message: String(err) });
    }
  };

  return (
    <FlasherContext.Provider
      value={{ state, dispatch, startVerify, startFlash }}
    >
      {children}
    </FlasherContext.Provider>
  );
}

export function useFlasher(): FlasherContextValue {
  const value = useContext(FlasherContext);
  if (!value) {
    throw new Error('useFlasher must be used within a FlasherProvider');
  }
  return value;
}
