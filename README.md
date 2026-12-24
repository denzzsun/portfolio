# Denessa Sun, portfolio

## See it on your computer
1. Install and open [Docker Desktop](https://www.docker.com/products/docker-desktop/).
2. In this folder, run `make restart` (kills anything on port 9991, rebuilds, and starts it).
3. Open http://localhost:9991

The videos live on the current Canva site: `make dev` streams them from there, and Docker saves its own copy when it builds. To keep them in this project for good, run `npm run media` once (needs ffmpeg), before the Canva site is ever taken down.

## Change things
- Words, videos, brands and services: `src/lib/content.ts`
- Page layout: `src/App.tsx`. Colours and fonts: `src/index.css`
- Work on it live: `./setup.sh` once (installs Homebrew, git, nvm and Node 22 if missing), then `make dev`, then http://localhost:5173

## Built with
React 19 with React Compiler, Tailwind CSS 4, Vite, shadcn/ui (button), Remotion (Kage Media animation), and cloud noise from [glsl-studies](https://github.com/gokayfem/glsl-studies) (MIT, see `licenses/`). Remotion is free for individuals and small teams; larger companies need a [licence](https://remotion.dev/license).
