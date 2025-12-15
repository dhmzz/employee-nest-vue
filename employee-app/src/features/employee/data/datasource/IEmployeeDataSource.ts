import type { EmployeeEntity, EmployeePaginationEntity, EmployeeFilterEntity } from '../../domain/entity/EmployeeEntity';

export interface IEmployeeDataSource {
  findAll(page: number, limit: number, filters?: EmployeeFilterEntity): Promise<EmployeePaginationEntity>;
  findById(noreg: string): Promise<EmployeeEntity>;
  create(data: Omit<EmployeeEntity, 'createdAt' | 'updatedAt'>): Promise<EmployeeEntity>;
  update(noreg: string, data: Partial<EmployeeEntity>): Promise<EmployeeEntity>;
  delete(noreg: string): Promise<void>;
}
