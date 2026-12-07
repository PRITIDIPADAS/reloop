#!/usr/bin/env sh
set -eu
cd "$(dirname "$0")"
echo "Open http://127.0.0.1:4173 after the server starts."
python3 -m http.server 4173
