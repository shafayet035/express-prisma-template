import { ValidationError } from '@/utils/errors.utils';
import { sendValidationError } from '@/utils/response.utils';
import { NextFunction, Request, Response } from 'express';
import { z, ZodError } from 'zod';

export const validateSchema = (schema: z.ZodObject) => {
  return async (req: Request, _res: Response, next: NextFunction) => {
    try {
      await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errors = error.issues.map((issue) => ({
          field: issue.path[1],
          message: issue.message,
        }));
        sendValidationError(_res, errors);
        return next(new ValidationError('Validation failed', errors));
      }
      return next(error);
    }
  };
};
