import { BaseUpdateCommandHandler } from '../../../base/base-update-command.handler';
import { ICommandHandler } from '../../../base/command.interface';
import { EmployeeUpdateCommand } from '../impl/employee-update.command';
import { IEmployeeRepository } from '../../../../domain/repositories/employee.repository.interface';
import { Employee } from '../../../../domain/entities/employee.entity';

export class EmployeeUpdateHandler
  extends BaseUpdateCommandHandler<EmployeeUpdateCommand>
  implements ICommandHandler<EmployeeUpdateCommand>
{
  constructor(protected readonly repository: IEmployeeRepository) {
    super(repository);
  }

  async execute(command: EmployeeUpdateCommand): Promise<Employee> {
    // Check if employee exists
    const existingEmployee = await this.repository.findById(command.noreg);
    if (!existingEmployee) {
      throw new Error('Employee not found');
    }

    // Prepare update data
    const updateData: Partial<Employee> = {};
    if (command.name !== undefined) updateData.name = command.name;
    if (command.email !== undefined) updateData.email = command.email;
    if (command.phone !== undefined) updateData.phone = command.phone;
    if (command.position !== undefined) updateData.position = command.position;
    if (command.photo !== undefined) updateData.photo = command.photo;

    // Update employee
    const updatedEmployee = await this.repository.update(command.noreg, updateData);

    return updatedEmployee;
  }
}
