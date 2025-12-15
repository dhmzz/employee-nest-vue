import type { IUserRepository } from '../../domain/repository/IUserRepository';
import type { IUserDataSource } from '../datasource/IUserDataSource';
import type { UserEntity, UserPaginationEntity, UserFilterEntity } from '../../domain/entity/UserEntity';

export class UserRepositoryImpl implements IUserRepository {
  constructor(private dataSource: IUserDataSource) {}

  async findAll(page: number, limit: number, filters?: UserFilterEntity): Promise<UserPaginationEntity> {
    return await this.dataSource.findAll(page, limit, filters);
  }

  async findById(id: number): Promise<UserEntity> {
    return await this.dataSource.findById(id);
  }

  async create(data: Omit<UserEntity, 'id' | 'createdAt' | 'updatedAt'>): Promise<UserEntity> {
    return await this.dataSource.create(data);
  }

  async update(id: number, data: Partial<UserEntity>): Promise<UserEntity> {
    return await this.dataSource.update(id, data);
  }

  async delete(id: number): Promise<void> {
    return await this.dataSource.delete(id);
  }
}
