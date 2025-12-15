import type { IEmployeeRepository } from '../repository/IEmployeeRepository';
import type { EmployeePaginationEntity, EmployeeFilterEntity } from '../entity/EmployeeEntity';

export class EmployeeUsecasePaging {
  constructor(private repository: IEmployeeRepository) {}

  async execute(page: number, limit: number, filters?: EmployeeFilterEntity): Promise<EmployeePaginationEntity> {
    return await this.repository.findAll(page, limit, filters);
  }
}
