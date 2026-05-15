#!/usr/bin/env bash
set -euo pipefail

source "$(dirname "$0")/lib/common.sh"

load_env

docker compose exec -T mongodb mongosh \
  --username "${MONGO_INITDB_ROOT_USERNAME}" \
  --password "${MONGO_INITDB_ROOT_PASSWORD}" \
  --authenticationDatabase admin \
  --quiet \
  --eval "
    print('--- admin users ---');
    printjson(db.getSiblingDB('admin').getUsers());
    print('--- application database users ---');
    printjson(db.getSiblingDB('${MONGO_DATABASE}').getUsers());
  "
