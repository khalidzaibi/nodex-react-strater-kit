import { Module } from '@nestjs/common';
import { DatabaseModule } from './database.module';
import { NotificationsModule } from '../notifications/notifications.module';
import { UsersModule } from '../users/users.module';
import { AuthModule } from '../auth/auth.module';


@Module({
  imports: [
    DatabaseModule,
    NotificationsModule,
    UsersModule,
    AuthModule,
  ],
  exports: [
    DatabaseModule,
    NotificationsModule,
    UsersModule,
    AuthModule,
  ],
})
export class ImportsModules {}
