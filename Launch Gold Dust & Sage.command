#!/bin/bash
cd "$(dirname "$0")"
PORT=8765

# If already running on this port, just open the app
if lsof -iTCP:$PORT -sTCP:LISTEN -t >/dev/null 2>&1; then
  open "http://localhost:$PORT"
  exit 0
fi

echo "🌙 Starting Gold Dust & Sage on http://localhost:$PORT ..."
echo "Keep this window open while using the app (or install it to your Dock via Safari: File -> Add to Dock, or Chrome: Install App)."
python3 -m http.server $PORT --bind 127.0.0.1 >/dev/null 2>&1 &
SERVER_PID=$!
sleep 0.6
open "http://localhost:$PORT"
trap "kill $SERVER_PID 2>/dev/null" EXIT
wait $SERVER_PID
