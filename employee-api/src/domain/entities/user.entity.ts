import { UserRole } from '../enums/user-role.enum';

export class User {
  id: number;
  name: string;
  username: string;
  password: string;
  role: UserRole;
  createdAt: Date;
  updatedAt?: Date;
}
