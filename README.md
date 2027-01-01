# keelbolt.landing

This is the website for Keelbolt, an open-source error tracker you run on your own server.

The page is nearly done. Keelbolt itself isn't ready to install yet, so the install steps and GitHub links on it don't work until the main repo is out.

![The top of the page in the light theme: the words Stay upright beside a boat's hull, seen from under the water](docs/light.png)

![The dashboard preview in the dark theme, with errors tripling after a release](docs/dark.png)

The errors, people and teams in the preview are made up. Click around in it.

## Run it

You need Node 22 and pnpm.

```
pnpm install
pnpm dev
```

Then open http://localhost:3000.

To see it the way visitors will, security headers included, run `pnpm build` and then `pnpm preview`.

## Want to change something?

[CONTRIBUTING.md](CONTRIBUTING.md) is short. Found a security problem? Please read [SECURITY.md](SECURITY.md) before you open an issue.

Built by [Primelab Technologies](https://primelab.et). The code is Apache 2.0, and the fonts keep their own licenses, next to the files in `src/brand/fonts`.
