import dotenv from 'dotenv';

dotenv.config();

type Env = {
  port: number;
  environment: string;
  JWT_SECRET: string;
  JWT_EXPIRATION: string | number;
  SALT_VALUE: number;
};

export const ENV: Env = {
  port: process.env.PORT ? Number(process.env.PORT) : 5600,
  environment: process.env.NODE_ENV || 'development',
  JWT_SECRET: process.env.JWT_SECRET ?? 'secret',
  JWT_EXPIRATION: process.env.JWT_EXPIRATION ?? '360d',
  SALT_VALUE: process.env.SALT_VALUE ? Number(process.env.SALT_VALUE) : 10,
};
