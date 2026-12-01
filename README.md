# Stadia Controller Flasher

This is an attempt at a React-based recreation of the original [Stadia Flash Tool](https://stadia.google.com/controller/). It reimplements the web-based flasher used to update the Stadia controller's firmware, including reverting it to the original Gotham firmware (Wi-Fi enabled).

## Disclaimer

This utility can brick your device, keep in mind everything is work in progress and experimental, please use the original flashing utility on the official site: https://stadia.google.com/controller

## Quick start

The utility is automatically built and hosted on github pages at this address https://luigimannoni.github.io/stadia-controller-flasher/

## Run it locally

This is a [pnpm](https://pnpm.io) workspace. The UI lives in `apps/webflasher` and the WebUSB/WebHID device layer in `packages/webusb-flash`.

Install all dependencies by typing in `pnpm install`.

Serve the utility by running `pnpm dev` then open the site on https://localhost:3000

The app has been changed to allow the controller to be flashed with Bruce firmware and revert with the latest Gotham build (which has been never released).

Largely work in progress.

## Firmware select

By adding `?device_type=` on the url as query parameter a different firmware type can be flashed onto the device, the query parameter value can be one of:

- `pvt` for Production firmware
- `dvt` for Staging firmware
- `dev` for Dev firmware

## Binary Build

Pre-build standalone executables can be found on the [Releases tab](https://github.com/luigimannoni/stadia-controller-flasher/releases)

Follow these steps to build for Windows, Mac and Linux if you wish to build executables yourself:
- `npm run pkg`
- then run the binary with `./dist/stadia-controller-flasher-linux`

### Triggering a release

1. `npm version --git-tag-version <patch|minor|major|version_number>`
2. `git push origin <version_branch> --tags`

## Credits

Credits to all contributors, listed on the [Contributor tab](https://github.com/luigimannoni/stadia-controller-flasher/graphs/contributors), and to the [r/stadia](https://reddit.com/r/stadia) community, particularly to:

- /u/ig-88ms
- /u/debianite
- /u/madushan1000
- /u/parkerlreed
- Luigi Mannoni <hello@luigimannoni.com>

For the initial research, fetching all hidden Firmware files and general knowledge.
