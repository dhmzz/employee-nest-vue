import { User } from '../entities/user.entity';

export interface IUserRepository {
  create(user: Partial<User>): Promise<User>;
  findAll(page?: number, limit?: number, filters?: any): Promise<{ data: User[]; total: number }>;
  findById(id: number): Promise<User | null>;
  findByUsername(username: string): Promise<User | null>;
  update(id: number, user: Partial<User>): Promise<User>;
  delete(id: number): Promise<boolean>;
}
