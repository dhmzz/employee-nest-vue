import { BaseFindByIdQueryHandler } from '../../../base/base-find-by-id-query.handler';
import { IQueryHandler } from '../../../base/query.interface';
import { UserFindByIdQuery } from '../impl/user-find-by-id.query';
import { IUserRepository } from '../../../../domain/repositories/user.repository.interface';
import { User } from '../../../../domain/entities/user.entity';

export class UserFindByIdHandler
  extends BaseFindByIdQueryHandler<UserFindByIdQuery>
  implements IQueryHandler<UserFindByIdQuery>
{
  constructor(protected readonly repository: IUserRepository) {
    super(repository);
  }

  async execute(query: UserFindByIdQuery): Promise<User> {
    const user = await this.repository.findById(query.id);
    
    if (!user) {
      throw new Error('User not found');
    }

    // Remove password from response
    delete user.password;

    return user;
  }
}
