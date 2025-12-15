import type { IEmployeeRepository } from '../repository/IEmployeeRepository';
import type { EmployeeEntity } from '../entity/EmployeeEntity';

export class EmployeeUsecaseUpdate {
  constructor(private repository: IEmployeeRepository) {}

  async execute(noreg: string, data: Partial<EmployeeEntity>): Promise<EmployeeEntity> {
    return await this.repository.update(noreg, data);
  }
}
