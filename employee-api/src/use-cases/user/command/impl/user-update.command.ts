import { UserRole } from '../../../../domain/enums/user-role.enum';

export class UserUpdateCommand {
  constructor(
    public readonly id: number,
    public readonly name?: string,
    public readonly username?: string,
    public readonly password?: string,
    public readonly role?: UserRole,
  ) {}
}
