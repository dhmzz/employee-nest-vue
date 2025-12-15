import type { UserEntity, UserPaginationEntity, UserFilterEntity } from '../../domain/entity/UserEntity';

export interface IUserDataSource {
  findAll(page: number, limit: number, filters?: UserFilterEntity): Promise<UserPaginationEntity>;
  findById(id: number): Promise<UserEntity>;
  create(data: Omit<UserEntity, 'id' | 'createdAt' | 'updatedAt'>): Promise<UserEntity>;
  update(id: number, data: Partial<UserEntity>): Promise<UserEntity>;
  delete(id: number): Promise<void>;
}
