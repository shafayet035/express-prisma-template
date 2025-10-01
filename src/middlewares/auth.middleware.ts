import { JWTUserData } from '@/types';
import { verifyToken } from '@/utils/auth.utils';
import { UnauthorizedError } from '@/utils/errors.utils';
import { NextFunction, Response, Request } from 'express';

declare global {
  namespace Express {
    interface Request {
      user?: JWTUserData;
    }
  }
}

export const authenticate = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    // Get token from header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedError('No token provided. Please login to access this resource.');
    }

    // Extract token
    const token = authHeader.substring(7);

    // Verify token
    const decoded = verifyToken(token);

    req.user = {
      id: decoded.id,
      email: decoded.email,
    };

    next();
  } catch (error) {
    // Pass error to error handler middleware
    next(error);
  }
};
