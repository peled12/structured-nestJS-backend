import { CreateUserDto } from './dto/create-user.dto';
import { CreateUserInput } from './models/create-user.input';

export class UserMapper {
  // maps create user dto data to general create user data
  static toCreateUserInput(dto: CreateUserDto): CreateUserInput {
    return {
      email: dto.email,
      password: dto.password,
    };
  }
}
