import {
  requestUsbDevice,
  isStadiaUsbDevice,
  readFirmwareBuild,
  readBatteryLevel,
} from './usb';
import type {
  Mode,
  HwTier,
  FirmwareBuild,
  VerifiedData,
  NotOemAction,
} from './types';
import { BUILD_NUMBERS } from './firmware';

/**
 * The outcome of a verification pass (reference `selectControllerUsbDevice`).
 * Each non-error member that carries `VerifiedData` is a terminal state the
 * app renders as a screen; `no-device` / `error` are the failure paths.
 */
export type VerifyOutcome =
  | { type: 'no-device' }
  | { type: 'not-oem-mode'; action: NotOemAction }
  | { type: 'not-oem-mode-no-mode' }
  | { type: 'blocked-serial'; prefix: string }
  | ({ type: 'low-battery' } & VerifiedData)
  | ({ type: 'mode-mismatch' } & VerifiedData)
  | ({ type: 'up-to-date' } & VerifiedData)
  | ({ type: 'update-available' } & VerifiedData)
  | ({ type: 'gotham' } & VerifiedData)
  | { type: 'error'; message: string };

/**
 * Run the WebUSB verification pass (reference `selectControllerUsbDevice`):
 * request an OEM device, derive the hardware tier from the serial number,
 * read the running build and battery level, and classify the result.
 */
export async function verifyController(mode: Mode): Promise<VerifyOutcome> {
  const device = await requestUsbDevice();
  if (!device) return { type: 'no-device' };

  if (!isStadiaUsbDevice(device)) {
    console.log('Controller is not in OEM mode');
    if (mode) {
      let action: NotOemAction = 'enter-sdp-mode';
      if (device.vendorId === 8137 && device.productId === 309) {
        action = 'upload-flashloader';
      } else if (device.vendorId === 5538 && device.productId === 115) {
        action = 'upload-firmware';
      }
      return { type: 'not-oem-mode', action };
    }
    return { type: 'not-oem-mode-no-mode' };
  }

  const serialNumber = device.serialNumber;
  if (!serialNumber) {
    return { type: 'error', message: 'Controller has no serial number' };
  }
  console.log('Controller serial number: ' + serialNumber);

  const prefix = serialNumber.slice(0, 2);
  if (['91', '92', '93', '94'].includes(prefix)) {
    return { type: 'blocked-serial', prefix };
  }

  const tier: HwTier =
    ['95', '96', '97'].includes(prefix) ||
    (prefix === '98' && serialNumber.slice(0, 4) < '9809')
      ? 'dvt'
      : 'pvt';
  console.log('Controller is a ' + tier + ' device');

  let data: VerifiedData;
  try {
    await device.open();
    const firmwareVersion = await readFirmwareBuild(device);
    const currentBuild: FirmwareBuild = firmwareVersion >= 320480 ? 'gotham' : 'bruce';
    console.log('Current firmware is ' + currentBuild + ' build ' + firmwareVersion);
    const batteryLevel = await readBatteryLevel(device);
    console.log('Current battery level: ' + batteryLevel + '%');
    data = { serialNumber, tier, currentBuild, firmwareVersion, batteryLevel };
  } catch (err) {
    return { type: 'error', message: String(err) };
  } finally {
    await device.close();
  }

  if (mode && data.currentBuild !== mode) {
    if (data.batteryLevel < 10) return { type: 'low-battery', ...data };
    return { type: 'mode-mismatch', ...data };
  }
  if (data.currentBuild === 'bruce' && data.firmwareVersion >= BUILD_NUMBERS.bruce) {
    return { type: 'up-to-date', ...data };
  }
  if (data.currentBuild === 'bruce' && data.firmwareVersion < BUILD_NUMBERS.bruce) {
    return { type: 'update-available', ...data };
  }
  return { type: 'gotham', ...data };
}
