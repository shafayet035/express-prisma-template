import { LoginSchema, RegisterSchema } from '@/schemas/auth.schema';
import { authService } from '@/services/auth.service';
import { sendCreated, sendSuccess } from '@/utils/response.utils';
import { Request, Response } from 'express';

export const register = async (req: Request, res: Response): Promise<void> => {
  const input: RegisterSchema = req.body;

  const result = await authService.register(input);

  sendCreated(res, result);
};

export const login = async (req: Request, res: Response): Promise<void> => {
  const input: LoginSchema = req.body;

  const result = await authService.login(input);

  sendSuccess(res, result);
};
