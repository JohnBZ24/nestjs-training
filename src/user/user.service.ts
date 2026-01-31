import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create.user.dto';

import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entitie';
import { Repository } from 'typeorm';
import { create } from 'node:domain';
import { UpdateUserDto } from './dto/user.update.dto';
import { ApiUpdateUser } from './swagger/update-user.swagger';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User) private readonly userRepository: Repository<User>,
  ) {}
  async create(createUserDto: CreateUserDto): Promise<User> {
    const existing = await this.userRepository.findOne({
      where: { email: createUserDto.email },
    });
    if (existing) {
      throw new ConflictException(
        `User with email ${createUserDto.email} already existing`,
      );
    }
    const entity = this.userRepository.create(createUserDto);

    return this.userRepository.save(entity);
  }

  async findOne(id: number): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found `);
    }
    return user;
  }
  @ApiUpdateUser()
  async update(id: number, updateUserDto: UpdateUserDto): Promise<User> {
    const user = await this.findOne(id);
    if (updateUserDto.email) {
      const existing = await this.userRepository.findOne({
        where: { email: updateUserDto.email },
      });
      if (existing && existing.id !== id) {
        throw new ConflictException(
          `User with email ${updateUserDto.email} already exists`,
        );
      }
    }
    const merged = this.userRepository.merge(user, updateUserDto);
    return this.userRepository.save(merged);
  }
}
