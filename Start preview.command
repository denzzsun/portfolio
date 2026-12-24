#!/bin/bash
# Double-click on a Mac to start the site and open it at http://localhost:9991
cd "$(dirname "$0")" || exit 1
set -o pipefail
if ! command -v docker >/dev/null 2>&1; then
  echo "Docker Desktop isn't installed yet. Get it from https://www.docker.com/products/docker-desktop/ then double-click this again."
  open "https://www.docker.com/products/docker-desktop/"; read -r -p "Press Return to close."; exit 1
fi
if ! docker info >/dev/null 2>&1; then
  echo "Opening Docker Desktop..."; open -a Docker
  for _ in $(seq 60); do docker info >/dev/null 2>&1 && break; sleep 2; done
fi
echo "Starting your site. The first time takes several minutes while your photos and videos download."
if docker compose --progress plain up --build -d --wait 2>&1 | tee preview.log; then
  open "http://localhost:${PORT:-9991}"; echo "Your site is open at http://localhost:${PORT:-9991}. To stop it, use Docker Desktop."
else
  echo "The site didn't start. Tell Claude; the details are saved in preview.log."
fi
read -r -p "Press Return to close."
