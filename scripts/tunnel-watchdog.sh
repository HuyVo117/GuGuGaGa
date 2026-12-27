#!/usr/bin/env bash
# Watchdog cho Cloudflare Quick Tunnel của server demo.
# Mỗi lần chạy: kiểm tra <URL công khai>/health; nếu hỏng 2 lần liên tiếp (và backend local + Internet vẫn ổn)
# thì khởi động lại unit gugugaga-tunnel, lấy URL mới và ghi vào .demo-data/current-url.txt.
# Chạy định kỳ bằng systemd timer (xem README) — không tự lặp.
set -uo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DATA="$ROOT/.demo-data"
URL_FILE="$DATA/current-url.txt"
FAIL_FILE="$DATA/.tunnel-fail-count"
LOG="$DATA/logs/watchdog.log"
UNIT="gugugaga-tunnel"
mkdir -p "$DATA/logs"
log() { echo "$(date '+%F %T') $*" >> "$LOG"; }

url="$(cat "$URL_FILE" 2>/dev/null || true)"
if [[ -n "$url" ]] && curl -sf -m 15 "$url/health" >/dev/null; then
  echo 0 > "$FAIL_FILE"; exit 0
fi

# Chỉ xử lý khi backend local còn sống và máy có Internet (tránh restart vô ích khi mất mạng)
curl -sf -m 5 http://localhost:5000/health >/dev/null || { log "backend local không phản hồi, bỏ qua"; exit 0; }
curl -sf -m 10 https://www.cloudflare.com/cdn-cgi/trace >/dev/null || { log "không có Internet, bỏ qua"; exit 0; }

fails=$(( $(cat "$FAIL_FILE" 2>/dev/null || echo 0) + 1 ))
echo "$fails" > "$FAIL_FILE"
log "tunnel lỗi (lần $fails): ${url:-<chưa có URL>}"
(( fails < 2 )) && exit 0   # chờ thêm 1 chu kỳ để tránh lỗi thoáng qua

since="$(date '+%F %T')"
systemctl --user restart "$UNIT"
new=""
for _ in $(seq 1 60); do
  new="$(journalctl --user -u "$UNIT" --since "$since" --no-pager -o cat 2>/dev/null \
        | grep -oE 'https://[a-z0-9-]+\.trycloudflare\.com' | tail -1)"
  [[ -n "$new" ]] && break
  sleep 1
done
if [[ -z "$new" ]]; then log "restart xong nhưng chưa lấy được URL mới"; exit 1; fi

echo "$new" > "$URL_FILE"
echo 0 > "$FAIL_FILE"
log "đã tạo tunnel mới: $new"

# Tuỳ chọn: hook đẩy URL mới đi nơi khác (gist, chat...). Đặt file scripts/on-new-url.sh nếu cần.
[[ -x "$ROOT/scripts/on-new-url.sh" ]] && "$ROOT/scripts/on-new-url.sh" "$new" >> "$LOG" 2>&1
exit 0
