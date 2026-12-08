#!/bin/sh
# Backup da base de dados + fotos. Uso (na pasta do projecto):  ./scripts/backup.sh
# Sugestão de cron diário:  0 3 * * * cd /opt/loa && ./scripts/backup.sh
set -eu
mkdir -p backups
TS=$(date +%Y%m%d-%H%M%S)
docker compose exec -T db pg_dump -U loa -d loa --clean --if-exists | gzip > "backups/db-$TS.sql.gz"
docker compose exec -T web tar -C /data -cf - uploads | gzip > "backups/uploads-$TS.tar.gz"
# mantém os últimos 14 backups de cada tipo
ls -1t backups/db-*.sql.gz 2>/dev/null | tail -n +15 | xargs -r rm --
ls -1t backups/uploads-*.tar.gz 2>/dev/null | tail -n +15 | xargs -r rm --
echo "Backup concluído: backups/*-$TS.*"
