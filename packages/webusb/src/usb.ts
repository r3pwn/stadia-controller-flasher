import { DEVICE_IDS } from './device-ids';

/**
 * Prompt the user to pick a Stadia Controller over WebUSB (reference `vm`).
 * Returns the selected device, or `null` if none was chosen or the request
 * failed.
 */
export async function requestUsbDevice(): Promise<USBDevice | null> {
  const start = Date.now();
  try {
    const selected = await navigator.usb.requestDevice({ filters: DEVICE_IDS });
    // WebUSB resolves with an array at runtime, even though the type package
    // declares a single device. Normalise to an array in both cases.
    const devices: USBDevice[] = Array.isArray(selected) ? selected : [selected];
    console.log(`requestDevice returned after ${Date.now() - start}ms`);
    return devices[0] ?? null;
  } catch (err) {
    console.log(`requestDevice returned after ${Date.now() - start}ms`);
    console.log(err);
    return null;
  }
}

/**
 * Whether a device is the USB "OEM" (verification) variant (reference `yj`).
 */
export function isStadiaUsbDevice(device: USBDevice): boolean {
  return device.productId === 37888 && device.vendorId === 6353;
}

/**
 * Re-acquire an already-authorized OEM device by serial number (reference
 * `zj`). Used to confirm a flash once the controller reboots.
 */
export async function findStadiaUsbDevice(
  serialNumber: string,
): Promise<USBDevice | null> {
  const devices = await navigator.usb.getDevices();
  return (
    devices
      .filter(isStadiaUsbDevice)
      .find((d) => d.serialNumber === serialNumber) ?? null
  );
}

/**
 * Claim the vendor (class 255) interface of a USB device, returning its
 * interface number (reference `Aj`).
 */
async function claimStadiaInterface(device: USBDevice): Promise<number> {
  const configuration = device.configuration;
  if (!configuration) throw new Error('Device has no active configuration.');
  const iface = configuration.interfaces.find(
    (i) => i.alternate.interfaceClass === 255,
  );
  if (!iface) throw new Error('No vendor (class 255) interface found.');
  await device.claimInterface(iface.interfaceNumber);
  return iface.interfaceNumber;
}

/**
 * Perform a class vendor "control transfer in" on the claimed interface
 * (reference `Bj`).
 */
async function controlTransferIn(
  device: USBDevice,
  request: number,
): Promise<DataView> {
  const index = await claimStadiaInterface(device);
  const result = await device.controlTransferIn(
    { index, recipient: 'interface', request, requestType: 'class', value: 0 },
    64,
  );
  if (result.status !== 'ok' || !result.data) {
    throw new Error('Control transfer in failed.');
  }
  return result.data;
}

/**
 * Perform the "reset" control transfer out (request 131) on the claimed
 * interface (reference `Cj`).
 */
async function controlTransferOut(device: USBDevice): Promise<void> {
  const index = await claimStadiaInterface(device);
  const result = await device.controlTransferOut({
    index,
    recipient: 'interface',
    request: 131,
    requestType: 'class',
    value: 0,
  });
  if (result.status !== 'ok') throw new Error('Control transfer out failed.');
}

/**
 * Read the running firmware build number from an OEM device (reference `Dj`):
 * read a little-endian uint32 via request 129.
 */
export async function readFirmwareBuild(device: USBDevice): Promise<number> {
  const data = await controlTransferIn(device, 129);
  return data.getUint32(0, true);
}

/**
 * Read the battery level (percent) from an OEM device (reference `Ej`):
 * reset, then read a little-endian uint16 via request 132.
 */
export async function readBatteryLevel(device: USBDevice): Promise<number> {
  await controlTransferOut(device);
  await new Promise((resolve) => setTimeout(resolve, 500));
  const data = await controlTransferIn(device, 132);
  return data.getUint16(0, true);
}
