import type { IUserRepository } from '../repository/IUserRepository';

export class UserUsecaseDelete {
  constructor(private repository: IUserRepository) {}

  async execute(id: number): Promise<void> {
    return await this.repository.delete(id);
  }
}
