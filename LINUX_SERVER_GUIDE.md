# LINUX_SERVER_GUIDE

## Objetivo

Simular operación tipo producción en una VM Linux Server o EC2.

## Escenario sugerido

- Ubuntu Server 24.04 LTS
- Docker Engine + Docker Compose
- usuario no root para operar
- carpeta del proyecto en `/opt/mongodb-ops-lab`

## Instalación resumida

```bash
sudo apt-get update
sudo apt-get install -y docker.io docker-compose-plugin
sudo usermod -aG docker $USER
newgrp docker
```

## Despliegue

```bash
git clone <tu-repo> /opt/mongodb-ops-lab
cd /opt/mongodb-ops-lab
cp .env.example .env
docker compose up -d --build
```

## Programar backups con cron

Editar crontab:

```bash
crontab -e
```

Ejemplo:

```cron
0 2 * * * cd /opt/mongodb-ops-lab && ./scripts/backup-local.sh >> /opt/mongodb-ops-lab/logs/backup.log 2>&1
15 2 * * * cd /opt/mongodb-ops-lab && ./scripts/send-backup-scp.sh $(ls -t /opt/mongodb-ops-lab/backups/*.archive.gz | head -n 1) >> /opt/mongodb-ops-lab/logs/backup.log 2>&1
30 2 * * * cd /opt/mongodb-ops-lab && RETENTION_DAYS=7 ./scripts/delete-old-backups.sh >> /opt/mongodb-ops-lab/logs/backup.log 2>&1
```

## Operación sugerida en EC2

- Security Group restringido
- EBS para persistencia
- snapshots además de backups lógicos
- SCP a otro host o bucket intermedio
