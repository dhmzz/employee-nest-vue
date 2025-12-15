import { BaseCreateCommandHandler } from '../../../base/base-create-command.handler';
import { ICommandHandler } from '../../../base/command.interface';
import { UserCreateCommand } from '../impl/user-create.command';
import { IUserRepository } from '../../../../domain/repositories/user.repository.interface';
import { User } from '../../../../domain/entities/user.entity';
import * as bcrypt from 'bcrypt';

export class UserCreateHandler
  extends BaseCreateCommandHandler<UserCreateCommand>
  implements ICommandHandler<UserCreateCommand>
{
  constructor(protected readonly repository: IUserRepository) {
    super(repository);
  }

  async execute(command: UserCreateCommand): Promise<User> {
    // Check if username already exists
    const existingUser = await this.repository.findByUsername(command.username);
    if (existingUser) {
      throw new Error('Username already exists');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(command.password, 10);

    // Create user
    const user = await this.repository.create({
      name: command.name,
      username: command.username,
      password: hashedPassword,
      role: command.role,
    });

    // Remove password from response
    delete user.password;

    return user;
  }
}
