#!/bin/sh
set -eu

cd "$(dirname "$0")/.."
dir=.agents/skills/gstack
version=v1.116.2.0
revision=0cd790c05f5d86b836857ddab3f9f20052fcf32e

command -v bun >/dev/null || { echo "Install Bun 1.4.2 or newer first." >&2; exit 1; }
if [ ! -e "$dir" ]; then
  git clone --depth 1 --branch "$version" https://github.com/garrytan/gstack.git "$dir"
fi
cd "$dir"
if [ "$(git rev-parse HEAD)" != "$revision" ]; then
  echo "Expected gstack $version. Leaving the existing checkout unchanged." >&2
  exit 1
fi
if [ -f ../gstack-office-hours/SKILL.md ] && [ -x browse/dist/browse ]; then
  echo "gstack $version is already installed for this project."
  exec ./setup --status
fi
export GSTACK_UPDATE_CHANNEL=stable
exec ./setup --host codex --no-browser
