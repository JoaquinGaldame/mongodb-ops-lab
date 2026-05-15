#!/usr/bin/env bash
set -euo pipefail

source "$(dirname "$0")/lib/common.sh"

load_env
ensure_backup_dir
require_env "ATLAS_URI"

TIMESTAMP="$(date +%Y%m%d-%H%M%S)"
OUTPUT_FILE="${BACKUP_DIR}/atlas-${MONGO_DATABASE}-${TIMESTAMP}.archive.gz"

echo "[backup-atlas] Creating ${OUTPUT_FILE}"
mongodump \
  --uri "${ATLAS_URI}" \
  --archive="${OUTPUT_FILE}" \
  --gzip

echo "[backup-atlas] Done"
