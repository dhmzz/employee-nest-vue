import { Employee } from '../entities/employee.entity';

export interface IEmployeeRepository {
  create(employee: Partial<Employee>): Promise<Employee>;
  findAll(page?: number, limit?: number, filters?: any): Promise<{ data: Employee[]; total: number }>;
  findById(noreg: string): Promise<Employee | null>;
  update(noreg: string, employee: Partial<Employee>): Promise<Employee>;
  delete(noreg: string): Promise<boolean>;
}
