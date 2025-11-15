import {
  Controller,
  Get,
  NotFoundException,
  Param,
  Post,
  Body,
  ParseIntPipe,
  ValidationPipe,
} from '@nestjs/common';
import { UserService } from './user.service';
import { UserDto } from './dto/user.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  getAllUsers() {
    return this.userService.getAllUsers();
  }

  @Get(':id')
  getUser(@Param('id', ParseIntPipe) id: number) {
    try {
      return this.userService.getUser(id);
    } catch (error) {
      throw new NotFoundException(error.message);
    }
  }

  @Post()
  addUser(@Body(new ValidationPipe({ transform: true })) user: UserDto) {
    return this.userService.addUser(user);
  }
}
