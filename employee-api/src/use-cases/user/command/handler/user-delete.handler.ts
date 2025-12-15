import { BaseDeleteCommandHandler } from '../../../base/base-delete-command.handler';
import { ICommandHandler } from '../../../base/command.interface';
import { UserDeleteCommand } from '../impl/user-delete.command';
import { IUserRepository } from '../../../../domain/repositories/user.repository.interface';

export class UserDeleteHandler
  extends BaseDeleteCommandHandler<UserDeleteCommand>
  implements ICommandHandler<UserDeleteCommand>
{
  constructor(protected readonly repository: IUserRepository) {
    super(repository);
  }

  async execute(command: UserDeleteCommand): Promise<boolean> {
    // Check if user exists
    const existingUser = await this.repository.findById(command.id);
    if (!existingUser) {
      throw new Error('User not found');
    }

    // Delete user
    return await this.repository.delete(command.id);
  }
}
