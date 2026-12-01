/**
 * The four-byte magic prefix marking a bootable firmware image (reference
 * `Pi` / `Oi`).
 */
export const BOOTABLE_MAGIC = [209, 0, 32, 65];

/**
 * The build-info header magic (reference: 1953699234).
 */
const BUILD_INFO_HEADER = 1953699234;

/**
 * The build-info footer magic (reference: 1200016776).
 */
const BUILD_INFO_FOOTER = 1200016776;

/**
 * The fixed size of the build-info block (reference: 256).
 */
const BUILD_INFO_SIZE = 256;

/**
 * The MCU types the controller can report (reference `Ui`), keyed by the raw
 * register value.
 */
export const MCU_TYPES = new Map<number, string>([
  [7077888, '106XA0'],
  [7077889, '106XA1'],
]);

/**
 * The flash types the controller can report (reference `Vi`), keyed by the raw
 * vendor-id value.
 */
export const FLASH_TYPES = new Map<number, string>([
  [6088, 'Giga-16m'],
  [6127, 'Winbond-16m'],
]);

/**
 * A flashable partition on the controller (reference `getPartitionType`).
 */
export interface FirmwarePartition {
  name: string;
  offset: number;
  size: number;
  id: number;
}

/**
 * Map a reset-handler address to the partition it points into (reference
 * `getPartitionType` / `Pi`).
 */
export function getPartitionType(resetHandler: number): FirmwarePartition {
  if (1610874880 <= resetHandler && resetHandler <= 1619001344) {
    return { name: 'Application A', offset: 1610874880, size: 8126464, id: 1 };
  }
  if (1619263488 <= resetHandler && resetHandler <= 1627389952) {
    return { name: 'Application B', offset: 1619263488, size: 8126464, id: 2 };
  }
  if (1619001344 <= resetHandler && resetHandler <= 1619009536) {
    return { name: 'Bootloader A', offset: 1619001344, size: 131072, id: 3 };
  }
  if (1619132416 <= resetHandler && resetHandler <= 1619140608) {
    return { name: 'Bootloader B', offset: 1619132416, size: 131072, id: 4 };
  }
  throw new Error('Cannot determine partition for reset handler ' + resetHandler.toString(16));
}

/**
 * The result of inspecting a firmware image (reference `Ri`).
 */
export interface FirmwareImageInfo {
  /** Whether the image carries the bootable magic (reference `mb`). */
  bootable: boolean;
  /** Start offset of the IVT within the image (reference `pb`, always 0). */
  ivtStart: number;
  /** Size of the IVT within the image (reference `qb`, 4096). */
  ivtSize: number;
  /** The build number read from the build-info block (reference `Cb`). */
  buildNumber: number;
  /** The value at build-info offset 16 (reference `Fb`). */
  buildInfoOffset: number;
  /** The partition the reset handler points into. */
  partition: FirmwarePartition;
  /** The reset-handler address (reference `Hb`). */
  resetHandler: number;
}

/**
 * Validate and parse a firmware image, extracting the build info, the
 * reset-handler address and the target partition (reference `Ri`).
 */
export function inspectFirmwareImage(buffer: ArrayBuffer): FirmwareImageInfo {
  let magic: Uint8Array;
  try {
    magic = new Uint8Array(buffer, 0, 4);
  } catch (err) {
    console.error(err);
    throw new Error('Failed to read 4 bytes to determine bootable/nonbootable state');
  }
  const bootable = magic.every((k, l) => k === BOOTABLE_MAGIC[l]);

  let buildInfoStart = 1024;
  if (bootable) buildInfoStart += 4096;

  let buildInfo: DataView;
  try {
    buildInfo = new DataView(buffer, buildInfoStart, BUILD_INFO_SIZE);
  } catch (err) {
    console.error(err);
    throw new Error('Failed to read build info');
  }

  const header = buildInfo.getUint32(0, true);
  const size = buildInfo.getUint32(8, true);
  const buildInfoOffset = buildInfo.getUint32(16, true);
  const buildNumber = buildInfo.getUint32(20, true);
  const footer = buildInfo.getUint32(252, true);

  if (BUILD_INFO_HEADER !== header) {
    throw new Error(
      'Invalid build info. Expected header of 0x' +
        BUILD_INFO_HEADER.toString(16) +
        ', got 0x' +
        header.toString(16) +
        ' instead',
    );
  }
  if (BUILD_INFO_FOOTER !== footer) {
    throw new Error(
      'Invalid build info. Expected footer of 0x' +
        BUILD_INFO_FOOTER.toString(16) +
        ', got 0x' +
        footer.toString(16) +
        ' instead',
    );
  }
  if (BUILD_INFO_SIZE !== size) {
    throw new Error('Unexpected build info size: {buildInfo.size}');
  }

  let resetHandlerOffset = 4;
  if (bootable) resetHandlerOffset += 4096;

  let resetHandler: number;
  try {
    resetHandler = new DataView(buffer).getUint32(resetHandlerOffset, true);
  } catch (err) {
    console.error(err);
    throw new Error('Failed to read reset handler address at 0x' + resetHandlerOffset.toString(16));
  }

  const partition = getPartitionType(resetHandler);

  return {
    bootable,
    ivtStart: 0,
    ivtSize: 4096,
    buildNumber,
    buildInfoOffset,
    partition,
    resetHandler,
  };
}
