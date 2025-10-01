import { Response } from 'express';

interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: any;
}

export const sendSuccess = <T>(res: Response, data: T, message?: string, statusCode: number = 200): void => {
  const response: ApiResponse<T> = {
    success: true,
    message,
    data,
  };
  res.status(statusCode).json(response);
};

export const sendCreated = <T>(res: Response, data: T, message: string = 'Resource created successfully'): void => {
  sendSuccess(res, data, message, 201);
};

export const sendError = (res: Response, error: string, statusCode: number = 500, errors?: any): void => {
  const response: ApiResponse = {
    success: false,
    message: error,
    errors,
  };
  res.status(statusCode).json(response);
};

export const sendValidationError = (res: Response, errors: any): void => {
  const response: ApiResponse = {
    success: false,
    message: 'Validation failed',
    errors,
  };
  res.status(400).json(response);
};

export const sendNotFound = (res: Response, message: string = 'Resource not found'): void => {
  sendError(res, message, 404);
};

export const sendUnauthorized = (res: Response, message: string = 'Unauthorized'): void => {
  sendError(res, message, 401);
};
