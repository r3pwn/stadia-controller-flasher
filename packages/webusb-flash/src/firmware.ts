import type { FirmwareBuild } from './types';

/**
 * The latest build number for each firmware family (reference `BUILD_NUMBERS`).
 * Used by verification (up-to-date / update-available checks) and by the flash
 * confirmation.
 */
export const BUILD_NUMBERS: Record<FirmwareBuild, number> = {
  bruce: 337784,
  gotham: 282115,
};

/**
 * Cache of in-flight / completed image fetches (reference `hd`).
 */
const firmwareCache = new Map<string, Promise<ArrayBuffer>>();

/**
 * Fetch a firmware / flashloader image by file name, resolving to its bytes
 * (reference `getFirmwareURL`). Results are cached so repeated requests for
 * the same image share a single fetch.
 */
export function getFirmwareURL(name: string, base?: string): Promise<ArrayBuffer> {
  const url = (base ?? '') + name;
  const cached = firmwareCache.get(url);
  if (cached) return cached;
  const promise = fetch(url).then((response) => {
    if (!response.ok) {
      throw new Error(`Failed to fetch ${name}: ${response.status}`);
    }
    return response.arrayBuffer();
  });
  firmwareCache.set(url, promise);
  return promise;
}
