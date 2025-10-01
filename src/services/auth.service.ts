import { User } from '@/db/generated/prisma';
import { userRepository } from '@/repositories/user.repository';
import { LoginSchema, RegisterSchema } from '@/schemas/auth.schema';
import { comparePassword, generateToken, hashPassword } from '@/utils/auth.utils';
import { ConflictError, UnauthorizedError } from '@/utils/errors.utils';

type AuthResponse = {
  user: Omit<User, 'password'>;
  token: string;
};

export class AuthService {
  async register(input: RegisterSchema): Promise<AuthResponse> {
    const { email, password } = input;

    const existsUser = await userRepository.checkIfUserExists(email);

    if (existsUser) {
      throw new ConflictError('User already exists');
    }

    const hashedPassword = await hashPassword(password);

    const user = await userRepository.createUser({
      email,
      password: hashedPassword,
    });

    const token = await generateToken({ id: user.id, email: user.email });

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    };
  }

  async login(input: LoginSchema): Promise<AuthResponse> {
    const { email, password } = input;

    const user = await userRepository.findByEmail(email);

    if (!user) {
      throw new UnauthorizedError('Invalid email or password');
    }

    const isPasswordValid = await comparePassword(password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedError('Invalid email or password');
    }

    const token = await generateToken({ id: user.id, email: user.email });

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    };
  }
}

export const authService = new AuthService();
