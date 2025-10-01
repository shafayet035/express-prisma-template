import express, { Application, type Request, type Response } from 'express';
import morgan from 'morgan';
import helmet from 'helmet';
import dotenv from 'dotenv';
import cors from 'cors';
import { ENV } from './config/env';
import { errorHandler, notFoundHandler } from './middlewares/error.middleware';
import authRouter from './routes/auth';
import { apiLimiter } from './middlewares/rate-limiter.middleware';

dotenv.config();

const app: Application = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));
app.use(helmet());

// logger in development
if (ENV.environment === 'development') {
  app.use((req, _res, next) => {
    console.log(`${req.method} ${req.path}`);
    next();
  });
}

app.get('/', (_req: Request, res: Response) => {
  res.send('Hello World !!');
});

app.get('/health', (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'success',
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api', apiLimiter);
app.use('/api/auth', authRouter);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(ENV.port, () => {
  console.log(`🚀 Server is running on port ${ENV.port}`);
  console.log(`📍 Environment: ${ENV.environment}`);
  console.log(`🌐 URL: http://localhost:${ENV.port}`);
});
