/**
 * The firmware images available to flash, keyed by `<mode>_<tier>`. This is
 * the app's copy of the selection the generic `@stadia/webusb-flash` library
 * used to own: the library now receives the resolved image (or its URL).
 */
export const FIRMWARE_LIST: Record<string, string> = {
  bruce_dvt: 'bruce_dvt_a_stage_signed.bin',
  bruce_pvt: 'bruce_pvt_a_prod_signed.bin',
  gotham_pvt:
    'ota.316382.stable-channel.gotham-pvt-b.da986392604309ea67eab5fa84f747e955f2875c.bin',
};

/**
 * Base URL firmware / flashloader images are fetched from. Relative to the
 * app base so the built site works from a subpath (e.g. GitHub Pages).
 * The images live in `public/data/` and are fetched relative to the page.
 */
export const FIRMWARE_BASE = `${import.meta.env.BASE_URL}data/`;

/** The SDP/flashloader image the controller pulls the firmware with. */
export const FLASHLOADER = 'restricted_ivt_flashloader.bin';
