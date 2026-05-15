#!/usr/bin/env bash
set -euo pipefail

source "$(dirname "$0")/lib/common.sh"

load_env

docker compose exec -T mongodb mongosh \
  --username "${MONGO_READONLY_USER}" \
  --password "${MONGO_READONLY_PASSWORD}" \
  --authenticationDatabase "${MONGO_DATABASE}" \
  --quiet \
  --eval "
    const database = db.getSiblingDB('${MONGO_DATABASE}');
    printjson({
      messages: database.messages.countDocuments(),
      reservations: database.reservations.countDocuments(),
      notifications: database.notifications.countDocuments(),
      audit_logs: database.audit_logs.countDocuments()
    });
  "
