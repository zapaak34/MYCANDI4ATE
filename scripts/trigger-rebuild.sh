#!/bin/sh
# Déclenche un rebuild signé du site (repli manuel de D-T6).
# Usage : BUILD_WEBHOOK_SECRET=... ./scripts/trigger-rebuild.sh https://site.example
set -eu
BASE="${1:-http://localhost}"
SECRET="${BUILD_WEBHOOK_SECRET:?BUILD_WEBHOOK_SECRET requis}"
BODY="{}"
SIG="$(printf '%s' "$BODY" | openssl dgst -sha256 -hmac "$SECRET" | awk '{print $2}')"
curl -fsS -X POST "$BASE/api/rebuild" \
  -H "content-type: application/json" \
  -H "x-signature: sha256=$SIG" \
  -d "$BODY"
echo
