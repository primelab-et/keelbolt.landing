# Contributing

For a typo or a small fix, go ahead and open a pull request. For anything bigger, open an issue first so we can agree on it before you spend your evening on it.

Before you push:

```
pnpm typecheck
pnpm lint
pnpm build
pnpm exec playwright install chromium
pnpm test
```

A few things we care about:

- One change per commit, starting with its group: `fix(site): keep the header on one line`. The groups are `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `ci` and `chore`.
- Colors come from `src/brand/tokens.css`. Red, amber and teal only ever mean an error status.
- No inline styles, trackers, or files from other sites. The security headers block them.
- Use made-up data in examples. Never a real key or a real customer.
