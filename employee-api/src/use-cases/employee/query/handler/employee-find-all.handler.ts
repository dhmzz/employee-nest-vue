import { BaseFindAllQueryHandler } from '../../../base/base-find-all-query.handler';
import { IQueryHandler } from '../../../base/query.interface';
import { EmployeeFindAllQuery } from '../impl/employee-find-all.query';
import { IEmployeeRepository } from '../../../../domain/repositories/employee.repository.interface';
import { Employee } from '../../../../domain/entities/employee.entity';

export class EmployeeFindAllHandler
  extends BaseFindAllQueryHandler<EmployeeFindAllQuery>
  implements IQueryHandler<EmployeeFindAllQuery>
{
  constructor(protected readonly repository: IEmployeeRepository) {
    super(repository);
  }

  async execute(query: EmployeeFindAllQuery): Promise<{ data: Employee[]; total: number }> {
    return await this.repository.findAll(query.page, query.limit, query.filters);
  }
}
