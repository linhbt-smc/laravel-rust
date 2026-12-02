#!/bin/sh
set -e
cd /app

if [ ! -f Cargo.toml ]; then
  echo "[entrypoint] Không thấy project trong ./app. Tạo bằng:"
  echo "  docker compose run --rm app laravel new . --rust"
  exec sleep infinity
fi

# Dependency frontend (cài trong container -> binary Linux)
if [ ! -d node_modules ]; then
  echo "[entrypoint] npm ci..."
  npm ci
fi

[ -f .env ] || { cp .env.example .env; cargo run --quiet -- key:generate || true; }

if [ "$RUN_MIGRATIONS" = "true" ]; then
  echo "[entrypoint] Chạy migration..."
  cargo run --quiet -- migrate --force || echo "[entrypoint] migrate lỗi, kiểm tra DATABASE_URL trong app/.env"
fi

exec "$@"
