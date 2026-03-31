import { IsEmail, IsString, MinLength, MaxLength } from 'class-validator';

export class CreateUserDto {
  // email
  @IsEmail({}, { message: 'Invalid email format' })
  email: string;

  // password
  @IsString({ message: 'Password must be a string' })
  @MinLength(6, { message: 'Password must contain at least 6 characters' })
  @MaxLength(20, { message: 'Password must contain at most 20 characters' })
  password: string;
}
