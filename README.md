# Stadia Controller Flasher

This is an attempt at a React-based recreation of the original [Stadia Flash Tool](https://stadia.google.com/controller/). It reimplements the web-based flasher used to update the Stadia controller's firmware, including reverting it to the original Gotham firmware (Wi-Fi enabled).

## Disclaimer

This utility can brick your device. Everything is work in progress and experimental — make sure you know what you are doing before flashing a controller.

## Quick start

A build of the utility is hosted on [GitHub Pages](https://luigimannoni.github.io/stadia-controller-flasher/).

## Run it locally

This is a [pnpm](https://pnpm.io) workspace: the app lives in `apps/webflasher`, the UI component library in `packages/react-ui`, and the WebUSB/WebHID device layer in `packages/webusb-flash`.

Install all dependencies with `pnpm install`.

Serve the utility by running `pnpm dev`, then open the site on http://localhost:3000

Run the component library's Storybook with `pnpm storybook`.

The app has been changed to allow the controller to be flashed with Bruce firmware and revert with the latest Gotham build (which was never released).

## Credits

Credits to all contributors, listed on the [Contributor tab](https://github.com/luigimannoni/stadia-controller-flasher/graphs/contributors), and to the [r/stadia](https://reddit.com/r/stadia) community, particularly to:

- /u/ig-88ms
- /u/debianite
- /u/madushan1000
- /u/parkerlreed
- Luigi Mannoni <hello@luigimannoni.com>

For the initial research, fetching all hidden Firmware files and general knowledge.
