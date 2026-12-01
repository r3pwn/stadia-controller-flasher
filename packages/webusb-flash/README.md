# @stadia/webusb-flash

The WebUSB / WebHID device layer for the Stadia Controller flasher, ported
from the reference implementation at
[`reference/stadia.google.com/custom/app.js`](../../reference/stadia.google.com/custom/app.js).

This package is a pure, UI-free library: it talks to the controller over
WebUSB (verification) and WebHID (flashing) and returns discriminated
outcome objects. The UI package (`@stadia/webflasher`) is responsible for rendering
those outcomes as screens.

## What it does

- `verifyController(mode)` — the WebUSB verification pass: request an OEM
  device, derive the hardware tier from the serial number, read the running
  build number and battery level, and classify the result.
- `flashController(options)` — the flash step: request a HID device and
  dispatch to the SDP/flashloader path (8137/309) or the full firmware
  upload path (5538/115), confirming the flash by re-reading the build
  number once the controller reboots. The flashloader and firmware images
  are supplied by the caller (`options.flashloader` / `options.firmware`,
  as URL paths or raw bytes, with an optional `options.firmwareBase`).
- `ControllerHidConnection` — the low-level WebHID report protocol (command /
  data / SDP reports, memory read/write/erase, MCU and flash detection).
- Firmware image inspection (`inspectFirmwareImage`) and image fetching
  (`getFirmwareURL`, with a shared fetch cache) plus the build-number
  reference data (`BUILD_NUMBERS`).

## Browser support

WebUSB and WebHID are only available in Chromium-based browsers (Chrome,
Edge) over HTTPS or `localhost`. All entry points are async and resolve to
outcome objects rather than throwing for the expected control-flow branches.

## Consuming from the UI

The `@stadia/webflasher` package depends on this package via `workspace:*`. Because it
ships raw TypeScript (`"main": "src/index.ts"`), Vite transpiles it on the
fly and `tsc` type-checks it through the `types` field — there is no
separate build artifact.
