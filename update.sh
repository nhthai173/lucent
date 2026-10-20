#!/usr/bin/env bash
# macOS: cập nhật Zalo mà không mất theme. Zalo tự tải bản mới nhưng không tự cài được (app đã bị ký lại nên ShipIt từ chối), nên:
# lấy gói zip đã tải (hoặc ./update.sh <file.zip>), kiểm chữ ký VNG, thay /Applications/Zalo.app rồi chạy lại install.sh. ZG_FORCE=1: cài lại dù không mới hơn.
set -e
d=$(cd "$(dirname "$0")" && pwd); APP=${ZALO_APP:-/Applications/Zalo.app}
zip=${1:-$(ls -t "$HOME/Library/Application Support/ZaloData/media/update/"*.zip 2>/dev/null | head -1)}
[ -f "$zip" ] || { echo "Không thấy gói cập nhật. Đợi Zalo tự tải bản mới, hoặc ./update.sh <file.zip>." >&2; exit 1; }
t=$(mktemp -d); trap 'rm -rf "$t"; pgrep -x Zalo >/dev/null || open "$APP"' EXIT # Zalo có thể đã tự thoát (upd.js) mà script dừng sớm → mở lại
echo "Giải nén $(basename "$zip")..."; ditto -x -k "$zip" "$t"
new=$(ls -d "$t"/*.app | head -1); [ -d "$new" ] || { echo "Gói không chứa .app." >&2; exit 1; }
codesign --verify --deep --strict "$new" 2>&1 && codesign -dvv "$new" 2>&1 | grep -q "TeamIdentifier=CVB6BX97VM" || { echo "Chữ ký VNG không hợp lệ, dừng." >&2; exit 1; }
v() { defaults read "$1/Contents/Info.plist" CFBundleShortVersionString; }
cur=$(v "$APP"); nv=$(v "$new")
if [ "$cur" = "$nv" ] || [ "$(printf '%s\n%s\n' "$cur" "$nv" | sort -V | tail -1)" = "$cur" ]; then
  [ -n "$ZG_FORCE" ] || { echo "Zalo $cur đã là bản mới nhất (gói: $nv)."; exit 0; }
fi
echo "Zalo $cur → $nv"
# Zalo bỏ qua SIGTERM khi đang hiện cửa sổ (before-quit của nó) → chờ 10 s rồi SIGKILL
pkill -x Zalo || true
for _ in 1 2 3 4 5 6 7 8 9 10; do pgrep -x Zalo >/dev/null || break; sleep 1; done
pkill -9 -x Zalo || true; sleep 1; pgrep -x Zalo >/dev/null && { echo "Không thoát được Zalo (pid $(pgrep -x Zalo | head -1))." >&2; exit 1; }
mv "$APP" "$HOME/.Trash/Zalo-$cur-$(date +%s).app" # ponytail: không xoá, bản cũ nằm trong Thùng rác tới khi bạn dọn
ditto "$new" "$APP"
exec "$d/install.sh"
