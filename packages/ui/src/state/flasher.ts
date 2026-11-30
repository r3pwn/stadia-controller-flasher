// Wizard state machine for the /flash flow.
//
// Mirrors the reference APP_CONFIG + action map (selectBruce/checkMode/
// agreeToTerms/verifyController/selectControllerUsbDevice). WebUSB actions are
// stubbed: "Allow Chrome to verify" advances straight to Unlock, and the
// Unlock/Download/Install "Next" buttons chain the steps.

export type Mode = 'bruce' | null; // null = "check mode and updates"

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
  step: Step;
  verifyPhase: VerifyPhase;
}

export const initialState: FlasherState = {
  mode: null,
  agreedToTerms: false,
  termsAccepted: false,
  termsDialogOpen: false,
  step: 'mode-select',
  verifyPhase: 'plug-in',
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
  // verifyController: Y(Oj, { C })
  | { type: 'verify-continue' }
  // selectControllerUsbDevice — WebUSB stub: advance to Unlock
  | { type: 'verify-allow' }
  // unlock "Next" (uploadFlashloader) — stub: advance to Download
  | { type: 'unlock-next' }
  // download "Next" — stub: advance to Install
  | { type: 'download-next' }
  // install "Allow Chrome to install" — WebUSB stub: advance to the done screen
  | { type: 'install-finish' }
  // download "Back to Unlock step" (enterSdpMode) — stub: go back to Unlock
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
    case 'verify-continue':
      return { ...state, verifyPhase: 'allow' };
    case 'verify-allow':
      return { ...state, step: 'unlock' };
    case 'unlock-next':
      return { ...state, step: 'download' };
    case 'download-next':
      return { ...state, step: 'install' };
    case 'install-finish':
      return { ...state, step: 'done' };
    case 'back-to-unlock':
      return { ...state, step: 'unlock' };
    case 'restart':
      return { ...initialState, agreedToTerms: state.agreedToTerms };
    default:
      return state;
  }
}
