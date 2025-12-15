import type { IUserRepository } from '../repository/IUserRepository';
import type { UserEntity } from '../entity/UserEntity';

export class UserUsecaseAdd {
  constructor(private repository: IUserRepository) {}

  async execute(data: Omit<UserEntity, 'id' | 'createdAt' | 'updatedAt'>): Promise<UserEntity> {
    return await this.repository.create(data);
  }
}
