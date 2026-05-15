# mongodb-ops-lab

Laboratorio práctico para aprender operación real de MongoDB: autenticación, usuarios separados por rol, backups, restores, Atlas, Docker Compose y operación en Linux.

## Qué incluye

- API REST en `GET/POST /api/*`
- MongoDB con autenticación y volumen persistente
- Usuario de aplicación NO root
- Scripts de bootstrap en `mongo/init/`
- Scripts operativos en `scripts/`
- Mongo Express para inspección rápida
- Documentación de operación y recuperación

## Estructura

```txt
.
├── backups/
├── mongo/init/
├── scripts/
├── src/
├── docker-compose.yml
└── README.md
```

## Requisitos

- Docker + Docker Compose
- Node.js 20+
- npm
- MongoDB Database Tools (`mongodump`, `mongorestore`) para Atlas y restores fuera de Docker

## Configuración

1. Copiá variables:

```bash
cp .env.example .env
```

2. Ajustá credenciales y URIs en `.env`.

## Levantar el laboratorio

```bash
docker compose up --build
```

Servicios:

- API: `http://localhost:3000/api`
- MongoDB: `mongodb://localhost:27017`
- Mongo Express: `http://localhost:8081`

> IMPORTANTE: los scripts de `mongo/init/` corren solo la PRIMERA VEZ que se crea el volumen `mongo_data`.

## Endpoints

- `GET /api/health`
- `POST /api/messages`
- `GET /api/messages`
- `POST /api/reservations`
- `GET /api/reservations`
- `POST /api/notifications`
- `GET /api/notifications`

Cada `POST` también inserta un documento en `audit_logs`.

## Ejemplos curl

### Healthcheck

```bash
curl http://localhost:3000/api/health
```

### Crear message

```bash
curl -X POST http://localhost:3000/api/messages \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Cambio de ventana de backup",
    "body": "El backup nocturno se moverá a las 02:00 UTC",
    "author": "dba-team"
  }'
```

### Listar messages

```bash
curl http://localhost:3000/api/messages
```

### Crear reservation

```bash
curl -X POST http://localhost:3000/api/reservations \
  -H "Content-Type: application/json" \
  -d '{
    "customerName": "Ada Lovelace",
    "resource": "vm-linux-01",
    "reservationDate": "2026-05-16T14:00:00.000Z",
    "notes": "Práctica de restore drill"
  }'
```

### Crear notification

```bash
curl -X POST http://localhost:3000/api/notifications \
  -H "Content-Type: application/json" \
  -d '{
    "channel": "email",
    "recipient": "ops@example.com",
    "message": "Backup diario completado"
  }'
```

## Desarrollo local

```bash
npm install
npm run dev
```

## Scripts npm

- `npm run dev`
- `npm run start`
- `npm run seed`

## Operación MongoDB

Ver:

- `RUNBOOK.md`
- `BACKUP_POLICY.md`
- `RESTORE_DRILL.md`
- `SECURITY_NOTES.md`
- `ATLAS_GUIDE.md`
- `LINUX_SERVER_GUIDE.md`

## Por qué la API NO usa root

Porque root rompe el principio de mínimo privilegio. Si comprometés la app, comprometés toda la instancia. Acá la API usa `app_user` con `readWrite` SOLO sobre `ops_lab`.
