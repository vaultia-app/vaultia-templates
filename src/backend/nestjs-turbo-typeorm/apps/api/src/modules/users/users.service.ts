import { Injectable } from '@nestjs/common';
import type { CreateUserInput } from '@repo/contracts';
import { BaseService } from '../../common/services/base.service';
import { UserEntity } from './user.entity';
import { UsersRepository } from './users.repository';

@Injectable()
export class UsersService extends BaseService<UserEntity> {
  constructor(private readonly usersRepository: UsersRepository) {
    super(usersRepository, 'User');
  }

  createUser(input: CreateUserInput): Promise<UserEntity> {
    return this.usersRepository.create(input);
  }
}
