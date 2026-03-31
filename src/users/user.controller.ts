import { Body, Controller, Post } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { ApiResponse } from 'src/common/dto/api-response';
import { CreateUserInput } from './models/create-user.input';
import { UserMapper } from './user.mapper';
import { ControllerResponse } from 'src/common/types/controller-response.type';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {} // consturctor

  @Post() // POST /users
  async create(@Body() dto: CreateUserDto): Promise<ControllerResponse<void>> {
    const input: CreateUserInput = UserMapper.toCreateUserInput(dto); // map the dto input to general input
    await this.userService.createUser(input); // create the user

    return {
      message: 'User created successfully',
    };
  }
}
