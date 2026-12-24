# 1. Full-quality photos and videos (skipped for anything already in public/media)
FROM node:22-slim AS deps
RUN apt-get update && apt-get install -y --no-install-recommends ffmpeg ca-certificates && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
FROM deps AS media
ARG MEDIA_OPTIONAL=
COPY scripts/fetch-media.mjs scripts/
COPY src/lib/media.json src/lib/
COPY public public
RUN MEDIA_OPTIONAL=$MEDIA_OPTIONAL npm run media

# 2. Build
FROM deps AS build
COPY . .
COPY --from=media /app/public public
RUN npm run build && chmod -R a+rX dist

# 3. Serve
FROM nginx:1.29-alpine
COPY --chmod=644 nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 9991
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1:9991/ >/dev/null || exit 1
