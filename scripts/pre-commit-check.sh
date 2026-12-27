#!/bin/sh
# Stops a commit that would publish the design folder, a secret or a phone number.
set -e
[ "$(git branch --show-current)" != "main" ] || { echo "On main. Switch to development."; exit 1; }
if git diff --cached --name-only | grep -q '^kuldeep-portfolio/'; then echo "Design folder is staged."; exit 1; fi
if git diff --cached -- . ':!package-lock.json' ':!scripts/pre-commit-check.sh' |
  grep -nE '\+91|tel:|(^|[^0-9.])[6-9][0-9]{9}([^0-9]|$)|api[_-]?key|BEGIN [A-Z ]*KEY'; then
  echo "Looks like a phone number or a secret."; exit 1
fi
echo "Pre-commit check passed."
