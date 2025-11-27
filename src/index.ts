import express, { Application, type Request, type Response } from 'express';
import morgan from 'morgan';
import helmet from 'helmet';
import dotenv from 'dotenv';
import cors from 'cors';
import { toNodeHandler } from 'better-auth/node';
import { auth } from './config/auth.config';
import { ENV } from './config/env';
import { errorHandler, notFoundHandler } from './middlewares/error.middleware';
import { apiLimiter } from './middlewares/rate-limiter.middleware';
import userRoutes from './routes/user.routes';

dotenv.config();

const app: Application = express();

// CORS Configuration
app.use(
  cors({
    origin: [ENV.FRONTEND_URL, ENV.BASE_URL],
    credentials: true, // Enable credentials for better-auth sessions
  }),
);

// Mount better-auth handler BEFORE json parsing middleware
// Note: Express v5 requires {*any} pattern instead of * wildcard
app.all('/api/auth/{*any}', toNodeHandler(auth));

// Body parsing middleware
app.use(
  express.json({
    limit: '10mb',
  }),
);
app.use(express.urlencoded({ extended: true }));

// Logging
app.use(morgan('dev'));

// Security headers
app.use(helmet());

// Health check endpoint
app.get('/health', (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'success',
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  });
});

// Root endpoint
app.get('/', (_req: Request, res: Response) => {
  res.json({
    message: 'Express Better Auth Prisma Template',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      auth: '/api/auth/*',
      users: '/api/users',
    },
  });
});

// Apply rate limiting to all /api routes
app.use('/api', apiLimiter);

// API Routes
app.use('/api/users', userRoutes);

// Error handlers (must be last)
app.use(notFoundHandler);
app.use(errorHandler);

// Start server
app.listen(ENV.port, () => {
  console.log(`🚀 Server is running on port ${ENV.port}`);
  console.log(`📍 Environment: ${ENV.environment}`);
  console.log(`🌐 URL: ${ENV.BASE_URL}`);
  console.log(`🔐 Auth endpoint: ${ENV.BASE_URL}/api/auth`);
});
