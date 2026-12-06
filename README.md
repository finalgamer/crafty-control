# Crafty Control

Control your Storz & Bickel **Crafty** vaporizer from a web page over Bluetooth. No app to install and no account. The page talks straight to the device from your browser.

It is an alternative to Storz & Bickel's own web app at [app.storz-bickel.com](https://app.storz-bickel.com/).

This is a fork of [J-Cat/crafty-control](https://github.com/J-Cat/crafty-control) with a new design, light and dark mode, and a mobile-first layout. It is a web app only: the Ionic mobile-app framework of the original is gone.

## Screenshots

| | Connect | Heat | Settings |
|---|---|---|---|
| **Dark** | <img src="docs/screenshots/connect-dark.png" width="240" alt="Connect screen, dark"> | <img src="docs/screenshots/heat-dark.png" width="240" alt="Heat screen with temperature dial, dark"> | <img src="docs/screenshots/settings-dark.png" width="240" alt="Settings screen, dark"> |
| **Light** | <img src="docs/screenshots/connect-light.png" width="240" alt="Connect screen, light"> | <img src="docs/screenshots/heat-light.png" width="240" alt="Heat screen with temperature dial, light"> | <img src="docs/screenshots/settings-light.png" width="240" alt="Settings screen, light"> |

## What it does

- **Heat:** a live dial shows the current temperature against your target. Raise or lower the target and boost with the buttons, or tap the target to type a value. The target stays between 40 and 210 °C (104–410 °F).
- **Status:** heating, ready, boost or charging, plus battery level in the header.
- **Settings:** °C or °F, step sizes, vibration, charge light and LED brightness. Device settings are written to the Crafty itself.
- **Device:** model, serial, firmware, hours of use. Tick "Read battery details" when connecting to also see capacity and charge cycles.
- **Appearance:** Auto (follows your phone or computer), Light or Dark.

Everything runs in the browser. Nothing is sent to a server. Your theme, units and step sizes are remembered in the browser only.

## Browsers

Web Bluetooth is needed, and the page must be served over HTTPS (or `localhost`).

| Works | Doesn't work |
|---|---|
| Chrome or Edge on Windows, macOS, Linux | Firefox |
| Chrome on Android | Safari, and any other browser on iPhone/iPad |
| [Bluefy](https://apps.apple.com/app/id1492822055) on iPhone/iPad | |

## Use it

1. Turn on the Crafty and keep it close.
2. Open the page and press **Connect**.
3. Pick **STORZ&BICKEL** in the browser's device list.

## Develop

The build tools are old (Create React App 3), so use **Node 16**.

```sh
npm ci
npm start          # dev server on http://localhost:3000
npm test           # run the tests
npm run build      # static files in build/
```

Optional local settings go in `.env` (git-ignored); see [.env.example](.env.example). The app builds without one.

Or build the container, which uses Node 16 for you and serves the result with nginx on port 8080:

```sh
docker build -t crafty-control .
docker run --rm -p 8080:8080 crafty-control
```

## Deploy

Every push to `master` runs [.github/workflows/image.yml](.github/workflows/image.yml):

1. builds the image and pushes it to `ghcr.io/finalgamer/crafty-control`;
2. writes the new image digest into the GitOps repo, which rolls it out.

Pushes that only change docs or Markdown files skip both steps.

## Built with

- React 16 and TypeScript, plain CSS (no UI framework, no native app wrapper)
- Web Bluetooth
- React context and a reducer for state

## Project layout

```
src/
  crafty/   Bluetooth: connect, read and write the Crafty
  model/    the Crafty's Bluetooth service and characteristic IDs
  state/    app state (React context + reducer)
  pages/    Connect, Heat (Home), Settings, Device screens
  ui/       header, icons, theme (light/dark), helpers
  App.tsx   app shell and bottom navigation
  App.css   design tokens and styles
public/     index.html, web app manifest, icons
Dockerfile, nginx.conf   container build and static server
```

## Credits

- Original app by **J-Cat**: [J-Cat/crafty-control](https://github.com/J-Cat/crafty-control).
- Thanks to ligi's [Vaporizer Control](https://github.com/ligi/VaporizerControl) Android app, which helped find many of the Crafty's Bluetooth service and characteristic IDs.
- Not affiliated with Storz & Bickel.

## License

[Creative Commons Attribution-NonCommercial 4.0 International](http://creativecommons.org/licenses/by-nc/4.0/), as the original. This fork changes the design and layout, adds light and dark mode, removes Ionic and unused packages, and adds a container build and deployment.
