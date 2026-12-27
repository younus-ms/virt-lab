#!/usr/bin/env bash
# تشغيل المعمل محليًا — Run the lab locally.
# Usage: ./run.sh        then open http://localhost:8000/dist/virt-lab.html
set -euo pipefail
cd "$(dirname "$0")"
PORT="${PORT:-8000}"
FILE="dist/virt-lab.html"
if [ ! -f "$FILE" ]; then
  echo "الملف غير موجود — شغّل البناء أولًا (node build.mjs). / File missing: run the build first (node build.mjs)." >&2
  exit 1
fi
URL="http://localhost:$PORT/$FILE"
echo "→ $URL"
echo "   Ctrl+C للإيقاف / to stop"
if [ -n "${DISPLAY:-}" ] && command -v xdg-open >/dev/null 2>&1; then
  ( xdg-open "$URL" >/dev/null 2>&1 || true ) &
fi
exec python3 -m http.server "$PORT"
