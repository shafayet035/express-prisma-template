import dotenv from 'dotenv';

dotenv.config();

type Env = {
  port: number;
  environment: string;
  JWT_SECRET: string;
  BASE_URL: string;
  FRONTEND_URL: string;

  // Google OAuth (optional)
  GOOGLE_CLIENT_ID?: string;
  GOOGLE_CLIENT_SECRET?: string;

  // Add your custom environment variables here
};

export const ENV: Env = {
  port: process.env.PORT ? Number(process.env.PORT) : 5000,
  environment: process.env.NODE_ENV || 'development',
  JWT_SECRET: process.env.JWT_SECRET ?? 'your-secret-key-change-this-in-production',
  BASE_URL: process.env.BASE_URL || 'http://localhost:5000',
  FRONTEND_URL: process.env.FRONTEND_URL || 'http://localhost:3000',

  // Google OAuth
  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
};
