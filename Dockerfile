# 1. Build
FROM node:22-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build && chmod -R a+rX dist

# 2. Serve
FROM nginx:1.29-alpine
COPY --chmod=644 nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 9991
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1:9991/ >/dev/null || exit 1
