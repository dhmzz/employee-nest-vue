import { BaseCreateCommandHandler } from '../../../base/base-create-command.handler';
import { ICommandHandler } from '../../../base/command.interface';
import { EmployeeCreateCommand } from '../impl/employee-create.command';
import { IEmployeeRepository } from '../../../../domain/repositories/employee.repository.interface';
import { Employee } from '../../../../domain/entities/employee.entity';

export class EmployeeCreateHandler
  extends BaseCreateCommandHandler<EmployeeCreateCommand>
  implements ICommandHandler<EmployeeCreateCommand>
{
  constructor(protected readonly repository: IEmployeeRepository) {
    super(repository);
  }

  async execute(command: EmployeeCreateCommand): Promise<Employee> {
    // Check if noreg already exists
    const existingEmployee = await this.repository.findById(command.noreg);
    if (existingEmployee) {
      throw new Error('Employee with this noreg already exists');
    }

    // Create employee
    const employee = await this.repository.create({
      noreg: command.noreg,
      name: command.name,
      email: command.email,
      phone: command.phone,
      position: command.position,
      photo: command.photo,
      createdBy: command.createdBy,
    });

    return employee;
  }
}
