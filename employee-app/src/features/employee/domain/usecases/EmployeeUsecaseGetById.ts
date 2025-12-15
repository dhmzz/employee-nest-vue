import type { IEmployeeRepository } from '../repository/IEmployeeRepository';
import type { EmployeeEntity } from '../entity/EmployeeEntity';

export class EmployeeUsecaseGetById {
  constructor(private repository: IEmployeeRepository) {}

  async execute(noreg: string): Promise<EmployeeEntity> {
    return await this.repository.findById(noreg);
  }
}
