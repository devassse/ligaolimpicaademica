# Deploy no VPS (Docker + PostgreSQL + Prisma)

Serviços: `db` (Postgres 16) → `migrate` (prisma migrate deploy) → `web` (Next.js) → `caddy` (HTTPS automático).

## 1. Primeira instalação
```bash
# no VPS (Docker + Docker Compose instalados; portas 80/443 abertas; DNS do domínio a apontar para o VPS)
git clone <repo> /opt/loa && cd /opt/loa      # ou copiar a pasta com scp/rsync
cp .env.example .env && nano .env
```
Preencher no `.env`:
| Variável | Como obter |
|---|---|
| `DOMAIN` | o teu domínio |
| `POSTGRES_PASSWORD` | `openssl rand -hex 24` |
| `ADMIN_EMAIL` | email de login do painel |
| `ADMIN_PASSWORD_HASH` | `npm run admin:hash -- "palavra-passe"` (num PC com Node; colar a linha `scrypt:...`) |
| `AUTH_SECRET` | `openssl rand -hex 32` |
| `SMTP_*` | opcionais — sem eles as inscrições ficam só no painel |

```bash
docker compose up -d --build
docker compose logs -f migrate web     # migrate deve terminar com "All migrations have been successfully applied"
```
Painel: `https://DOMAIN/admin` (redireciona para `/login`). Redações: `https://DOMAIN/admin/redacoes`.

## 2. Actualizar
```bash
git pull && docker compose up -d --build   # as migrations novas correm sozinhas antes do web arrancar
```

## 3. Alterar a base de dados (desenvolvimento)
Editar `prisma/schema.prisma`, depois, no PC:
```bash
# precisa de um Postgres local, ex.: docker run -d -p 5432:5432 -e POSTGRES_PASSWORD=dev postgres:16-alpine
export DATABASE_URL="postgresql://postgres:dev@localhost:5432/loa"
npx prisma migrate dev --name descricao-da-alteracao   # cria prisma/migrations/<data>_<nome>/
```
Fazer commit da pasta `prisma/migrations/` — é ela que o VPS aplica.

## 4. Backups
```bash
./scripts/backup.sh          # pg_dump + fotos -> ./backups (guarda os últimos 14)
```
Cron diário: `0 3 * * * cd /opt/loa && ./scripts/backup.sh`. Copiar `backups/` para fora do VPS.

Restaurar:
```bash
gunzip -c backups/db-AAAAMMDD-HHMMSS.sql.gz | docker compose exec -T db psql -U loa -d loa
docker compose exec -T web tar -C /data -xzf - < backups/uploads-AAAAMMDD-HHMMSS.tar.gz
```

## Notas
- As fotos ficam no volume Docker `uploads` (`/data/uploads`), a base de dados no volume `pgdata`. **Não** usar `docker compose down -v` (apaga os volumes).
- Só o Caddy expõe portas (80/443). Postgres e Next não ficam acessíveis pela internet.
- Se `AUTH_SECRET` mudar, todas as sessões do painel terminam.
- Limites: 5 inscrições / 10 min por IP; 8 tentativas de login / 15 min por IP (em memória, reinicia com o contentor).
