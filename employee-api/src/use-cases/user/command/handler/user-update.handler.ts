import { BaseUpdateCommandHandler } from '../../../base/base-update-command.handler';
import { ICommandHandler } from '../../../base/command.interface';
import { UserUpdateCommand } from '../impl/user-update.command';
import { IUserRepository } from '../../../../domain/repositories/user.repository.interface';
import { User } from '../../../../domain/entities/user.entity';
import * as bcrypt from 'bcrypt';

export class UserUpdateHandler
  extends BaseUpdateCommandHandler<UserUpdateCommand>
  implements ICommandHandler<UserUpdateCommand>
{
  constructor(protected readonly repository: IUserRepository) {
    super(repository);
  }

  async execute(command: UserUpdateCommand): Promise<User> {
    // Check if user exists
    const existingUser = await this.repository.findById(command.id);
    if (!existingUser) {
      throw new Error('User not found');
    }

    // Check if username is being changed and if it already exists
    if (command.username && command.username !== existingUser.username) {
      const userWithUsername = await this.repository.findByUsername(command.username);
      if (userWithUsername) {
        throw new Error('Username already exists');
      }
    }

    // Prepare update data
    const updateData: Partial<User> = {};
    if (command.name) updateData.name = command.name;
    if (command.username) updateData.username = command.username;
    if (command.role) updateData.role = command.role;

    // Hash password if provided
    if (command.password) {
      updateData.password = await bcrypt.hash(command.password, 10);
    }

    // Update user
    const updatedUser = await this.repository.update(command.id, updateData);

    // Remove password from response
    delete updatedUser.password;

    return updatedUser;
  }
}
