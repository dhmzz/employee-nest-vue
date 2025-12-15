import { BaseFindByIdQueryHandler } from '../../../base/base-find-by-id-query.handler';
import { IQueryHandler } from '../../../base/query.interface';
import { EmployeeFindByIdQuery } from '../impl/employee-find-by-id.query';
import { IEmployeeRepository } from '../../../../domain/repositories/employee.repository.interface';
import { Employee } from '../../../../domain/entities/employee.entity';

export class EmployeeFindByIdHandler
  extends BaseFindByIdQueryHandler<EmployeeFindByIdQuery>
  implements IQueryHandler<EmployeeFindByIdQuery>
{
  constructor(protected readonly repository: IEmployeeRepository) {
    super(repository);
  }

  async execute(query: EmployeeFindByIdQuery): Promise<Employee> {
    const employee = await this.repository.findById(query.noreg);
    
    if (!employee) {
      throw new Error('Employee not found');
    }

    return employee;
  }
}
