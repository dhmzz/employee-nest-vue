import apiHelper from '@/core/helpers/ApiHelper';
import type { IUserDataSource } from './IUserDataSource';
import type { UserEntity, UserPaginationEntity, UserFilterEntity } from '../../domain/entity/UserEntity';

export class UserDataSourceWebapi implements IUserDataSource {
  private readonly baseUrl = '/users';

  async findAll(page: number, limit: number, filters?: UserFilterEntity): Promise<UserPaginationEntity> {
    const params: any = { page, limit };
    if (filters?.role) params.role = filters.role;
    if (filters?.search) params.search = filters.search;

    const response = await apiHelper.get<any>(this.baseUrl, { params });
    
    return {
      data: response.data.data || [],
      total: response.data.total || 0,
      page: response.data.page || page,
      limit: response.data.limit || limit,
    };
  }

  async findById(id: number): Promise<UserEntity> {
    const response = await apiHelper.get<any>(`${this.baseUrl}/${id}`);
    return response.data.data;
  }

  async create(data: Omit<UserEntity, 'id' | 'createdAt' | 'updatedAt'>): Promise<UserEntity> {
    const response = await apiHelper.post<any>(this.baseUrl, data);
    return response.data.data;
  }

  async update(id: number, data: Partial<UserEntity>): Promise<UserEntity> {
    const response = await apiHelper.put<any>(`${this.baseUrl}/${id}`, data);
    return response.data.data;
  }

  async delete(id: number): Promise<void> {
    await apiHelper.delete(`${this.baseUrl}/${id}`);
  }
}
