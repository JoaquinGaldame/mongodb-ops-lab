# RUNBOOK

## Objetivo

Operar el laboratorio como si fuera un entorno real: levantar servicios, validar salud, conectarse con `mongosh`, listar metadatos y ejecutar tareas básicas.

## Arranque

```bash
docker compose up --build -d
docker compose ps
```

## Ver logs

```bash
docker compose logs -f mongodb
docker compose logs -f api
```

## Conectarse con mongosh como root

```bash
docker compose exec mongodb mongosh \
  -u "$MONGO_INITDB_ROOT_USERNAME" \
  -p "$MONGO_INITDB_ROOT_PASSWORD" \
  --authenticationDatabase admin
```

## Conectarse como usuario readonly

```bash
docker compose exec mongodb mongosh \
  -u "$MONGO_READONLY_USER" \
  -p "$MONGO_READONLY_PASSWORD" \
  --authenticationDatabase "$MONGO_DATABASE" \
  "$MONGO_DATABASE"
```

## Listar bases

```javascript
show dbs
```

## Listar colecciones

```javascript
use ops_lab
show collections
```

O desde script:

```bash
./scripts/list-collections.sh
```

## Listar usuarios

```bash
./scripts/list-users.sh
```

## Validar health de la API

```bash
curl http://localhost:3000/api/health
```

Esperado:

- `status: ok`
- `mongo.status: up`
- `mongo.ping: true`

## Reinicializar desde cero

OJO: esto destruye el volumen.

```bash
docker compose down -v
docker compose up --build
```

## Verificar datos

```bash
./scripts/validate-restore.sh
```
