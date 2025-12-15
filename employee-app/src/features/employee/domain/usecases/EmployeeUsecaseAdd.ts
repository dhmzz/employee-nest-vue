import type { IEmployeeRepository } from '../repository/IEmployeeRepository';
import type { EmployeeEntity } from '../entity/EmployeeEntity';

export class EmployeeUsecaseAdd {
  constructor(private repository: IEmployeeRepository) {}

  async execute(data: Omit<EmployeeEntity, 'createdAt' | 'updatedAt'>): Promise<EmployeeEntity> {
    return await this.repository.create(data);
  }
}
