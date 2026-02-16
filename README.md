# Client Portal MVP (Next.js + Prisma + Postgres)

A password-protected client portal MVP where each user can only view projects owned by their customer. Each project stores a JSON deck (deck-as-data) and renders it as a modern web-first presentation.

## Tech stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Prisma + PostgreSQL
- Zod for deck validation
- bcryptjs for password hashing

## What is included

- Email/password login (`/login`)
- Customer-scoped project list (`/projects`)
- Project story view (`/projects/[id]`)
- Admin page (`/admin`) to:
  - create customers
  - create users
  - create projects
  - paste deck JSON and publish
- Server-side authorization checks on customer-scoped fetches
- Prisma schema + SQL migration
- Seed script with one customer, one admin user, one project, one sample deck
- Basic deck schema tests

## Deck JSON v0.1 schema

```json
{
  "title": "string",
  "client": "string",
  "date": "ISO datetime string",
  "sections": [
    {
      "id": "string",
      "title": "string",
      "blocks": [
        { "type": "heading", "title": "string", "subtitle": "string?" },
        { "type": "bullets", "title": "string", "items": ["string"] },
        { "type": "callout", "variant": "insight|recommendation", "text": "string" },
        { "type": "table", "title": "string", "headers": ["string"], "rows": [["string"]] }
      ]
    }
  ]
}
```

## Local setup

### Prerequisites

- Node.js `>=20.11.0`
- npm `>=10`
- PostgreSQL running locally or remotely

### 1) Install dependencies

```bash
npm install
```

### 2) Configure environment variables

```bash
cp .env.example .env
```

Set `DATABASE_URL` in `.env`, for example:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/client_portal?schema=public"
```

### 3) Generate Prisma client

```bash
npm run prisma:generate
```

### 4) Run migrations

For local development, use:

```bash
npm run prisma:migrate
```

For production-style deploy flow, use:

```bash
npx prisma migrate deploy
```

### 5) Seed demo data

```bash
npm run prisma:seed
```

### 6) Start the app

```bash
npm run dev
```

Open `http://localhost:3000`.

## Seeded credentials

- Email: `admin@acme.com`
- Password: `Password123!`

## Security notes

- Passwords are hashed with bcryptjs.
- Session token is stored in an `HttpOnly` cookie and server-side in DB.
- Customer-scoped data fetches enforce `customerId` guards server-side.
- Login errors are generic and do not leak sensitive details.

## Simple defaults chosen

- Session authentication is implemented with a DB-backed session cookie (minimal dependency approach).
- Admin is represented by a boolean `isAdmin` on user records.
- Projects are shown only when `published = true` in client-facing routes.

## Scripts

- `npm run dev` - start dev server
- `npm run build` - build app
- `npm run start` - run production build
- `npm run lint` - run Next.js lint checks
- `npm run test` - run Vitest tests
- `npm run prisma:generate` - generate Prisma client
- `npm run prisma:migrate` - create/apply local dev migration
- `npm run prisma:seed` - seed sample data
