# Figures gallery

Small Vite + React app with two galleries:

1. **Hand-drawn figures** — static SVGs from `svg/`
2. **Lucide animated** — all hover-animated icons from [lucide-animated.com](https://lucide-animated.com/) (synced from [pqoqubbw/icons](https://github.com/pqoqubbw/icons))

## SVG source

Files live in `svg/`. The gallery loads every `*.svg` in that folder (currently the sign-in figures exported from Figma/design).

To regenerate from the Draw repo (one file per JSX group; may need manual cleanup):

```bash
pnpm extract
```

This reads `../draw/components/sign-in/components/figures.tsx`.

## Lucide animated icons

After clone, sync icon components from GitHub (428 icons):

```bash
pnpm sync:lucide
```

Re-download everything:

```bash
pnpm sync:lucide:force
```

## Development

Requires [pnpm](https://pnpm.io/) and [portless](https://www.npmjs.com/package/portless) (installed as a dev dependency; global install optional).

```bash
pnpm install
pnpm sync:lucide
pnpm dev
```

Use the header tabs **Hand-drawn figures** / **Lucide animated**, or `#/` and `#/lucide`.

Opens at **https://figures.localhost** (portless proxies to Vite).

`pnpm dev` runs `portless figures vite` so portless can inject `--port` / `--host` (required for Vite; `pnpm run vite` via a nested script is not detected).

Without portless:

```bash
pnpm dev:plain
```

If you see **502 Bad Gateway**, stop any stale dev server (`lsof -i :5173`) and run `pnpm dev` again.

## Build

```bash
pnpm build
pnpm preview
```
