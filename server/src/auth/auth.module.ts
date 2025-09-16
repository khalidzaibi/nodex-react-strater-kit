import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from '../users/users.module';
import { JwtStrategy } from './jwt.strategy';
import { MongooseModule } from '@nestjs/mongoose';
import { LoginActivity, LoginActivitySchema } from './schemas/login-activity.schema';
import { ActivityService } from './activity.service';


@Module({
  imports: [
    MongooseModule.forFeature([
      { name: LoginActivity.name, schema: LoginActivitySchema },
    ]),
    UsersModule,
    ConfigModule,
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get<string>('JWT_SECRET'),
        signOptions: { expiresIn: config.get<string>('JWT_EXPIRES_IN') || '1d' },
      }),
    }),
  ],
  providers: [AuthService, JwtStrategy, ActivityService],
  controllers: [AuthController],
})
export class AuthModule {}
