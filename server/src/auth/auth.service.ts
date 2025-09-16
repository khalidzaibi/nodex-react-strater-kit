import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';
import { SafeUserDto, UserRole } from '../users/schemas/user.schema';
import { ActivityService } from './activity.service';



@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly activityService: ActivityService
  ) {}

   private async validateUser(email: string, password: string) {
    const userDoc = await this.usersService.findByEmail(email);
    if (!userDoc) throw new UnauthorizedException('Invalid credentials');

    const valid = await bcrypt.compare(password, userDoc.passwordHash);
    if (!valid) throw new UnauthorizedException('Invalid credentials');

    return userDoc;
  }

  async login(req: any, email: string, password: string): Promise<{ access_token: string; user: SafeUserDto }> {
    const userDoc = await this.validateUser(email, password);

    const payload = { sub: userDoc._id.toString(), email: userDoc.email, role: userDoc.role };
    const token = await this.jwtService.signAsync(payload);

    // hash the token before saving
    // const hashedToken = await bcrypt.hash(token, 10);

    // userDoc.accessToken = hashedToken;
    await this.usersService.updateToken(userDoc._id as string, token as string);
    await this.activityService.recordLogin(userDoc._id.toString(), req);
    
    // Hide passwordHash via toJSON
    return {
      access_token: token,
      user: userDoc.toJSON() as SafeUserDto,
    };
  }

  async logout(userId: string, token: string) {
    await this.usersService.removeToken(userId, token);
  }

  
}
