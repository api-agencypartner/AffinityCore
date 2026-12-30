#!/usr/bin/env bash
# Builds the site and publishes it to the gh-pages branch.
set -euo pipefail
cd "$(dirname "$0")/.."
NEXT_PUBLIC_BASE_PATH="${NEXT_PUBLIC_BASE_PATH-/AffinityCore}" npx next build
touch out/.nojekyll
work=$(mktemp -d)
git worktree prune
git fetch -q origin gh-pages:refs/remotes/origin/gh-pages
git worktree add -q -B gh-pages "$work" origin/gh-pages
find "$work" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -r out/. "$work"/
git -C "$work" add -A
git -C "$work" commit -qm "Publish $(git rev-parse --short HEAD)" || echo "nothing new to publish"
git -C "$work" push -q origin gh-pages
git worktree remove --force "$work"
