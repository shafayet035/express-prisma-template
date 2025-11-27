# Express Better Auth Prisma Template

A production-ready Express.js backend template with Better Auth authentication and Prisma ORM.

## Features

- ⚡ **Express.js v5** - Fast, minimalist web framework
- 🔐 **Better Auth** - Modern authentication for TypeScript
- 🗄️ **Prisma ORM** - Next-generation TypeScript ORM
- 🐘 **PostgreSQL** - Powerful open-source database
- 🛡️ **Security** - Helmet, CORS, rate limiting built-in
- 📝 **TypeScript** - Full type safety
- 🔄 **Hot Reload** - Nodemon + tsx for development
- 🎨 **Clean Architecture** - Organized folder structure
- 📦 **Path Aliases** - Clean imports with `@/` prefix

## Project Structure

```
express-better-auth-prisma/
├── prisma/
│   └── schema.prisma          # Database schema
├── src/
│   ├── config/
│   │   ├── auth.config.ts     # Better Auth configuration
│   │   └── env.ts             # Environment variables
│   ├── controllers/
│   │   └── user.controller.ts # User controllers
│   ├── db/
│   │   ├── prisma.ts          # Prisma client
│   │   └── seed.ts            # Database seeding
│   ├── middlewares/
│   │   ├── auth.middleware.ts # Auth middleware
│   │   ├── error.middleware.ts# Error handling
│   │   └── rate-limiter.middleware.ts # Rate limiting
│   ├── routes/
│   │   └── user.routes.ts     # User routes
│   ├── types/
│   │   └── index.ts           # TypeScript types
│   ├── utils/
│   │   ├── errors.utils.ts    # Error classes
│   │   └── response.utils.ts  # Response helpers
│   └── index.ts               # App entry point
├── .env.example               # Environment template
├── .gitignore
├── package.json
├── tsconfig.json              # TypeScript config
└── README.md
```

## Quick Start

### Prerequisites

- Node.js 18+ and pnpm
- PostgreSQL database
- (Optional) Docker for local PostgreSQL

### 1. Clone and Install

```bash
# If using this as a template, copy the express-better-auth-prisma folder
cd express-better-auth-prisma
pnpm install
```

### 2. Set Up Database

**Option A: Using Docker**

```bash
# Create a docker-compose.yml file (example provided below)
docker-compose up -d
```

**Option B: Using Existing PostgreSQL**

Make sure you have PostgreSQL running and a database created.

### 3. Configure Environment

```bash
cp .env.example .env
```

Edit `.env` and configure your variables:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/dbname?schema=public"
JWT_SECRET=your-super-secret-jwt-key
FRONTEND_URL=http://localhost:3000
```

### 4. Run Database Migrations

```bash
pnpm db:migrate
```

This will:
- Create all necessary tables
- Generate Prisma client
- Set up Better Auth schema

### 5. Start Development Server

```bash
pnpm dev
```

The server will start at `http://localhost:5000`

## Available Scripts

| Script | Description |
|--------|-------------|
| `pnpm dev` | Start development server with hot reload |
| `pnpm build` | Build for production |
| `pnpm start` | Run production build |
| `pnpm db:generate` | Generate Prisma client |
| `pnpm db:migrate` | Run database migrations |
| `pnpm db:push` | Push schema changes without migrations |
| `pnpm db:reset` | Reset database |
| `pnpm db:studio` | Open Prisma Studio |
| `pnpm db:seed` | Seed database |

## API Endpoints

### Health Check
- `GET /health` - Server health check

### Authentication (Better Auth)
Better Auth provides these endpoints automatically:
- `POST /api/auth/sign-up/email` - Email signup
- `POST /api/auth/sign-in/email` - Email login
- `POST /api/auth/sign-out` - Sign out
- `GET /api/auth/session` - Get current session
- `POST /api/auth/sign-in/google` - Google OAuth (if configured)

### User Routes (Protected)
- `GET /api/users/profile` - Get current user profile
- `PUT /api/users/profile` - Update user profile

## Authentication Setup

### Email/Password Authentication

Email/Password authentication is enabled by default. No additional configuration needed!

### Google OAuth (Optional)

1. Create OAuth credentials in [Google Cloud Console](https://console.cloud.google.com/)
2. Add credentials to `.env`:
```env
GOOGLE_CLIENT_ID=your-client-id
GOOGLE_CLIENT_SECRET=your-client-secret
```
3. Uncomment the Google provider in `src/config/auth.config.ts`:
```typescript
socialProviders: {
  google: {
    clientId: ENV.GOOGLE_CLIENT_ID || '',
    clientSecret: ENV.GOOGLE_CLIENT_SECRET || '',
  },
},
```

### Other OAuth Providers

Better Auth supports many providers. See [Better Auth Docs](https://www.better-auth.com/docs/authentication/social) for:
- GitHub
- Discord
- Twitter
- Microsoft
- And more...

## Using the Auth Middleware

```typescript
import { requireAuth } from '@/middlewares/auth.middleware';

// Protect a route
router.get('/protected', requireAuth, (req, res) => {
  // req.user is available here
  console.log(req.user);
  res.json({ user: req.user });
});
```

## Database Customization

### Adding Custom Fields to User

Edit `prisma/schema.prisma`:

```prisma
model User {
  // ... existing fields

  // Add your custom fields
  role      String   @default("user")
  isActive  Boolean  @default(true)
}
```

Then update Better Auth config in `src/config/auth.config.ts`:

```typescript
export const auth = betterAuth({
  // ... other config
  user: {
    additionalFields: {
      role: {
        type: 'string',
        required: false,
        defaultValue: 'user',
        input: false,
      },
    },
  },
});
```

Run migration:
```bash
pnpm db:migrate
```

### Adding New Models

Add your models to `prisma/schema.prisma`:

```prisma
model Post {
  id        String   @id @default(uuid())
  title     String
  content   String   @db.Text
  published Boolean  @default(false)
  authorId  String
  author    User     @relation(fields: [authorId], references: [id])
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([authorId])
}
```

Don't forget to add the relation to User model:
```prisma
model User {
  // ... existing fields
  posts Post[]
}
```

## Docker Setup (Optional)

Create a `docker-compose.yml` file:

```yaml
version: '3.8'

services:
  postgres:
    image: postgres:16-alpine
    container_name: express-auth-db
    restart: always
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: express_auth_db
    ports:
      - '5432:5432'
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

Then:
```bash
docker-compose up -d
```

Your `DATABASE_URL` will be:
```
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/express_auth_db?schema=public"
```

## Security Best Practices

1. **Never commit `.env`** - It's in `.gitignore` by default
2. **Change JWT_SECRET** - Use a strong, random secret in production
3. **Use HTTPS in production** - Better Auth requires secure cookies in production
4. **Configure CORS properly** - Update `trustedOrigins` in `auth.config.ts`
5. **Adjust rate limits** - Modify limits in `rate-limiter.middleware.ts` based on your needs

## Production Deployment

1. **Build the application**
```bash
pnpm build
```

2. **Set production environment variables**
```env
NODE_ENV=production
DATABASE_URL=your-production-db-url
JWT_SECRET=your-production-secret
BASE_URL=https://your-api-domain.com
FRONTEND_URL=https://your-frontend-domain.com
```

3. **Run migrations**
```bash
pnpm db:migrate
```

4. **Start the server**
```bash
pnpm start
```

### Deployment Platforms

This template works well with:
- **Railway** - Easy PostgreSQL + Node.js deployment
- **Render** - Free tier available
- **Fly.io** - Global edge deployment
- **DigitalOcean App Platform**
- **AWS/GCP/Azure** - Traditional cloud platforms

## Troubleshooting

### "Prisma Client not generated"
```bash
pnpm db:generate
```

### Database connection issues
- Check if PostgreSQL is running
- Verify `DATABASE_URL` in `.env`
- Ensure database exists

### CORS errors
- Add your frontend URL to `trustedOrigins` in `src/config/auth.config.ts`
- Update CORS config in `src/index.ts`

## Resources

- [Better Auth Documentation](https://www.better-auth.com/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Express.js Documentation](https://expressjs.com/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

## License

MIT

## Contributing

Feel free to submit issues and pull requests!

---

Built with ❤️ using Express, Better Auth, and Prisma
