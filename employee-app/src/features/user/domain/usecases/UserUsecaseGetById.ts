import type { IUserRepository } from '../repository/IUserRepository';
import type { UserEntity } from '../entity/UserEntity';

export class UserUsecaseGetById {
  constructor(private repository: IUserRepository) {}

  async execute(id: number): Promise<UserEntity> {
    return await this.repository.findById(id);
  }
}
