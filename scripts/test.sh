#!/usr/bin/env bash

# Installs packed packages like consumer does, then checks sample project.

set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
workdir="$(mktemp -d)"
trap 'rm -rf "$workdir"' EXIT

cp -R "$root/test/." "$workdir"
for package in tsconfig prettier-config eslint-config; do
  (cd "$root/$package" && pnpm pack --out "$workdir/$package.tgz")
done

cd "$workdir"
pnpm install
pnpm exec tsc --noEmit
pnpm exec eslint --max-warnings 0 .
