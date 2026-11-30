# Production Deployment Guide

This project is designed to run cleanly in Docker alongside an existing PostgreSQL and Redis infrastructure (`infra_postgres_net` and `infra_redis_net` in `docker-compose.yml`), fronted by Nginx with TLS.

---

## 1. Prerequisites on Target Server

- Docker Engine & Docker Compose plugin (`docker compose version`)
- Existing PostgreSQL & Redis containers attached to external Docker networks:
  - `infra_postgres_net`
  - `infra_redis_net`
- Reverse proxy (Nginx + Certbot / TLS) forwarding traffic to `127.0.0.1:18097`

*(If you run fresh PostgreSQL/Redis containers instead of shared ones, create those networks first or add `postgres` and `redis` services directly to `docker-compose.yml`.)*

---

## 2. Prepare `.env` on Server

Copy `.env.example` to `.env` inside the deployment directory (for example `/opt/ip-academy/.env`) and populate real production values:

```env
DATABASE_URL="postgresql://<db_user>:<strong_password>@<postgres_container_name>:5432/ip_academy?schema=public"
REDIS_URL="redis://:<strong_redis_password>@<redis_container_name>:6379"
NEXTAUTH_URL="https://your-domain.example.com"
AUTH_SECRET="<output_of_openssl_rand_base64_32>"
AUTH_TRUST_HOST="true"
SMTP_HOST="smtp.example.com"
SMTP_PORT="587"
SMTP_USER="no-reply@your-domain.example.com"
SMTP_PASS="<smtp_password>"
SMTP_FROM="IP Academy <no-reply@your-domain.example.com>"
```

Never commit `.env` to version control.

---

## 3. Build & Start Container

```bash
docker compose build
docker compose up -d
```

The container listens on `127.0.0.1:18097` and exposes an internal healthcheck endpoint at `/api/health`.

---

## 4. Initialize Database Schema & Seed Content

Run Prisma schema push and database seeding inside the running container (or from a host connected to the database):

```bash
docker exec -it ip-academy npx prisma db push
docker exec -it ip-academy npx tsx prisma/seed.ts
```

Verify the health endpoint:

```bash
curl -fsS http://127.0.0.1:18097/api/health
```

Expected response:

```json
{"ok":true,"db":"connected","redis":"connected"}
```

---

## 5. Nginx Reverse Proxy Example

```nginx
server {
    listen 80;
    server_name your-domain.example.com;

    location / {
        proxy_pass http://127.0.0.1:18097;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Issue an SSL certificate with Certbot:

```bash
certbot --nginx -d your-domain.example.com
```
