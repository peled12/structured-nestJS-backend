import { Module } from '@nestjs/common';
import { BcryptHasher } from './password-hasher/bcrypt-hasher';
import { PASSWORD_HASHER } from './password-hasher/password-hasher.token';

@Module({
  providers: [
    { provide: PASSWORD_HASHER, useClass: BcryptHasher },
    // can add more security related providers here
  ],
  exports: [PASSWORD_HASHER], // make it available to other modules
})
export class SecurityModule {}
