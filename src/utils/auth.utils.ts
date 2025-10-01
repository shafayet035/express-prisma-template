import { ENV } from '@/config/env';
import { JWTUserData } from '@/types';
import bcrypt from 'bcrypt';
import jwt, { type Secret, type SignOptions } from 'jsonwebtoken';

/**
 * Hash password
 */
export const hashPassword = async (password: string) => {
  return await bcrypt.hash(password, ENV.SALT_VALUE);
};

/**
 * Compare password
 * */
export const comparePassword = async (password: string, hashedPassword: string): Promise<boolean> => {
  return await bcrypt.compare(password, hashedPassword);
};

/**
 * Generate JWT
 */
export const generateToken = async (payload: JWTUserData) => {
  const options: SignOptions = { expiresIn: ENV.JWT_EXPIRATION as number };
  return jwt.sign(payload, ENV.JWT_SECRET as Secret, options);
};

/**
 * Verify JWT token
 */
export const verifyToken = (token: string): JWTUserData => {
  try {
    return jwt.verify(token, ENV.JWT_SECRET as Secret) as JWTUserData;
  } catch (error) {
    throw new Error('Invalid or expired token');
  }
};
