# Denessa Sun, portfolio

## See it on your computer
1. Install and open [Docker Desktop](https://www.docker.com/products/docker-desktop/).
2. In this folder, run `make restart` (kills anything on port 9991, rebuilds, and starts it).
3. Open http://localhost:9991

The videos are in `public/media`: `name-loop.mp4` is the short silent loop that plays on the page, `name.mp4` is the full video that opens with sound, and `v-name.webp` is its cover.

## Change things
- Videos, brands, services and contact details: `src/lib/content.ts`
- Page layout: `src/App.tsx` and `src/components/sections/`. Colours, fonts and motion: `src/index.css`
- Work on it live: `./setup.sh` once (installs Homebrew, git, nvm and Node 22 if missing), then `make dev`, then http://localhost:5173

## Built with
React 19 with React Compiler, Tailwind CSS 4, Vite, shadcn/ui (button) and Motion. Highlighter, NumberTicker and TypingAnimation are adapted from [Magic UI](https://magicui.design) (MIT, see `licenses/`). Splay Cards, Ink Timeline, Liquid Silk and Ring Gallery are adapted from [Mellow UI](https://www.mellowui.com). Cloud noise comes from [glsl-studies](https://github.com/gokayfem/glsl-studies) (MIT, see `licenses/`). The wave in `public/og.png` is from [Noto Emoji](https://github.com/googlefonts/noto-emoji) (Apache 2.0).
