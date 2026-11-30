import { ControllerHidConnection, requestHidDevice } from './hid';
import { findStadiaUsbDevice, readFirmwareBuild } from './usb';
import { getFirmwareURL, getFirmwareForMode, BUILD_NUMBERS } from './firmware';
import { HidDeviceDisconnectedError } from './errors';
import type { FirmwareBuild, HwTier, ProgressCallback } from './types';

/**
 * The coarse phase of a flash, so a UI that splits the flash across a
 * "Download" and an "Install" screen can follow along (the reference
 * `selectController` is a single device operation).
 */
export type FlashPhase = 'download' | 'install';

/**
 * The outcome of a flash attempt (reference `selectController` +
 * `getFlashloader`/`xm`).
 */
export type FlashOutcome =
  | { type: 'no-device' }
  | { type: 'not-unlocked' }
  | { type: 'interrupted-unplugged'; action: 'upload-flashloader' | 'upload-firmware' }
  | { type: 'failed'; message: string }
  | { type: 'complete' }
  | { type: 'unconfirmed' }
  | { type: 'skipped-verification' };

export interface FlashOptions {
  /** The target firmware family to flash. */
  mode: FirmwareBuild;
  /** The hardware tier from verification, used to pick the firmware image. */
  tier?: HwTier;
  /** The serial number from verification, used to confirm the flash. */
  serialNumber?: string;
  /** Progress (0-100) during the firmware upload. */
  onProgress?: ProgressCallback;
  /** Notified when the flash crosses from the download to the install phase. */
  onPhase?: (phase: FlashPhase) => void;
}

/**
 * Run the flash step (reference `selectController`): request a HID device,
 * and dispatch to the SDP/flashloader path (8137/309) or the full firmware
 * upload path (5538/115).
 */
export async function flashController(options: FlashOptions): Promise<FlashOutcome> {
  const device = await requestHidDevice();
  if (!device) return { type: 'no-device' };

  const connection = new ControllerHidConnection(device);

  if (
    device.vendorId === 6353 &&
    (device.productId === 37888 || device.productId === 37995)
  ) {
    return { type: 'not-unlocked' };
  }

  try {
    await connection.open();
  } catch (err) {
    console.log(err);
    return { type: 'failed', message: String(err) };
  }

  if (device.vendorId === 8137 && device.productId === 309) {
    return uploadFlashloader(connection, options);
  }
  if (device.vendorId === 5538 && device.productId === 115) {
    return uploadFirmware(connection, options);
  }
  return { type: 'failed', message: 'Unsupported device' };
}

/**
 * Upload the SDP/flashloader image and let the controller pull the firmware
 * (reference `getFlashloader`, for the 8137/309 device).
 */
async function uploadFlashloader(
  connection: ControllerHidConnection,
  options: FlashOptions,
): Promise<FlashOutcome> {
  try {
    options.onPhase?.('download');
    const flashloader = await getFirmwareURL('restricted_ivt_flashloader.bin');
    console.log('flashloader image is ' + flashloader.byteLength + ' bytes');
    await Promise.all([
      connection.uploadSdpImage(flashloader),
      getFirmwareForMode(options.mode, options.tier),
      new Promise((resolve) => setTimeout(resolve, 2000)),
    ]);
    options.onPhase?.('install');
    return { type: 'complete' };
  } catch (err) {
    if (err instanceof HidDeviceDisconnectedError) {
      return { type: 'interrupted-unplugged', action: 'upload-flashloader' };
    }
    return { type: 'failed', message: String(err) };
  }
}

/**
 * Upload a full firmware image over HID and confirm the flash by re-reading
 * the build number once the controller reboots (reference `xm`, for the
 * 5538/115 device).
 */
async function uploadFirmware(
  connection: ControllerHidConnection,
  options: FlashOptions,
): Promise<FlashOutcome> {
  try {
    options.onPhase?.('download');
    const expectedBuild = BUILD_NUMBERS[options.mode];
    const firmware = await getFirmwareForMode(options.mode, options.tier);
    console.log('Firmware image is ' + firmware.byteLength + ' bytes');
    options.onPhase?.('install');
    await connection.uploadFirmware(firmware, (p) =>
      options.onProgress?.(Math.min(Math.max(p, 0), 100)),
    );

    if (!options.serialNumber) {
      console.log('Unable to confirm flash because verification was skipped.');
      return { type: 'skipped-verification' };
    }

    let confirmedBuild: number | null = null;
    const start = Date.now();
    while (true) {
      const elapsed = Date.now() - start;
      if (confirmedBuild !== null || elapsed > 10_000) {
        console.log(
          (confirmedBuild !== null ? 'Reconnected' : 'Failed to reconnect') +
            ' within ' +
            elapsed +
            'ms',
        );
        if (confirmedBuild !== expectedBuild) return { type: 'unconfirmed' };
        return { type: 'complete' };
      }
      await new Promise((resolve) => setTimeout(resolve, 250));
      const usbDevice = await findStadiaUsbDevice(options.serialNumber);
      if (!usbDevice) continue;
      try {
        await usbDevice.open();
        confirmedBuild = await readFirmwareBuild(usbDevice);
        console.log('Controller firmware version is now ' + confirmedBuild);
      } catch (err) {
        console.log(err);
      } finally {
        await usbDevice.close().catch(() => {});
      }
    }
  } catch (err) {
    if (err instanceof HidDeviceDisconnectedError) {
      return { type: 'interrupted-unplugged', action: 'upload-firmware' };
    }
    return { type: 'failed', message: String(err) };
  }
}
