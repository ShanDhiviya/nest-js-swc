import { Controller, Get } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {

  constructor(private readonly authService: AuthService) {}

  @Get()
  login(): any {
    const payload = {
      email:"john@example.com",
      password:"xxx"
    }
    return this.authService.login(payload);
  }
}
