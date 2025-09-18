import {
  Body,
  Controller,
  DefaultValuePipe,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Patch,
  Query,
  ValidationPipe,
  forwardRef,
  Inject, ParseUUIDPipe,
} from '@nestjs/common';

import { CreateUserDto } from "./dtos/create.user.dto";
import { UsersService } from "./users.service";
import { AuthService } from "../auth/auth.service";
import { UpdateUserDto } from "./dtos/update.user.dto";

@Controller("users")
export class UsersController {
  constructor(
    @Inject(forwardRef(() => AuthService))
    private readonly authService: AuthService,
    private readonly usersService: UsersService,
  ) {}

  @Get()
  findAll(
    @Query("limit", new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query("page", new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query("status") status?: boolean,
  ): any {
    return this.usersService.findAll();

    // if (this.authService.isAuthenticated) {
    //   if (typeof status === "boolean") {
    //     return this.usersService
    //       .findAll()
    //       .filter((user: { status: boolean }) => user.status === status);
    //   }
    //   return this.usersService.findAll();
    // } else {
    //   return "Unauthenticated user";
    // }
  }

  @Get(":id")
  findOne(@Param("id", new ParseUUIDPipe()) id: any): any {
    return this.usersService.findOne(id);
  }

  @Post()
  create(@Body() user: CreateUserDto) {
     this.usersService.create(user).then(response=>{
      console.log(response);
      return response;
     });

  }

  @Patch(":id")
  update(@Param("id", ParseIntPipe) id: any, @Body() user: UpdateUserDto): any {
    console.log(id, user);
    return this.usersService.update(id, user);
  }
}
