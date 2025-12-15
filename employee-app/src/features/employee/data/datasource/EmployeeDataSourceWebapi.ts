import apiHelper from '@/core/helpers/ApiHelper';
import type { IEmployeeDataSource } from './IEmployeeDataSource';
import type { EmployeeEntity, EmployeePaginationEntity, EmployeeFilterEntity } from '../../domain/entity/EmployeeEntity';

export class EmployeeDataSourceWebapi implements IEmployeeDataSource {
  private readonly baseUrl = '/employees';

  async findAll(page: number, limit: number, filters?: EmployeeFilterEntity): Promise<EmployeePaginationEntity> {
    const params: any = { page, limit };
    if (filters?.position) params.position = filters.position;
    if (filters?.search) params.search = filters.search;

    const response = await apiHelper.get<any>(this.baseUrl, { params });
    
    return {
      data: response.data.data || [],
      total: response.data.total || 0,
      page: response.data.page || page,
      limit: response.data.limit || limit,
    };
  }

  async findById(noreg: string): Promise<EmployeeEntity> {
    const response = await apiHelper.get<any>(`${this.baseUrl}/${noreg}`);
    return response.data.data;
  }

  async create(data: Omit<EmployeeEntity, 'createdAt' | 'updatedAt'>): Promise<EmployeeEntity> {
    const response = await apiHelper.post<any>(this.baseUrl, data);
    return response.data.data;
  }

  async update(noreg: string, data: Partial<EmployeeEntity>): Promise<EmployeeEntity> {
    const response = await apiHelper.put<any>(`${this.baseUrl}/${noreg}`, data);
    return response.data.data;
  }

  async delete(noreg: string): Promise<void> {
    await apiHelper.delete(`${this.baseUrl}/${noreg}`);
  }
}
