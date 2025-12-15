import { BaseFindAllQueryHandler } from '../../../base/base-find-all-query.handler';
import { IQueryHandler } from '../../../base/query.interface';
import { UserFindAllQuery } from '../impl/user-find-all.query';
import { IUserRepository } from '../../../../domain/repositories/user.repository.interface';
import { User } from '../../../../domain/entities/user.entity';

export class UserFindAllHandler
  extends BaseFindAllQueryHandler<UserFindAllQuery>
  implements IQueryHandler<UserFindAllQuery>
{
  constructor(protected readonly repository: IUserRepository) {
    super(repository);
  }

  async execute(query: UserFindAllQuery): Promise<{ data: User[]; total: number }> {
    const result = await this.repository.findAll(query.page, query.limit, query.filters);
    
    // Remove passwords from all users
    result.data = result.data.map(user => {
      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword as User;
    });

    return result;
  }
}
