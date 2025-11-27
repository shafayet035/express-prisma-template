import { Request, Response, NextFunction } from 'express';
import { auth, type Session } from '@/config/auth.config';
import { UnauthorizedError } from '@/utils/errors.utils';

// Extend Express Request type to include session
declare global {
  namespace Express {
    interface Request {
      session?: Session;
      user?: Session['user'];
    }
  }
}

/**
 * Middleware to verify if a user is authenticated
 * Adds session and user to the request object
 */
export const requireAuth = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const session = await auth.api.getSession({ headers: req.headers });

    if (!session) {
      throw new UnauthorizedError('Authentication required');
    }

    // Add session and user to request
    req.session = session;
    req.user = session.user;

    next();
  } catch (error) {
    next(new UnauthorizedError('Invalid or expired session'));
  }
};

/**
 * Optional auth middleware - doesn't throw error if not authenticated
 * Just adds session/user to request if available
 */
export const optionalAuth = async (req: Request, _res: Response, next: NextFunction) => {
  try {
    const session = await auth.api.getSession({ headers: req.headers });

    if (session) {
      req.session = session;
      req.user = session.user;
    }
  } catch (error) {
    // Silently fail - this is optional auth
  }

  next();
};
