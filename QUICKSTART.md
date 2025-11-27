# Quick Start Guide

Get your Express + Better Auth + Prisma backend running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- pnpm installed (`npm install -g pnpm`)
- Docker installed (for local database)

## 5-Minute Setup

### 1. Install Dependencies
```bash
cd express-better-auth-prisma
pnpm install
```

### 2. Start PostgreSQL Database
```bash
docker-compose up -d
```

This starts PostgreSQL on `localhost:5432` with:
- Username: `postgres`
- Password: `postgres`
- Database: `express_auth_db`

### 3. Configure Environment
```bash
cp .env.example .env
```

The default `.env.example` is already configured for local Docker setup. You can use it as-is for development!

### 4. Run Database Migrations
```bash
pnpm db:migrate
```

When prompted for migration name, you can use: `init`

### 5. Start Development Server
```bash
pnpm dev
```

Your server is now running at `http://localhost:5000`!

## Test Your Setup

### 1. Health Check
```bash
curl http://localhost:5000/health
```

You should see:
```json
{
  "status": "success",
  "message": "Server is running",
  "timestamp": "2024-11-27T..."
}
```

### 2. Create a User

**Sign Up:**
```bash
curl -X POST http://localhost:5000/api/auth/sign-up/email \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securePassword123",
    "name": "John Doe"
  }'
```

**Sign In:**
```bash
curl -X POST http://localhost:5000/api/auth/sign-in/email \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securePassword123"
  }' \
  -c cookies.txt
```

**Get Profile (Protected Route):**
```bash
curl http://localhost:5000/api/users/profile \
  -b cookies.txt
```

## What's Next?

1. **Customize the User model** - Edit `prisma/schema.prisma`
2. **Add your routes** - Create new routes in `src/routes/`
3. **Add controllers** - Create controllers in `src/controllers/`
4. **Configure OAuth** - Add Google/GitHub OAuth in `.env`
5. **Deploy** - See README.md for deployment guides

## Useful Commands

```bash
# View database in browser
pnpm db:studio

# Reset database
pnpm db:reset

# Seed database
pnpm db:seed

# Build for production
pnpm build

# Run production build
pnpm start
```

## Troubleshooting

**Database connection failed?**
- Make sure Docker is running: `docker ps`
- Restart database: `docker-compose restart`

**Port 5000 already in use?**
- Change `PORT` in `.env`
- Or kill the process: `lsof -ti:5000 | xargs kill`

**Prisma client not found?**
- Run: `pnpm db:generate`

## Need Help?

- Check the full [README.md](./README.md)
- Visit [Better Auth Docs](https://www.better-auth.com/docs)
- Visit [Prisma Docs](https://www.prisma.io/docs)

Happy coding! 🚀
