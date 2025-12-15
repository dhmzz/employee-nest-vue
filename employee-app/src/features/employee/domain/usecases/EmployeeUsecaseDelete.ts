import type { IEmployeeRepository } from '../repository/IEmployeeRepository';

export class EmployeeUsecaseDelete {
  constructor(private repository: IEmployeeRepository) {}

  async execute(noreg: string): Promise<void> {
    return await this.repository.delete(noreg);
  }
}
