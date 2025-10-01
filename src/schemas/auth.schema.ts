import { z } from 'zod';

const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters long')
  .max(20, 'Password must be less than 20 characters long');

const emailSchema = z.string().email('Invalid email address').toLowerCase().trim();

export const registerSchema = z.object({
  body: z.object({
    email: emailSchema,
    password: passwordSchema,
  }),
});

export const loginSchema = z.object({
  body: z.object({
    email: emailSchema,
    password: passwordSchema,
  }),
});

export const changePasswordSchema = z.object({
  body: z.object({
    password: z.string().min(1, 'Current password is required'),
    newPassword: passwordSchema,
  }),
});

// Types
export type RegisterSchema = z.infer<typeof registerSchema>['body'];
export type LoginSchema = z.infer<typeof loginSchema>['body'];
export type ChangePasswordSchema = z.infer<typeof changePasswordSchema>['body'];
