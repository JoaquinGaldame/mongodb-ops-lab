#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "${SCRIPT_DIR}/../.." && pwd)"
BACKUP_DIR="${PROJECT_ROOT}/backups"

load_env() {
  if [[ -f "${PROJECT_ROOT}/.env" ]]; then
    # shellcheck disable=SC1091
    source "${PROJECT_ROOT}/.env"
  else
    echo "[error] .env file not found at ${PROJECT_ROOT}/.env"
    exit 1
  fi
}

require_env() {
  local variable_name="$1"
  if [[ -z "${!variable_name:-}" ]]; then
    echo "[error] Missing environment variable: ${variable_name}"
    exit 1
  fi
}

require_arg() {
  local value="$1"
  local message="$2"
  if [[ -z "${value}" ]]; then
    echo "${message}"
    exit 1
  fi
}

assert_file_exists() {
  local file_path="$1"
  if [[ ! -f "${file_path}" ]]; then
    echo "[error] File not found: ${file_path}"
    exit 1
  fi
}

ensure_backup_dir() {
  mkdir -p "${BACKUP_DIR}"
}
