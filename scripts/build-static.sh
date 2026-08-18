#!/usr/bin/env bash
set -euo pipefail

project_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
api_route="${project_root}/app/api/youtube/latest/route.ts"
disabled_route="${api_route}.static-disabled"

restore_api_route() {
  if [[ -f "${disabled_route}" ]]; then
    mv "${disabled_route}" "${api_route}"
  fi
}

trap restore_api_route EXIT
mv "${api_route}" "${disabled_route}"

cd "${project_root}"
rm -rf out
STATIC_EXPORT=true NEXT_PUBLIC_STATIC_EXPORT=true npx next build

test -f out/de/index.html
test -f out/en/index.html
test -f out/data/latest-video.json

echo "Static website generated in: ${project_root}/out"
