import { ICommandHandler } from '../../../base/command.interface';
import { RegisterCommand } from '../impl/register.command';
import { IUserRepository } from '../../../../domain/repositories/user.repository.interface';
import { User } from '../../../../domain/entities/user.entity';
import * as bcrypt from 'bcrypt';

export class RegisterHandler implements ICommandHandler<RegisterCommand> {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(command: RegisterCommand): Promise<Omit<User, 'password'>> {
    // Check if username already exists
    const existingUser = await this.userRepository.findByUsername(command.username);
    
    if (existingUser) {
      throw new Error('Username already exists');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(command.password, 10);

    // Create user
    const user = await this.userRepository.create({
      name: command.name,
      username: command.username,
      password: hashedPassword,
      role: command.role,
    });

    // Remove password from response
    const { password, ...userWithoutPassword } = user;

    return userWithoutPassword;
  }
}
