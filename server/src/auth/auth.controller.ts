import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { Public } from 'common/decorators/public.decorator';
import { BadRequestException } from '@nestjs/common';


@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // OPEN endpoint
  @Public()
  @Post('login')
  async login(@Body() dto: LoginDto) {
    try {
      return this.authService.login(dto.email, dto.password);
    } catch (err) {
      throw new BadRequestException(err.message);
    }
  }
}
