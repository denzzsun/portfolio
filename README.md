# Denessa Sun, portfolio

## See it on your computer
On a Mac, double-click `Start preview.command` (needs Docker Desktop). Or:

1. Install and open [Docker Desktop](https://www.docker.com/products/docker-desktop/).
2. In this folder, run `make restart` (kills anything on port 9991, rebuilds, and starts it).
3. Open http://localhost:9991

The first start downloads the original photos and videos from the current Canva site, so keep that site online until then. To keep the originals in this folder for good, run `npm install && npm run media` once (needs Node 22 and ffmpeg). If Canva is offline and you want to build anyway, use `docker compose build --build-arg MEDIA_OPTIONAL=1`.

## Change things
- Words, videos, brands and services: `src/lib/content.ts`
- Page layout: `src/App.tsx`. Colours and fonts: `src/index.css`
- Work on it live: `./setup.sh` once (installs Homebrew, git, nvm and Node 22 if missing), then `make dev`, then http://localhost:5173

## Built with
React 19 with React Compiler, Tailwind CSS 4, Vite, shadcn/ui (button, dialog), Magic UI (marquee), Remotion (Kage Media animation), and cloud noise from [glsl-studies](https://github.com/gokayfem/glsl-studies) (MIT, see `licenses/`). Remotion is free for individuals and small teams; larger companies need a [licence](https://remotion.dev/license).
