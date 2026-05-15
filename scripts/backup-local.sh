#!/usr/bin/env bash
set -euo pipefail

source "$(dirname "$0")/lib/common.sh"

load_env
ensure_backup_dir

TIMESTAMP="$(date +%Y%m%d-%H%M%S)"
OUTPUT_FILE="${BACKUP_DIR}/local-${MONGO_DATABASE}-${TIMESTAMP}.archive.gz"

echo "[backup-local] Creating ${OUTPUT_FILE}"
docker compose exec -T mongodb mongodump \
  --username "${MONGO_BACKUP_USER}" \
  --password "${MONGO_BACKUP_PASSWORD}" \
  --authenticationDatabase admin \
  --db "${MONGO_DATABASE}" \
  --archive \
  --gzip > "${OUTPUT_FILE}"

echo "[backup-local] Done"
