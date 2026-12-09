# Vector Blocks

[![Build](https://github.com/Tayne78/ustp-cicd-ws2026/actions/workflows/build.yml/badge.svg?event=push)](https://github.com/Tayne78/ustp-cicd-ws2026/actions/workflows/build.yml)
[![Publish](https://github.com/Tayne78/ustp-cicd-ws2026/actions/workflows/publish.yml/badge.svg)](https://github.com/Tayne78/ustp-cicd-ws2026/actions/workflows/publish.yml)
[![Release](https://github.com/Tayne78/ustp-cicd-ws2026/actions/workflows/release.yml/badge.svg)](https://github.com/Tayne78/ustp-cicd-ws2026/actions/workflows/release.yml)
[![Spellcheck](https://github.com/Tayne78/ustp-cicd-ws2026/actions/workflows/spellcheck.yml/badge.svg)](https://github.com/Tayne78/ustp-cicd-ws2026/actions/workflows/spellcheck.yml)

A polished, browser-playable Tetris game built with TypeScript. Stack pieces, clear lines, and see how long you can keep the board alive.

Play it online: [GitHub Pages](https://tayne78.github.io/ustp-cicd-ws2026/)

## Run locally

```sh
npm install
npm run dev
```

Vite prints a local URL where you can play. To create and preview a production build:

```sh
npm run build
npm run preview
```

To run the unit tests:

```sh
npm test
```

## How to play

| Action | Keys |
| --- | --- |
| Move | ← / → (or A / D) |
| Soft drop | ↓ (or S) |
| Rotate | ↑ / X (or W) |
| Hard drop | Space |
| Hold piece | C (or Shift) |
| Pause / resume | P (or Escape) |
| Restart after game over | Enter |

On small screens, use the touch controls below the board. The game includes a seven-piece randomizer, a ghost piece, a hold slot, a five-piece preview, level progression, and a locally saved high score.
