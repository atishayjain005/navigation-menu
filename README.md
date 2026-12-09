# Navigation menu

A static navigation interaction demo, based on the `smooth-menu` tutorial branch of [safak/youtube](https://github.com/safak/youtube/tree/smooth-menu). This fork preserves the original black header and menu concept while improving keyboard access and reliability. It is not a social platform: the Home, Pages, Groups, People and Updates destinations contain explanatory demo text, with no accounts, live data or backend.

## Run locally

Requires Python 3. Serve the repository with `python3 -m http.server 4178 --bind 127.0.0.1`, then open http://127.0.0.1:4178. No build or runtime packages are required. The page loads no external fonts, icons, photos or APIs.

## Verify

Use Node.js 22 and Python 3:

```sh
npm ci
npx playwright install chromium
npm run check
npm test
npm audit
```

The eight Chromium tests cover keyboard disclosure, hidden controls, Escape and outside clicks, destination focus, search synchronization and empty results, 320/768/1280px viewports, blocked external assets, no-JavaScript navigation and reduced motion. CI installs Chromium on Ubuntu 24.04. There is no separate bundler, linter or TypeScript compilation step. Other browser engines and assistive technology have not been independently tested.

## Interactions

- Enter or Space toggles navigation; Tab moves through controls. Escape closes the panel and restores focus to the toggle. This is a non-modal navigation disclosure, so it does not trap focus.
- Both search boxes filter destination labels locally. Clear either field to restore all links. Search does not query any service or store input.
- A destination closes the panel and focuses its section. The skip link bypasses navigation.
- Without JavaScript, the menu stays visible and destination links still work; filtering is disabled.

## Release status

The review branch is not a public deployment. At inspection, this fork had no homepage, Pages configuration or deployment workflow. Keep hosting in the backlog until an existing free deployment path is identified. No services, subscriptions or trials are required for local use.

The inherited branch contains no license file. Preserve upstream attribution and establish reuse terms before representing or publishing this as an independently owned portfolio product. The inherited funding configuration remains unchanged.

See [the improvement register](docs/improvement-log.md) for scope, risk and release follow-ups.
