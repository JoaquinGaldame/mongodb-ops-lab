#!/usr/bin/env bash
set -euo pipefail

source "$(dirname "$0")/lib/common.sh"

load_env
require_arg "${1:-}" "Usage: ./scripts/restore-local.sh <backup-file>"

BACKUP_FILE="$1"
assert_file_exists "${BACKUP_FILE}"

echo "[restore-local] Restoring ${BACKUP_FILE} into ${MONGO_DATABASE}"
cat "${BACKUP_FILE}" | docker compose exec -T mongodb mongorestore \
  --username "${MONGO_BACKUP_USER}" \
  --password "${MONGO_BACKUP_PASSWORD}" \
  --authenticationDatabase admin \
  --nsInclude "${MONGO_DATABASE}.*" \
  --drop \
  --archive \
  --gzip

echo "[restore-local] Done"
