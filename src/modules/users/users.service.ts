import { Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';

export interface UserEntity {
  id: string;
  name: string;
  email: string;
  password: string;
  createdAt: Date;
}

@Injectable()
export class UsersService {
  private users = new Map<string, UserEntity>();

  create(name: string, email: string, password: string): UserEntity {
    const user: UserEntity = {
      id: uuidv4(),
      name,
      email,
      password,
      createdAt: new Date(),
    };
    this.users.set(user.id, user);
    return user;
  }

  findAll(): UserEntity[] {
    return Array.from(this.users.values());
  }

  findById(id: string): UserEntity | undefined {
    return this.users.get(id);
  }

  findByEmail(email: string): UserEntity | undefined {
    return Array.from(this.users.values()).find((u) => u.email === email);
  }

  update(id: string, data: Partial<Pick<UserEntity, 'name' | 'email'>>): UserEntity {
    const user = this.users.get(id);
    if (!user) throw new Error('User not found');
    Object.assign(user, data);
    return user;
  }

  delete(id: string): boolean {
    return this.users.delete(id);
  }
}
