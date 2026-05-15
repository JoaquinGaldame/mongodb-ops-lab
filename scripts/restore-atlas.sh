#!/usr/bin/env bash
set -euo pipefail

source "$(dirname "$0")/lib/common.sh"

load_env
require_env "ATLAS_URI"
require_arg "${1:-}" "Usage: ./scripts/restore-atlas.sh <backup-file>"

BACKUP_FILE="$1"
assert_file_exists "${BACKUP_FILE}"

echo "[restore-atlas] Restoring ${BACKUP_FILE} into Atlas"
mongorestore \
  --uri "${ATLAS_URI}" \
  --drop \
  --archive="${BACKUP_FILE}" \
  --gzip

echo "[restore-atlas] Done"
