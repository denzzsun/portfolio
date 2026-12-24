#!/usr/bin/env bash
set -euo pipefail

info() { printf '\n==> %s\n' "$*"; }

load_brew() {
  for candidate in /opt/homebrew/bin/brew /usr/local/bin/brew; do
    if [ -x "$candidate" ]; then
      eval "$("$candidate" shellenv)"
      return 0
    fi
  done
  return 1
}

if command -v brew >/dev/null 2>&1; then
  eval "$(brew shellenv)"
else
  load_brew || true
fi

if ! command -v brew >/dev/null 2>&1; then
  info "Installing Homebrew (you may be asked for your password)"
  /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
  load_brew || true
fi

if ! command -v brew >/dev/null 2>&1; then
  echo "Homebrew installation failed. See https://brew.sh" >&2
  exit 1
fi

if ! git --version >/dev/null 2>&1; then
  info "Installing git"
  brew install git
fi

export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
if [ ! -s "$NVM_DIR/nvm.sh" ]; then
  info "Installing nvm"
  curl -fsSL https://raw.githubusercontent.com/nvm-sh/nvm/master/install.sh | bash
fi

. "$NVM_DIR/nvm.sh"

info "Installing Node.js 22"
nvm install 22
nvm alias default 22
nvm use 22

info "Installing project dependencies"
npm ci

printf '\nSetup complete. Run "make dev" (or open a new terminal first) and visit http://localhost:5173\n'
