ATS Checker – Server

A minimal Express + TypeScript API server with Prisma, Zod validation, JWT auth utilities, and sensible middleware (CORS, helmet, morgan, rate limiting).

Tech Stack

- Node.js, Express, TypeScript (ESM via tsx)
- Prisma (PostgreSQL)
- Zod (validation)
- JWT (jsonwebtoken)
- CORS, Helmet, Morgan, express-rate-limit

Getting Started

1. Install

```bash
pnpm install
```

2. Environment
   Create a `.env` file (see `.env.example`). Common variables:

```bash
PORT=5600
NODE_ENV=development
DATABASE_URL=postgresql://user:password@localhost:5432/ats_checker
JWT_SECRET=your-secret
JWT_EXPIRATION=360d
SALT_VALUE=10
```

3. Database (Prisma)

- Update `prisma/schema.prisma` if needed
- Generate client:

```bash
pnpm prisma:generate
```

- Run migrations (creates DB tables):

```bash
pnpm prisma:migrate
```

- Optional: open Prisma Studio

```bash
pnpm prisma:studio
```

4. Run Dev

```bash
pnpm dev
```

Server will start at `http://localhost:5600`.

Scripts

```bash
pnpm dev              # run in development (nodemon + tsx)
pnpm build            # build TypeScript (tsc)
pnpm start            # run built output (node dist/index.js)
pnpm prisma:generate  # generate Prisma client
pnpm prisma:migrate   # run Prisma migrations (dev)
pnpm prisma:studio    # open Prisma Studio
```

API

- Health: `GET /health`
- Root: `GET /` → Hello World
- Auth routes are mounted at `POST /api/auth/register` and `POST /api/auth/login`

Project Structure

```
src/
  config/         # env loader and typed config
  controllers/    # route handlers
  db/             # Prisma client and seed
  middlewares/    # error handling, validation, rate limiting
  repositories/   # data access layer
  routes/         # express routers
  schemas/        # zod schemas
  services/       # business logic
  types/          # custom typings
  utils/          # helpers (auth, response, errors)
```

Notes

- Uses path alias `@/*` (see `tsconfig.json`).
- Prisma client is generated to `src/db/generated/prisma` (see `prisma/schema.prisma`).
