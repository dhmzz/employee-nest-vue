import { UserRole } from '../../../../domain/enums/user-role.enum';

export class RegisterCommand {
  constructor(
    public readonly name: string,
    public readonly username: string,
    public readonly password: string,
    public readonly role: UserRole = UserRole.USER,
  ) {}
}
