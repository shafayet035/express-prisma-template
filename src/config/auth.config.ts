import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { prisma } from '@/db/prisma';
import { ENV } from './env';

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: 'postgresql',
  }),
  secret: ENV.JWT_SECRET,
  baseURL: `${ENV.BASE_URL}/api/auth`,
  trustedOrigins: [ENV.FRONTEND_URL, ENV.BASE_URL],
  advanced: {
    defaultCookieAttributes: {
      sameSite: 'lax',
      secure: ENV.environment === 'production',
    },
  },
  socialProviders: {},
});

export type Session = typeof auth.$Infer.Session;
