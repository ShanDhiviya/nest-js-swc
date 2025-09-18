import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';

  @Injectable()
  export class AuthService {

     isAuthenticated:Boolean = false;

    constructor(private readonly userService: UsersService){}
    login(payload: {email:string, password:string}) {

      const user  = this.userService
        .usersData
        .find((user: { email: string }) => user.email === payload.email);
     if(user){
       this.isAuthenticated = true;
        return user;
     }
     return 'User not found';
    }

    register(user: any) {
      return 'This action registers a user';
    }


  }


