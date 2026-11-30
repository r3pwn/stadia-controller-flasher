/**
 * The USB device filters accepted by both the WebUSB (verification) and
 * WebHID (flash) paths. Reference `DEVICE_IDS`.
 *
 * - 5538/115  — HID flash device (full firmware upload)
 * - 6353/37888 — USB OEM (verification) device
 * - 6353/37995 — USB OEM (verification) device
 * - 8137/309  — HID flash device (SDP / flashloader upload)
 */
export const DEVICE_IDS: { vendorId: number; productId: number }[] = [
  { vendorId: 5538, productId: 115 },
  { vendorId: 6353, productId: 37888 },
  { vendorId: 6353, productId: 37995 },
  { vendorId: 8137, productId: 309 },
];
