import {
  Body,
  Controller,
  Get,
  Param,
  ParseBoolPipe,
  Post,
  Query,
} from '@nestjs/common';
import { CreateUserDto } from './User.Dto';

@Controller('user')
export class UserController {
  @Get()
  findAll(@Query('sort', ParseBoolPipe) sort: boolean) {
    if (sort == true) {
      return 'Sorted Users';
    }
    return 'ALL USERS';
  }

  @Get(':id')
  getUser(@Param('id') id: string) {
    return { data: id };
  }

  @Post(':id')
  updateUser(@Param('id') _id: string, @Body() body: CreateUserDto) {
    return body;
  }
}
