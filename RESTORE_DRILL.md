# RESTORE_DRILL

## Objetivo

Practicar recuperación. Si NO practicás restore, NO tenés estrategia de backup seria.

## Restore local

1. Generá backup:

```bash
./scripts/backup-local.sh
```

2. Restaurá:

```bash
./scripts/restore-local.sh backups/local-ops_lab-YYYYMMDD-HHMMSS.archive.gz
```

3. Validá:

```bash
./scripts/validate-restore.sh
```

## Restore hacia Atlas

```bash
./scripts/restore-atlas.sh backups/atlas-ops_lab-YYYYMMDD-HHMMSS.archive.gz
```

## Qué valida `validate-restore.sh`

- existencia de colecciones principales
- conteo de documentos
- acceso correcto con usuario readonly

## Drill recomendado

- semanal en lab
- mensual en VM Linux o EC2
- documentar duración, errores y RTO aproximado
