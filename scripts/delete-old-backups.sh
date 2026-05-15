#!/usr/bin/env bash
set -euo pipefail

source "$(dirname "$0")/lib/common.sh"

load_env
ensure_backup_dir

RETENTION_DAYS="${RETENTION_DAYS:-7}"

echo "[delete-old-backups] Deleting files older than ${RETENTION_DAYS} days from ${BACKUP_DIR}"
find "${BACKUP_DIR}" -type f -name "*.archive.gz" -mtime +"${RETENTION_DAYS}" -print -delete
echo "[delete-old-backups] Done"
