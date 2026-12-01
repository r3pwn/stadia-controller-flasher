// Wizard state machine for the /flash flow.
//
// Mirrors the reference APP_CONFIG + action map (selectBruce/checkMode/
// agreeToTerms/verifyController/selectControllerUsbDevice). The Verify and
// Download steps drive the real @stadia/webusb-flash device calls (the async
// wrappers live in FlasherContext); this reducer only tracks their results.

import type { Mode, HwTier, FlashPhase } from '@stadia/webusb-flash';

export type Step =
  | 'mode-select'
  | 'verify'
  | 'unlock'
  | 'download'
  | 'install'
  | 'done';

export type VerifyPhase = 'plug-in' | 'allow';

export interface FlasherState {
  /** APP_CONFIG.C — the selected mode (bruce) or null for a mode check */
  mode: Mode;
  /** APP_CONFIG.Ca — the user previously accepted the ToS */
  agreedToTerms: boolean;
  /** APP_CONFIG.Ja — the ToS dialog checkbox (reset when the dialog opens) */
  termsAccepted: boolean;
  termsDialogOpen: boolean;
  /** The "Reset your controller and start over" dialog (reference `Ei`/`Fi`) */
  resetDialogOpen: boolean;
  step: Step;
  verifyPhase: VerifyPhase;
  /** The verification result, kept for the flash (serial + tier) */
  verified: { serialNumber: string; tier: HwTier } | null;
  /** The flash lifecycle: idle, downloading, or installing */
  flashPhase: FlashPhase | 'idle';
  /** Firmware upload progress (0-100), or null when never reported */
  flashProgress: number | null;
  /** An error message to show on the current screen, or null */
  flashError: string | null;
}

export const initialState: FlasherState = {
  mode: null,
  agreedToTerms: false,
  termsAccepted: false,
  termsDialogOpen: false,
  resetDialogOpen: false,
  step: 'mode-select',
  verifyPhase: 'plug-in',
  verified: null,
  flashPhase: 'idle',
  flashProgress: null,
  flashError: null,
};

export type FlasherAction =
  // selectBruce: C = "bruce"; rm()
  | { type: 'select-bruce' }
  // checkMode: C = void 0; rm()
  | { type: 'check-mode' }
  // dialogCheckboxChange
  | { type: 'toggle-terms-accept' }
  // agreeToTerms: Ca = true; rm()
  | { type: 'agree-to-terms' }
  // closeDialog
  | { type: 'close-terms-dialog' }
  // selectControllerUsbDevice found a locked controller — the reference
  // "Reset your controller and start over" dialog (`Ei` with a mode, `Fi` for a mode check)
  | { type: 'show-reset-dialog' }
  | { type: 'close-reset-dialog' }
  // connectController: rm() — start over from the Verify step
  | { type: 'start-over' }
  // enterSdpMode — continue to the Unlock step
  | { type: 'enter-sdp-mode' }
  // verifyController: Y(Oj, { C })
  | { type: 'verify-continue' }
  // verifyController resolved with a usable result — store serial + tier, advance to Unlock
  | { type: 'verify-success'; serialNumber: string; tier: HwTier }
  // verifyController resolved with an error — show the message, stay on the screen
  | { type: 'verify-error'; message: string }
  // unlock "Next" (uploadFlashloader) — the physical unlock was done, advance to Download
  | { type: 'unlock-next' }
  // flashController started — the device prompt is up, downloading
  | { type: 'flash-start' }
  // flashController crossed into the install phase
  | { type: 'flash-phase'; phase: FlashPhase }
  // firmware upload progress tick
  | { type: 'flash-progress'; progress: number }
  // flashController failed — reset the phase, show the message on the current screen
  | { type: 'flash-error'; message: string }
  // flashController succeeded — the done screen
  | { type: 'flash-complete' }
  // download "Back to Unlock step" (enterSdpMode) — go back to Unlock
  | { type: 'back-to-unlock' }
  // "Update another Stadia Controller" (selectAction) — restart at mode selection,
  // keeping the ToS acceptance, as in the reference (Ca persists)
  | { type: 'restart' };

/**
 * The reference `rm()`: if the ToS was already accepted, go to Verify;
 * otherwise open the ToS dialog (which leaves the current screen in place).
 */
function rm(state: FlasherState, mode: Mode): FlasherState {
  return state.agreedToTerms
    ? { ...state, mode, step: 'verify', verifyPhase: 'plug-in' }
    : { ...state, mode, termsDialogOpen: true, termsAccepted: false };
}

export function flasherReducer(
  state: FlasherState,
  action: FlasherAction,
): FlasherState {
  switch (action.type) {
    case 'select-bruce':
      return rm(state, 'bruce');
    case 'check-mode':
      return rm(state, null);
    case 'toggle-terms-accept':
      return { ...state, termsAccepted: !state.termsAccepted };
    case 'agree-to-terms':
      return {
        ...state,
        agreedToTerms: true,
        termsDialogOpen: false,
        step: 'verify',
        verifyPhase: 'plug-in',
      };
    case 'close-terms-dialog':
      return { ...state, termsDialogOpen: false, termsAccepted: false };
    case 'show-reset-dialog':
      return { ...state, resetDialogOpen: true };
    case 'close-reset-dialog':
      return { ...state, resetDialogOpen: false };
    case 'start-over':
      return { ...rm(state, state.mode), resetDialogOpen: false };
    case 'enter-sdp-mode':
      return { ...state, resetDialogOpen: false, step: 'unlock' };
    case 'verify-continue':
      return { ...state, verifyPhase: 'allow' };
    case 'verify-success':
      return {
        ...state,
        verified: {
          serialNumber: action.serialNumber,
          tier: action.tier,
        },
        step: 'unlock',
        flashError: null,
      };
    case 'verify-error':
      return { ...state, flashError: action.message };
    case 'unlock-next':
      return { ...state, step: 'download' };
    case 'flash-start':
      return { ...state, flashPhase: 'download', flashProgress: 0, flashError: null };
    case 'flash-phase':
      return {
        ...state,
        flashPhase: action.phase,
        ...(action.phase === 'install' ? { step: 'install' } : {}),
      };
    case 'flash-progress':
      return { ...state, flashProgress: action.progress };
    case 'flash-error':
      return { ...state, flashPhase: 'idle', flashError: action.message };
    case 'flash-complete':
      return { ...state, step: 'done', flashPhase: 'idle', flashProgress: 100 };
    case 'back-to-unlock':
      return { ...state, step: 'unlock' };
    case 'restart':
      return { ...initialState, agreedToTerms: state.agreedToTerms };
    default:
      return state;
  }
}
