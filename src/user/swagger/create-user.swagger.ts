import { applyDecorators } from '@nestjs/common';
import {
  ApiBody,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiOperation,
} from '@nestjs/swagger';
import { CreateUserDto } from '../dto/create.user.dto';
import { User } from '../entities/user.entitie';
export function ApiCreateUser() {
  return applyDecorators(
    ApiOperation({ summary: 'create a new user ' }),
    ApiBody({ type: CreateUserDto }),
    ApiCreatedResponse({
      description: 'user created successfully',
      type: User,
    }),
    ApiConflictResponse({ description: 'email already exists' }),
  );
}
