import { ICommandHandler } from '../../../base/command.interface';
import { LoginCommand } from '../impl/login.command';
import { IUserRepository } from '../../../../domain/repositories/user.repository.interface';
import * as bcrypt from 'bcrypt';

export interface LoginResult {
  accessToken: string;
  user: {
    id: number;
    name: string;
    username: string;
    role: string;
  };
}

export class LoginHandler implements ICommandHandler<LoginCommand> {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly jwtService: any, // Will be typed properly in infrastructure
  ) {}

  async execute(command: LoginCommand): Promise<LoginResult> {
    // Find user by username
    const user = await this.userRepository.findByUsername(command.username);
    
    if (!user) {
      throw new Error('Invalid credentials');
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(command.password, user.password);
    
    if (!isPasswordValid) {
      throw new Error('Invalid credentials');
    }

    // Generate JWT token
    const payload = {
      sub: user.id,
      username: user.username,
      role: user.role,
    };

    const accessToken = await this.jwtService.sign(payload);

    return {
      accessToken,
      user: {
        id: user.id,
        name: user.name,
        username: user.username,
        role: user.role,
      },
    };
  }
}
