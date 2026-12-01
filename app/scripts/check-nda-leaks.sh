#!/usr/bin/env sh
# Fail if committed app source contains likely NDA leaks or store URLs.
set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

EXCLUDE='--glob !projects.nda.local.example.ts --glob !projects.nda.local.ts'

if rg -n '_nda|Business Standard|Scoreboard FR|Share-ify|TekDrv|TEKPL8|SmartDry|play\.google\.com|apps\.apple\.com' src $EXCLUDE; then
  echo 'NDA leak check FAILED'
  exit 1
fi

echo 'NDA leak check passed'