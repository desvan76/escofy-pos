# Escofy

Aplikasi kasir untuk satu gerai kafe/restoran. DumbWays B70, Stage 2 Project 3.

- `backend/` Express + TypeScript + Prisma + PostgreSQL
- `frontend/` React + Vite + TypeScript + Tailwind CSS
- `docs/` [ERD](docs/ERD.md) dan [roadmap](docs/roadmap-escofy.png)
- `postman/` Postman Collection

## Prasyarat

Node.js 22 LTS (minimal 20.19 untuk Vite) dan PostgreSQL lokal.

## Backend

Buat database kosong bernama `escofy`, lalu:

```bash
cd backend
npm install
cp .env.example .env      # isi password database, JWT_SECRET, dan akun admin
npx prisma migrate deploy
npx prisma generate
npx prisma db seed
npm run dev               # http://localhost:3000/api/health
```

## Frontend

Di terminal kedua:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev               # http://localhost:5173
```

## Akun uji

Akun admin dibuat seeder dari `ADMIN_USERNAME` dan `ADMIN_PASSWORD` di `backend/.env`.

## Catatan migration

Migration awal memuat partial unique index dan CHECK constraint yang ditulis manual.
Saat mengubah skema, pakai `npx prisma migrate dev --create-only` dulu dan periksa SQL-nya.
Jangan sampai ada `DROP INDEX "orders_one_open_per_table"`.
