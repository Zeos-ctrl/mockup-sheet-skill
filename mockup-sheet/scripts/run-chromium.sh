#!/bin/sh
# Open a page in headless Chromium with the DevTools port, run a command against it, then clean up.
# usage: run-chromium.sh PAGE COMMAND [ARGS...]
#   PAGE: a file path or URL.   e.g. run-chromium.sh design/screens.html node scripts/shot.mjs '[...]'
set -e
page=$1; shift
case $page in http*|file:*) url=$page ;; *) url="file://$(realpath "$page")" ;; esac
# BROWSER overrides the lookup (e.g. Playwright's chrome-headless-shell, or Chrome inside its .app on macOS)
mac="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"; [ -x "$mac" ] || mac=
browser=${BROWSER:-$(command -v chromium || command -v chromium-browser || command -v google-chrome || command -v google-chrome-stable || echo "$mac")}; [ -n "$browser" ] \
  || { echo "no Chromium or Chrome found" >&2; exit 1; }
port=${CDP_PORT:-9333}; prof=$(mktemp -d)
"$browser" --headless=new --disable-gpu --hide-scrollbars --remote-debugging-port="$port" --window-size=1300,1000 \
  --user-data-dir="$prof" "$url" >/dev/null 2>&1 &
pid=$!
trap 'kill $pid 2>/dev/null; wait $pid 2>/dev/null; rm -rf "$prof" 2>/dev/null; true' EXIT
i=0; until curl -s "http://127.0.0.1:$port/json" >/dev/null 2>&1; do i=$((i+1)); [ $i -gt 50 ] && { echo "browser didn't start" >&2; exit 1; }; sleep 0.1; done
set +e; CDP_PORT=$port "$@"; status=$?
exit $status   # the command's own result, not the browser kill's
