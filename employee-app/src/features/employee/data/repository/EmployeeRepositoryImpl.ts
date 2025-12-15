import type { IEmployeeRepository } from '../../domain/repository/IEmployeeRepository';
import type { IEmployeeDataSource } from '../datasource/IEmployeeDataSource';
import type { EmployeeEntity, EmployeePaginationEntity, EmployeeFilterEntity } from '../../domain/entity/EmployeeEntity';

export class EmployeeRepositoryImpl implements IEmployeeRepository {
  constructor(private dataSource: IEmployeeDataSource) {}

  async findAll(page: number, limit: number, filters?: EmployeeFilterEntity): Promise<EmployeePaginationEntity> {
    return await this.dataSource.findAll(page, limit, filters);
  }

  async findById(noreg: string): Promise<EmployeeEntity> {
    return await this.dataSource.findById(noreg);
  }

  async create(data: Omit<EmployeeEntity, 'createdAt' | 'updatedAt'>): Promise<EmployeeEntity> {
    return await this.dataSource.create(data);
  }

  async update(noreg: string, data: Partial<EmployeeEntity>): Promise<EmployeeEntity> {
    return await this.dataSource.update(noreg, data);
  }

  async delete(noreg: string): Promise<void> {
    return await this.dataSource.delete(noreg);
  }
}
