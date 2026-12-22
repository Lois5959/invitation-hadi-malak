#!/usr/bin/env sh
# Generates config.js (ignored by Git) from the RSVP_ENDPOINT variable:
# the URL of the Google Apps Script web app that receives the replies.
# Locally: reads .env.  In GitHub Actions: reads the repository secret.
set -eu
cd "$(dirname "$0")/.."
if [ -f .env ]; then set -a; . ./.env; set +a; fi
: "${RSVP_ENDPOINT:?RSVP_ENDPOINT is missing: copy .env.example to .env (local) or add the GitHub secret}"
if ! printf '%s' "$RSVP_ENDPOINT" | grep -Eq '^https://script\.google\.com/macros/s/[A-Za-z0-9_-]+/exec$'; then
  echo "RSVP_ENDPOINT must look like https://script.google.com/macros/s/XXXX/exec" >&2; exit 1
fi
printf 'window.INVITE_CONFIG = { rsvpEndpoint: "%s" };\n' "$RSVP_ENDPOINT" > config.js
echo "config.js generated"
