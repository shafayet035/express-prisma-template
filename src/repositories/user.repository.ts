import { Prisma, User } from '@/db/generated/prisma';
import db from '@/db/client';

export class UserRepository {
  async createUser(data: Prisma.UserCreateInput): Promise<User> {
    return await db.user.create({
      data,
    });
  }

  async findById(id: string): Promise<User | null> {
    return await db.user.findUnique({
      where: { id },
    });
  }

  async findByEmail(email: string): Promise<User | null> {
    return await db.user.findUnique({
      where: { email: email.toLowerCase() },
    });
  }

  async update(id: string, data: Prisma.UserUpdateInput): Promise<User> {
    return await db.user.update({
      where: { id },
      data,
    });
  }

  async checkIfUserExists(email: string): Promise<boolean> {
    const user = await db.user.count({
      where: { email: email.toLowerCase() },
    });
    return user > 0;
  }
}

export const userRepository = new UserRepository();
