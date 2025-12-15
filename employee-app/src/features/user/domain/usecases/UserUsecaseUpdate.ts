import type { IUserRepository } from '../repository/IUserRepository';
import type { UserEntity } from '../entity/UserEntity';

export class UserUsecaseUpdate {
  constructor(private repository: IUserRepository) {}

  async execute(id: number, data: Partial<UserEntity>): Promise<UserEntity> {
    return await this.repository.update(id, data);
  }
}
