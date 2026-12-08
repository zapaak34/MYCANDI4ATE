#!/bin/sh
set -e
cd /site
if [ ! -d node_modules/astro ]; then
  npm ci --no-audit --no-fund
fi
if [ ! -f dist/index.html ]; then
  npm run build
fi
exec node /srv/builder/server.mjs
