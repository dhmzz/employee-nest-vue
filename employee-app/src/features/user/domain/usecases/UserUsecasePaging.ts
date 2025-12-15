import type { IUserRepository } from '../repository/IUserRepository';
import type { UserPaginationEntity, UserFilterEntity } from '../entity/UserEntity';

export class UserUsecasePaging {
  constructor(private repository: IUserRepository) {}

  async execute(page: number, limit: number, filters?: UserFilterEntity): Promise<UserPaginationEntity> {
    return await this.repository.findAll(page, limit, filters);
  }
}
