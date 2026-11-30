import type { FirmwareBuild, HwTier } from './types';

/**
 * The firmware images available to flash, keyed by `<mode>_<tier>` (reference
 * `FIRMWARE_LIST`). The dev and DVT "Gotham" images are unavailable, so only
 * the production Gotham build is listed.
 */
export const FIRMWARE_LIST: Record<string, string> = {
  bruce_dev: 'bruce_dvt_a_dev_signed.bin',
  bruce_dvt: 'bruce_dvt_a_stage_signed.bin',
  bruce_pvt: 'bruce_pvt_a_prod_signed.bin',
  // gotham_dev: "gotham_dvt_a_dev_signed.bin", Unavailable
  // gotham_dvt: "gotham_dvt_a_stage_signed.bin", Unavailable
  gotham_pvt:
    'ota.316382.stable-channel.gotham-pvt-b.da986392604309ea67eab5fa84f747e955f2875c.bin',
};

/**
 * The latest build number for each firmware family (reference `BUILD_NUMBERS`).
 */
export const BUILD_NUMBERS: Record<FirmwareBuild, number> = {
  bruce: 337784,
  gotham: 282115,
};

/**
 * The base directory firmware images are fetched from (reference: `"./data/"`).
 */
export const FIRMWARE_BASE = './data/';

/**
 * Cache of in-flight / completed firmware fetches (reference `hd`).
 */
const firmwareCache = new Map<string, Promise<ArrayBuffer>>();

/**
 * Fetch a firmware image by file name, resolving to its bytes (reference
 * `getFirmwareURL`). Results are cached so repeated requests for the same image
 * share a single fetch.
 */
export function getFirmwareURL(
  name: string,
  base: string = FIRMWARE_BASE,
): Promise<ArrayBuffer> {
  const url = base + name;
  const cached = firmwareCache.get(url);
  if (cached) return cached;
  const promise = fetch(url).then((response) => {
    if (!response.ok) {
      throw new Error(`Failed to fetch firmware ${name}: ${response.status}`);
    }
    return response.arrayBuffer();
  });
  firmwareCache.set(url, promise);
  return promise;
}

/**
 * Fetch the firmware image for a mode and (optional) hardware tier (reference
 * `lm`). When the tier is unknown (verification was skipped) it falls back to
 * `pvt` and warns, matching the reference behaviour.
 */
export function getFirmwareForMode(
  mode: FirmwareBuild,
  tier?: HwTier,
  base: string = FIRMWARE_BASE,
): Promise<ArrayBuffer> {
  if (!tier) {
    console.warn(
      'The verification step was skipped. This may result in the wrong firmware being flashed to DVT controllers.',
    );
  }
  const resolvedTier = tier ?? 'pvt';
  return getFirmwareURL(FIRMWARE_LIST[`${mode}_${resolvedTier}`], base);
}
