#!/usr/bin/env bash
set -euo pipefail

source "$(dirname "$0")/lib/common.sh"

load_env
require_env "SCP_TARGET_USER"
require_env "SCP_TARGET_HOST"
require_env "SCP_TARGET_PATH"
require_arg "${1:-}" "Usage: ./scripts/send-backup-scp.sh <backup-file>"

BACKUP_FILE="$1"
assert_file_exists "${BACKUP_FILE}"

echo "[send-backup-scp] Sending ${BACKUP_FILE} to ${SCP_TARGET_USER}@${SCP_TARGET_HOST}:${SCP_TARGET_PATH}"
scp "${BACKUP_FILE}" "${SCP_TARGET_USER}@${SCP_TARGET_HOST}:${SCP_TARGET_PATH}"
echo "[send-backup-scp] Done"
