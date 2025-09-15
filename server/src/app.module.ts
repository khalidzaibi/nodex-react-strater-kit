import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { JwtAuthGuard } from './common/guards/jwt-auth.guard';
import { ImportsModules } from './common/imports.modules';



@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ImportsModules
  ],
    providers: [
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard, // applies globally
    },
  ],
})
export class AppModule {}
