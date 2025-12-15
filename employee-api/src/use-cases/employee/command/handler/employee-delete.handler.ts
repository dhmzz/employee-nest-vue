import { BaseDeleteCommandHandler } from '../../../base/base-delete-command.handler';
import { ICommandHandler } from '../../../base/command.interface';
import { EmployeeDeleteCommand } from '../impl/employee-delete.command';
import { IEmployeeRepository } from '../../../../domain/repositories/employee.repository.interface';

export class EmployeeDeleteHandler
  extends BaseDeleteCommandHandler<EmployeeDeleteCommand>
  implements ICommandHandler<EmployeeDeleteCommand>
{
  constructor(protected readonly repository: IEmployeeRepository) {
    super(repository);
  }

  async execute(command: EmployeeDeleteCommand): Promise<boolean> {
    // Check if employee exists
    const existingEmployee = await this.repository.findById(command.noreg);
    if (!existingEmployee) {
      throw new Error('Employee not found');
    }

    // Delete employee
    return await this.repository.delete(command.noreg);
  }
}
