# BACKUP_POLICY

## Objetivo

Definir una política SIMPLE pero realista para backups locales y remotos.

## Formato

Todos los backups usan:

- `mongodump`
- `mongorestore`
- `--archive`
- `--gzip`

Ejemplo de archivo:

```txt
backups/local-ops_lab-20260515-235959.archive.gz
```

## Tipos de backup

### 1. Backup local del contenedor Docker

```bash
./scripts/backup-local.sh
```

Usa `backup_user`, NO root.

### 2. Backup de Atlas

```bash
./scripts/backup-atlas.sh
```

Requiere `ATLAS_URI`.

## Retención

Por defecto:

- retener 7 días
- configurable con `RETENTION_DAYS`

```bash
RETENTION_DAYS=14 ./scripts/delete-old-backups.sh
```

## Envío offsite

```bash
./scripts/send-backup-scp.sh backups/local-ops_lab-YYYYMMDD-HHMMSS.archive.gz
```

## Recomendación de cron

Ejecutar backup diario y limpieza:

```cron
0 2 * * * cd /opt/mongodb-ops-lab && ./scripts/backup-local.sh >> logs/backup.log 2>&1
30 2 * * * cd /opt/mongodb-ops-lab && RETENTION_DAYS=7 ./scripts/delete-old-backups.sh >> logs/backup.log 2>&1
```

## Buenas prácticas

- Probá restore, no solo backup
- No uses credenciales root en automatizaciones
- Enviá al menos una copia fuera del host
- Versioná runbooks, NO backups
