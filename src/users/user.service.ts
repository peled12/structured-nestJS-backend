import { Inject, Injectable } from '@nestjs/common';
import { UserRepository } from './user.repository';
import { PasswordHasher } from 'src/common/security/password-hasher/password-hasher.interface';
import { CreateUserInput } from './models/create-user.input';
import { PASSWORD_HASHER } from 'src/common/security/password-hasher/password-hasher.token';

@Injectable()
export class UserService {
  constructor(
    private readonly userRepository: UserRepository,
    @Inject(PASSWORD_HASHER) private readonly passwordHasher: PasswordHasher, // inject the password hasher with the token
  ) {}

  // creates a new user
  async createUser(input: CreateUserInput): Promise<void> {
    // hash the password
    const hashedPassword = await this.passwordHasher.hash(input.password);

    await this.userRepository.create({ ...input, password: hashedPassword }); // try creating a user
  }
}
