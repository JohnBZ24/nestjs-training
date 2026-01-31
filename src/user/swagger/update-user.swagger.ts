import { applyDecorators } from '@nestjs/common';
import {
  ApiBody,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiOperation,
} from '@nestjs/swagger';
import { UpdateUserDto } from '../dto/user.update.dto';
import { User } from '../entities/user.entitie';
export function ApiUpdateUser() {
  return applyDecorators(
    ApiOperation({ summary: 'update all fields in user entitie' }),
    ApiBody({ type: UpdateUserDto }),
    ApiCreatedResponse({
      description: 'user updated successfully',
      type: User,
    }),
    ApiConflictResponse({ description: 'email already exists' }),
  );
}
