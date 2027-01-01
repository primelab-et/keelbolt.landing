# keelbolt.landing

This is the website for Keelbolt, an open-source error tracker you run on your own server.

It's early. So far the page has its opening, its two themes and the ground rules underneath. The water scene, the dashboard preview and the rest are on the way, and Keelbolt itself isn't ready to install yet.

![The page in the light theme](docs/light.png)

![The page in the dark theme](docs/dark.png)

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
