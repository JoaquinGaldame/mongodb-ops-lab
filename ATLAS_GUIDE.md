# ATLAS_GUIDE

## Objetivo

Practicar operación híbrida: entorno local + MongoDB Atlas.

## Preparación

1. Crear cluster en Atlas
2. Autorizar IP del operador
3. Crear usuario con permisos adecuados
4. Copiar la cadena en `ATLAS_URI`

Ejemplo:

```env
ATLAS_URI=mongodb+srv://backup_user:secret@cluster0.example.mongodb.net/ops_lab?retryWrites=true&w=majority
```

## Backup desde Atlas

```bash
./scripts/backup-atlas.sh
```

## Restore hacia Atlas

```bash
./scripts/restore-atlas.sh backups/atlas-ops_lab-YYYYMMDD-HHMMSS.archive.gz
```

## Recomendaciones

- Usar usuario dedicado para operación
- Restringir access list
- Evitar correr restores sobre producción sin ventana controlada
- Probar primero en un cluster sandbox
