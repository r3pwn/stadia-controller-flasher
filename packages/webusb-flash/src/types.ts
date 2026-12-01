/**
 * The target firmware mode. `null` means "check mode and updates" (the
 * reference `APP_CONFIG.C = void 0`).
 */
export type Mode = 'bruce' | 'gotham' | null;

/**
 * The controller hardware tier, derived from the serial-number prefix (the
 * reference `APP_CONFIG.ba`).
 */
export type HwTier = 'dvt' | 'pvt';

/**
 * The firmware "build" family currently running on the controller (the
 * reference `firmwareBuild`, derived from the build number).
 */
export type FirmwareBuild = 'bruce' | 'gotham';

/**
 * A progress callback reporting a value from 0 to 100.
 */
export type ProgressCallback = (percent: number) => void;

/**
 * The action the app should surface when a non-OEM (i.e. still-locked) device
 * is detected during verification (the reference `Di` screen `rb` action).
 */
export type NotOemAction =
  | 'enter-sdp-mode'
  | 'upload-flashloader'
  | 'upload-firmware';

/**
 * Data collected during a successful verification pass (the reference
 * `APP_CONFIG.serialNumber` / `.ba` / `.U` plus the read build info).
 */
export interface VerifiedData {
  serialNumber: string;
  tier: HwTier;
  currentBuild: FirmwareBuild;
  firmwareVersion: number;
  batteryLevel: number;
}
